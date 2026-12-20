const mobile=matchMedia('(max-width:760px) and (orientation:portrait)')
const listen=(m,f)=>m.addEventListener?m.addEventListener('change',f):m.addListener(f)
const rail=document.querySelector('nav')
const cards=[...rail.querySelectorAll('a')]
const campaign=new URLSearchParams(location.search).get('utm_campaign')?.slice(0,80)
if(campaign)for(const link of cards){
 const url=new URL(link.href)
 url.searchParams.set('utm_campaign',campaign)
 link.href=url.href
}
let index=0, warm=!mobile.matches
function warmNext(){
 if(!warm){warm=true;update()}
}
setTimeout(warmNext,1600)
cards.forEach((card,i)=>{
 card.addEventListener('click',e=>{
  if(mobile.matches && i!==index){e.preventDefault();go(i)}
 })
 card.addEventListener('focus',()=>{if(mobile.matches && card.matches(':focus-visible'))go(i)})
})
function go(i){
 if(!mobile.matches)return
 const top=cards[i].offsetTop-cards[0].offsetTop
 rail.scrollTo({top,behavior:'smooth'})
}
function update(){
 cards.forEach((card,i)=>{
  const selected=i===index
  card.classList.toggle('active',selected)
  for(const v of card.querySelectorAll('video'))athPreviews.set(v,!mobile.matches||selected||(warm&&Math.abs(i-index)===1))
 })
}
function sync(){
 if(!mobile.matches){index=0;return}
 const top=rail.scrollTop
 const positions=cards.map(card=>card.offsetTop-cards[0].offsetTop)
 let nearest=0
 positions.forEach((pos,i)=>{
  if(Math.abs(pos-top)<Math.abs(positions[nearest]-top))nearest=i
  const adjacent=positions[i+(top>pos?1:-1)]
  const d=Math.min(1,Math.abs(top-pos)/(Math.abs(adjacent-pos)||1))
  cards[i].style.setProperty('--focus',(1-d*d*(3-2*d)).toFixed(4))
 })
 if(nearest!==index){index=nearest;update()}
}
rail.addEventListener('pointerdown',warmNext,{once:true})
rail.addEventListener('scroll',()=>{warmNext();sync()},{passive:true})
window.addEventListener('resize',sync)
document.fonts?.ready.then(sync)
rail.addEventListener('keydown',e=>{
 if(!mobile.matches||!['ArrowUp','ArrowDown'].includes(e.key))return
 e.preventDefault()
 const next=Math.max(0,Math.min(cards.length-1,index+(e.key==='ArrowDown'?1:-1)))
 cards[next].focus({preventScroll:true})
 go(next)
})
let lastWheel=-Infinity
rail.addEventListener('wheel',e=>{
 if(!mobile.matches||e.ctrlKey||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return
 e.preventDefault()
 if(performance.now()-lastWheel<480)return
 lastWheel=performance.now()
 go(Math.max(0,Math.min(cards.length-1,index+Math.sign(e.deltaY))))
},{passive:false})
listen(mobile,()=>{sync();update()})
athPreviews.init(()=>{sync();update()})
