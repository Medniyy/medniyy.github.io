// Only send predefined interaction labels. No field values, URLs or visitor identifiers.
;(()=>{
 const endpoint=document.body.dataset.inbox
 const category=path=>{
  const name=path.split('/').pop().replace('.html','')||'index'
  return ({ambassadors:'activations',activations:'activation'})[name]||name
 }
 const page=category(location.pathname)
 const track=(event,item='')=>{
  if(navigator.globalPrivacyControl||navigator.doNotTrack==='1')return
  if(window.umami?.track){
   try{Promise.resolve(window.umami.track(event,{page,item})).catch(()=>{})}catch{}
   return
  }
  if(!endpoint)return
  fetch(new URL('/api/event',endpoint),{method:'POST',keepalive:true,credentials:'omit',referrerPolicy:'no-referrer',body:JSON.stringify({page,event,item})}).catch(()=>{})
 }
 window.athEvent=track
 track('page-view')
 document.addEventListener('click',e=>{
  const t=e.target.closest('a,button,summary')
  if(!t||e.defaultPrevented)return
  const area=t.closest('header,footer,section,aside,dialog,nav')
  const place=area?.id||area?.classList[0]||area?.localName||''
  if(t.matches('.request'))track('request-open',place)
  else if(t.matches('[href*="calendly.com"]'))track('book-call',place)
  else if(t.matches('[href^="mailto:"]'))track('email-click')
  else if(t.matches('[href^="https://x.com/"]'))track('x-click',t.querySelector('video')?.getAttribute('src')?.split('/').pop().replace('.mp4','')||'profile')
  else if(t.dataset.id)track('video-play',t.dataset.id)
  else if(t.matches('[data-feature],[data-tab],[data-track]'))track('video-select',t.dataset.feature||t.dataset.tab||t.dataset.track)
  else if(t.matches('#faq summary')&&!t.parentElement.open)track('faq-open',String([...document.querySelectorAll('#faq summary')].indexOf(t)))
  else if(t.matches('a[href^="/"],a[href*=".html"]'))track('navigate',category(t.pathname))
 })
})()

