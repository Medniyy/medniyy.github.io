// Shared by the home carousel and service galleries. Full-screen players are independent.
window.athPreviews=(()=>{

 const small=matchMedia('(max-width:760px), (pointer:coarse)').matches
 // Touch devices keep one media timeline. Replacing a playing element can
 // briefly show its poster or rewind the frame as Safari attaches the layer.
 const stable=small||navigator.maxTouchPoints>0
 function chooseSource(v,state){
  let src=v.getAttribute('src')
  if(!stable||state.chosen)return
  state.chosen=true
  const light=src.replace(/^media\/(?!loop-)/,'media/loop-')
  const net=navigator.connection
  const high=!net?.saveData&&!/2g|3g/.test(net?.effectiveType)&&!/^media\/loop-(tile-|split|mobile-clips|home-clips)/.test(light)
  v.dataset.preview=light
  const chosen=high?light.replace('media/loop-','media/hq-'):light
  if(src!==chosen)v.src=chosen
 }
 const states=new WeakMap()
 const queue=new Set()
 let busy=false
 const eligible=v=>{
  const r=v.getBoundingClientRect()
  return states.get(v)?.active&&!document.hidden&&!v.paused&&v.readyState>=2&&v.isConnected&&
   r.width>0&&r.height>0&&r.bottom>0&&r.top<innerHeight&&r.left<innerWidth&&r.right>0&&
   (!v.closest('nav a')||!matchMedia('(max-width:760px) and (orientation:portrait)').matches||v.closest('a.active'))
 }
 function enqueue(v){
  const net=navigator.connection
  if(net?.saveData||/2g|3g/.test(net?.effectiveType)||!eligible(v))return
  const state=states.get(v)
  if(state.tried||!/^media\/loop-(?!split|mobile-clips|home-clips)/.test(v.getAttribute('src')))return
  queue.add(v)
  pump()
 }
 async function pump(){
  if(busy||!queue.size)return
  busy=true
  const [v]=queue
  queue.delete(v)
  const state=states.get(v)
  let next,swapped=false
  const controller=new AbortController()
  const deadline=setTimeout(()=>controller.abort(),12000)
  try{
   if(!eligible(v))return
   state.tried=true
   const src=v.getAttribute('src').replace(/^media\/loop-(tile-)?/,'media/hq-')
   next=v.cloneNode(false)
   next.removeAttribute('autoplay')
   next.muted=next.defaultMuted=next.playsInline=true
   next.preload='auto'
   next.dataset.quality='high'
   next.dataset.preview=v.getAttribute('src')
   next.style.cssText='position:fixed;top:0;left:0;width:4px;height:4px;opacity:0;pointer-events:none'
   next.setAttribute('aria-hidden','true')
   document.body.append(next)
   next.src=src
   await new Promise((resolve,reject)=>{
    next.onloadedmetadata=()=>{next.currentTime=v.currentTime % next.duration}
    next.oncanplay=()=>{if(!next.seeking&&next.readyState>=3)resolve()}
    next.onseeked=next.oncanplay
    next.onerror=reject
    controller.signal.onabort=reject
    next.load()
   })
   next.onloadedmetadata=next.onseeked=next.oncanplay=next.onerror=null
   await Promise.race([next.play(),new Promise((_,reject)=>{controller.signal.onabort=reject})])
   if(!eligible(v)||next.readyState<2){state.tried=false;return}
   clear(state)
   state.active=false
   next.style.cssText=v.style.cssText
   if(!v.hasAttribute('aria-hidden'))next.removeAttribute('aria-hidden')
   v.replaceWith(next)
   swapped=true
   v.pause()
   v.removeAttribute('src')
   v.load()
   set(next,true)
   next.dispatchEvent(new Event('previewupgrade',{bubbles:true}))
  }catch{/* The lightweight video keeps playing. */}
  finally{
   clearTimeout(deadline)
   if(next&&!swapped){next.remove();next.pause();next.removeAttribute("src");next.load()}
   busy=false
   pump()
  }
 }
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
  img.onload=()=>{if(state.img===img&&state.active){if(!v.paused&&v.readyState>=3&&v.currentTime>0){clear(state);return}v.after(img);v.autoplay=false;v.pause()}}
  state.img=img
  img.src=(v.dataset.preview||v.getAttribute('src')).replace('loop-tile-','loop-').replace(/^media\/(?!loop-)/,'media/loop-').replace('.mp4','.webp')
 }
 function attempt(v,state){
  if(!state.active||document.hidden)return
  v.preload='auto'
  v.defaultMuted=true
  v.muted=true
  v.playsInline=true
  v.setAttribute('webkit-playsinline','')
  v.autoplay=true
  if(!stable&&!state.timer&&!state.img)state.timer=setTimeout(()=>fallback(v,state),small?3200:1200)
  try{v.play()?.catch(e=>{
   if(e.name!=='AbortError'&&!v.error)fallback(v,state)
  })}catch{fallback(v,state)}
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
    if(!stable&&!v.dataset.quality&&performance.now()>2300&&document.readyState==='complete')enqueue(v)
   })
   v.addEventListener('pause',()=>{
    if(!state.active||document.hidden)return
    if(stable){
     // A scroll-induced pause is not an autoplay failure.
     if(!state.resumePending){
      state.resumePending=true
      setTimeout(()=>{
       state.resumePending=false
       if(state.active&&!document.hidden&&v.paused&&!state.img)attempt(v,state)
      },240)
     }
     return
    }
    // WebKit can pause on reparenting. Let the player resume before showing WebP.
    if(v.dataset.quality&&!state.retried){
     state.retried=true
     requestAnimationFrame(()=>{if(v.paused&&state.active)attempt(v,state)})
    }else if(v.paused)fallback(v,state)
   })
   v.addEventListener('error',()=>{
    if(stable&&v.getAttribute('src').startsWith('media/hq-')){
     v.src=v.dataset.preview
     attempt(v,state)
    }else fallback(v,state)
   })
   v.addEventListener('waiting',()=>{
    if(!stable&&state.active&&!state.timer&&!state.img)state.timer=setTimeout(()=>fallback(v,state),small?3200:1200)
   })
  }
  if(!on||document.hidden){
   state.active=false
   clear(state)
   v.autoplay=false
   v.pause()
   return
  }
  chooseSource(v,state)
  const src=v.getAttribute('src')
  if(!stable&&!v.dataset.quality&&(/^media\/(clip[123]|source2)\.mp4$/.test(src))&&!src.startsWith('media/loop-'))v.src=src.replace('media/','media/loop-')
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

