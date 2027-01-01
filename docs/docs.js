'use strict'
const api='https://api.github.com/repos/ArtyomMedved/HyperPanel'
const byId=id=>document.getElementById(id)
async function data(path,headers={}){
  const r=await fetch(api+path,{headers,credentials:'omit'})
  if(!r.ok)throw Error('GitHub API')
  return r.json()
}
byId('file').onchange=async e=>{
  const file=e.target.files[0],status=byId('result')
  if(!file)return
  if(file.size>100*1024*1024){status.textContent='Файл больше 100 МБ. Проверьте выбор.';return}
  status.textContent='Вычисляем SHA-256…'
  try{
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await file.arrayBuffer())),n=>n.toString(16).padStart(2,'0')).join('')
    const exe=/\.exe$/i.test(file.name)
    const releases=exe
      ?['-Server/releases/tags/v0.3.0-beta.3.1','-Server/releases/tags/v0.3.0-beta.3','-Server/releases/tags/v0.3.0-beta.2']
      :['-Server/releases/tags/v0.3.0-beta.3.1','-Server/releases/tags/v0.3.0-beta.3','-Server/releases/tags/v0.3.0-beta.2','-Client/releases/tags/v0.3.0-beta.3','-Client/releases/tags/v0.3.0-beta.2','-Client/releases/tags/v0.3.0-beta.1']
    const results=await Promise.allSettled(releases.map(path=>data(path)))
    if(file!==e.target.files[0])return
    const assets=results.flatMap(r=>r.status==='fulfilled'?r.value.assets:[])
      .filter(a=>a.name.endsWith(exe?'.exe':'.zip'))
    const asset=assets.find(a=>a.digest==='sha256:'+hash)
    if(!asset && (!assets.length || assets.some(a=>!a.digest) || results.some(r=>r.status==='rejected')))throw Error()
    status.textContent=(asset?'Совпадает с '+asset.name:'Файл отличается от релиза. Не запускайте его.')+' · SHA-256 '+hash
  }catch{if(file===e.target.files[0])status.textContent='Проверка недоступна. Сверьте SHA-256 на странице релиза.'}
}
async function graph(){
  const repo=await data('')
  const stars=repo.stargazers_count
  byId('stats').textContent='★ '+stars+'　·　Форки '+repo.forks_count+'　·　Последняя отправка кода '+new Date(repo.pushed_at).toLocaleDateString('ru')
  if(stars>1000){byId('chart').textContent='Полная история доступна по ссылке ниже.';return}
  let events=[]
  for(let i=1;i<=Math.ceil(stars/100);i++){
    const items=await data('/stargazers?per_page=100&page='+i,{Accept:'application/vnd.github.star+json'})
    events.push(...items.map(e=>Date.parse(e.starred_at)))
  }
  const now=Date.now(),start=Date.parse(repo.created_at),max=Math.max(1,stars)
  const point=t=>20+600*(t-start)/Math.max(1,now-start)
  const line=events.sort((a,b)=>a-b).map((t,i)=>'H'+point(t)+'V'+(120-93*(i+1)/max)).join('')
  byId('chart').innerHTML='<svg viewBox="0 0 640 160" role="img" aria-label="История звёзд"><rect width="640" height="160" fill="#121e2d" rx="14"/><path d="M20 28H620 M20 74H620" stroke="#283b54" stroke-dasharray="4 5"/><path d="M20 120'+line+'H620" fill="none" stroke="#78e6d1" stroke-width="3"/><g fill="#bed2e7" font-size="14"><text x="20" y="146">'+new Date(start).toLocaleDateString('ru')+'</text><text x="550" y="146">Сегодня</text>'+(stars?'':'<text x="24" y="63">Пока нет звёзд</text>')+'</g></svg>'
}
graph().catch(()=>byId('stats').textContent='Данные GitHub временно недоступны.')
