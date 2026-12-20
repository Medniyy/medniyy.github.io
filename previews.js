// Shared by the home carousel and service galleries. Full-screen players are independent.
window.athPreviews=(()=>{

 const small=matchMedia('(max-width:760px), (pointer:coarse)').matches
 const states=new WeakMap()
 function clear(state){
  clearTimeout(state.timer)
  state.timer=0
  state.img?.remove()
  state.img=null
 }
 function fallback(v,state){
  if(!state.active||state.img||document.hidden)return
  if(!v.paused&&v.readyState>=3&&v.currentTime>0){clear(state);return}
  const img=document.createElement('img')
  img.className='loop-preview'
  img.alt=''
  img.setAttribute('aria-hidden','true')
  img.onerror=()=>{img.remove();if(state.img===img)state.img=null}
  img.onload=()=>{if(state.img===img&&state.active){v.after(img);v.autoplay=false;v.pause()}}
  state.img=img
  img.src=v.getAttribute('src').replace('loop-tile-','loop-').replace(/^media\/(?!loop-)/,'media/loop-').replace('.mp4','.webp')
 }
 function attempt(v,state){
  if(!state.active||document.hidden)return
  v.preload='auto'
  v.defaultMuted=true
  v.muted=true
  v.playsInline=true
  v.setAttribute('webkit-playsinline','')
  v.autoplay=true
  if(!state.timer&&!state.img)state.timer=setTimeout(()=>fallback(v,state),small?3200:1200)
  try{v.play()?.catch(()=>fallback(v,state))}catch{fallback(v,state)}
 }
 function set(v,on){
  let state=states.get(v)
  if(!state){
   state={active:false}
   states.set(v,state)
   v.addEventListener('playing',()=>{if(!state.img?.isConnected)clear(state)})
   v.addEventListener('timeupdate',()=>{
    if(!state.img?.isConnected&&state.active&&!v.paused&&!v.seeking&&v.readyState>=2&&Math.abs(v.currentTime-state.position)>.04)clear(state)
    state.position=v.currentTime
   })
   v.addEventListener('pause',()=>{if(state.active&&!document.hidden)fallback(v,state)})
   v.addEventListener('error',()=>fallback(v,state))
   v.addEventListener('waiting',()=>{
    if(state.active&&!state.timer&&!state.img)state.timer=setTimeout(()=>fallback(v,state),small?3200:1200)
   })
  }
  if(!on||document.hidden){
   state.active=false
   clear(state)
   v.autoplay=false
   v.pause()
   return
  }
  const src=v.getAttribute('src')
  if((small||/^media\/(clip[123]|source2)\.mp4$/.test(src))&&!src.startsWith('media/loop-'))v.src=src.replace('media/','media/loop-')
  if(state.active&&state.src===v.src)return
  clear(state)
  state.active=true
  state.src=v.src
  state.position=v.currentTime
  attempt(v,state)
 }
 function init(refresh){
  function retry(){
   if(document.hidden)return
   for(const v of document.querySelectorAll('main video')){
    const state=states.get(v)
    if(state?.active&&v.paused&&!state.img?.isConnected)attempt(v,state)
   }
  }
  for(const type of ['touchend','pointerup','keydown'])document.addEventListener(type,retry,{passive:true})
  window.addEventListener('pageshow',()=>{refresh();retry()})
  document.addEventListener('visibilitychange',refresh)
  refresh()
 }
 return {set,init,small}
})()

