;(()=>{
 const root=document.documentElement
 const storageKey='ath:theme'
 const meta=document.querySelector('meta[name="theme-color"]')
 const button=document.createElement('button')
 const ru=root.lang==='ru'
 button.type='button'
 button.className='theme-toggle'
 button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><g class="sun"><circle cx="12" cy="12" r="4.25"/><path d="M12 1.8v2.3m0 15.8v2.3M1.8 12h2.3m15.8 0h2.3M4.8 4.8l1.6 1.6m11.2 11.2 1.6 1.6m0-14.4-1.6 1.6M6.4 17.6l-1.6 1.6"/></g><path class="moon" d="M20.8 14.3A9.2 9.2 0 0 1 9.7 3.2a9 9 0 1 0 11.1 11.1Z"/></svg>'
 function apply(theme){
  const dark=theme!=='light'
  root.dataset.theme=dark?'dark':'light'
  meta.content=dark?'#141518':'#ffffff'
  button.title=ru?(dark?'Светлая тема':'Тёмная тема'):(dark?'Switch to light mode':'Switch to dark mode')
  button.setAttribute('aria-label',button.title)
 }
 function sync(){
  try{apply(localStorage.getItem(storageKey))}catch{apply(root.dataset.theme)}
 }
 button.onclick=()=>{
  apply(root.dataset.theme==='dark'?'light':'dark')
  try{localStorage.setItem(storageKey,root.dataset.theme)}catch{}
 }
 sync()
 const host=document.querySelector('header,.intro')||document.body
 host.append(button)
 window.addEventListener('storage',e=>{if(e.key===storageKey||e.key===null)sync()})
 window.addEventListener('pageshow',sync)
})()

