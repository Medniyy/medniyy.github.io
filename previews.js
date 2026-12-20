// Shared by the home carousel and service galleries. Full-screen players are independent.
window.athPreviews=(()=>{
 const preference=matchMedia('(prefers-reduced-motion: reduce)')
 const small=matchMedia('(max-width:760px), (pointer:coarse)').matches
 const states=new WeakMap()
 let optIn=false
 try{optIn=sessionStorage.getItem('ath:motion')==='on'}catch{}
 const enabled=()=>!preference.matches||optIn
 function clear(state){
  clearTimeout(state.timer)
  state.timer=0
  state.img?.remove()
  state.img=null
 }
 function fallback(v,state){
  if(!state.active||state.img||document.hidden||!enabled())return
  const img=document.createElement('img')
  img.className='loop-preview'
  img.alt=''
  img.setAttribute('aria-hidden','true')
  img.onerror=()=>img.remove()
  img.onload=()=>{if(state.img===img&&state.active)v.after(img)}
  state.img=img
  img.src=v.getAttribute('src').replace(/^media\/(?!loop-)/,'media/loop-').replace('.mp4','.webp')
 }
 function attempt(v,state){
  if(!state.active||!enabled()||document.hidden)return
  v.preload='auto'
  v.defaultMuted=true
  v.muted=true
  v.playsInline=true
  v.setAttribute('webkit-playsinline','')
  v.autoplay=true
  if(!state.timer&&!state.img)state.timer=setTimeout(()=>fallback(v,state),2200)
  try{v.play()?.catch(()=>fallback(v,state))}catch{fallback(v,state)}
 }
 function set(v,on){
  let state=states.get(v)
  if(!state){
   state={active:false}
   states.set(v,state)
   v.addEventListener('timeupdate',()=>{
    if(state.active&&!v.paused&&!v.seeking&&v.readyState>=2&&Math.abs(v.currentTime-state.position)>.04)clear(state)
    state.position=v.currentTime
   })
   v.addEventListener('pause',()=>{if(state.active&&!document.hidden)fallback(v,state)})
   v.addEventListener('error',()=>fallback(v,state))
   v.addEventListener('waiting',()=>{
    if(state.active&&!state.timer&&!state.img)state.timer=setTimeout(()=>fallback(v,state),1800)
   })
  }
  if(!on||!enabled()||document.hidden){
   state.active=false
   clear(state)
   v.autoplay=false
   v.pause()
   return
  }
  const src=v.getAttribute('src')
  if(small&&!src.startsWith('media/loop-'))v.src=src.replace('media/','media/loop-')
  if(state.active&&state.src===v.src)return
  clear(state)
  state.active=true
  state.src=v.src
  state.position=v.currentTime
  attempt(v,state)
 }
 function init(refresh){
  const control=document.createElement('button')
  control.type='button'
  control.className='motion-choice'
  function apply(){
   document.documentElement.classList.toggle('motion-enabled',enabled())
   control.hidden=!preference.matches
   control.textContent=optIn?'Pause previews':'Play previews'
   refresh()
  }
  control.onclick=()=>{
   optIn=!optIn
   try{sessionStorage.setItem('ath:motion',optIn?'on':'off')}catch{}
   apply()
  }
  document.body.append(control)
  function retry(){
   if(!enabled()||document.hidden)return
   for(const v of document.querySelectorAll('main video')){
    const state=states.get(v)
    if(state?.active&&(v.paused||state.img))attempt(v,state)
   }
  }
  for(const type of ['touchend','pointerup','keydown'])document.addEventListener(type,retry,{passive:true})
  window.addEventListener('pageshow',()=>{refresh();retry()})
  document.addEventListener('visibilitychange',refresh)
  if(preference.addEventListener)preference.addEventListener('change',()=>{optIn=false;apply()})
  else preference.addListener(apply)
  apply()
 }
 return {set,init,enabled,small}
})()

