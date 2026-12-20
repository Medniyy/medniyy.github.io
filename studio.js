function enterStudio(){document.body.classList.add('direct')}
document.querySelector('.opening').addEventListener('click',enterStudio)
document.addEventListener('keydown',e=>{if(e.key==='Tab'||e.key==='Escape')enterStudio()})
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
let index=0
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
  for(const v of card.querySelectorAll('video'))athPreviews.set(v,!mobile.matches||Math.abs(i-index)<=1)
 })
}
function sync(){
 const distance=card=>Math.abs(card.offsetTop-cards[0].offsetTop-rail.scrollTop)
 const i=mobile.matches?cards.reduce((best,card,n)=>distance(card)<distance(cards[best])?n:best,0):0
 if(i!==index){index=i;rail.classList.add("explored");update()}
}
rail.addEventListener('pointerdown',()=>rail.classList.add('explored'),{once:true})
rail.addEventListener('scroll',sync,{passive:true})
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
