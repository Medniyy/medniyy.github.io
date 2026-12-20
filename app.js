const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const interviews = document.body.classList.contains('interviews')
const launch = !interviews && document.body.classList.contains('launch')
const activation=document.body.classList.contains('activations')
const service = activation?'activations':interviews ? 'interviews' : launch ? 'launch' : 'clips'
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const pages = {
 clips:{
  title:'One interview. <em>10 clips.</em>',
  intro:'Join us for one call or send an existing recording. We turn it into a month of short videos in your style.',
  cta:'Plan my clips',
  choices:['Turn my recording into clips','Record a call with me','Help me decide'],
  steps:[
    ['We prep','We study your product and write questions your audience cares about.'],
    ['You talk','Join one remote interview. Already have a podcast or video? Just send the link.'],
    ['We deliver','We edit, design and caption each clip. Get the whole batch at once or let us post throughout the month.']
  ],
  faq:[
    ['What should I prepare for the call?', 'Just tell us what your product does, who it helps and what you do best. We’ll research your product, shape the questions and guide the conversation. No script or existing podcast needed.'],
    ['Do I need a camera or a microphone?', 'A phone is enough. We’ll help you find good light, frame the shot and get clear sound in your space. If you already have a camera or mic, we’ll help you set it up. If you want to upgrade, we’ll recommend what’s worth buying for your budget.'],
    ['How many clips will I get?', 'Two posts a week? We can plan eight clips for four weeks. Posting more often? We’ll agree on the right number for your schedule and arrange another recording if needed.'],
    ['Can you create a look for my brand?', 'We can match your guidelines or design a visual style from scratch. You approve a sample with your fonts, colors, captions and graphics before we edit the rest.'],
    ['Can you manage this every month?', 'Yes. We can run one interview each month, edit the clips and schedule approved posts. We can also make extra videos for launches or specific channels.']
  ]
 },
 launch:{
  title:'Show why it <em>matters.</em>',
  intro:'We turn complex products into short films that show customers exactly how you solve their problem.',
  cta:'Discuss a project',
  choices:['Product video','Launch video','Music video','Something else'],
  steps:[
    ['Share the product','Send a link or walk us through a demo. Tell us who needs to see it.'],
    ['Choose a direction','We pitch a concept, script and visual references for your brand.'],
    ['Launch the campaign','We deliver your film and shorter edits for each channel. We can also schedule and publish them for you.']
  ],
  faq:[
    ['Does it have to be a launch?', 'No. We also create feature demos, brand films, music videos and ongoing social campaigns.'],
    ['What if we have no footage?', 'We can build around product screens, original graphics and animation. A link or a private demo is enough to start.'],
    ['Can you deliver several versions?', 'Yes. We plan alternative hooks, lengths and aspect ratios around where you’ll post.']
  ]
 },
 interviews:{
  title:'You talk. <em>We edit.</em>',
  intro:'Send a recording or join us for a remote interview. We’ll deliver a polished episode and short clips for social.',
  cta:'Plan my edit',
  choices:['Record an interview','Edit my footage','Record and edit'],
  steps:[
    ['Send a link or join a call','Share your footage, or let us prepare the questions and record the interview with you online.'],
    ['We shape the story','We tighten the conversation, clean up audio and match the cameras. You review the first cut.'],
    ['Reach your audience','Get your episode and captioned clips in one batch, or let us publish them on your schedule.']
  ],
  faq:[
    ['Can you edit remote recordings?', 'Yes. We work with video calls, studio footage, on-location interviews and multicamera podcasts. Your team can record anywhere.'],
    ['Can you turn older episodes into clips?', 'Send the episode link. We’ll find self-contained moments, reframe them for mobile and add branded captions and graphics.'],
    ['Can you run our series?', 'We can edit every episode, make teasers, schedule posts and create a consistent visual style for the series.']
  ]
 }
}
const page = activation?program:pages[service]
if(activation && ongoing){
 document.body.classList.add('ongoing')
 
}
if(activation && location.protocol==='file:')document.title=ongoing?'Ambassadors':'Activations'
page.faq.push(['How much does it cost and when can we start?', 'We quote each project individually. Tell us what you have in mind or book a call. We’ll agree on the scope, price and earliest start date together.'])
const sources = [['source2','Original interview','00:38'],['clip1','Finding a contact','00:28'],['clip2','Demo day','00:30'],['clip3','From idea to first user','00:32']]
const films = interviews ? [
 ['founders','Founders','00:23'],['profile','Company story','00:34'],['street','Street edit','00:25'],['customer','Customer story','00:24'],['field','Interview','00:22'],['clip2','Podcast clips','00:30']
] : [
 ['shield','Product film','00:26'],['bangkok','Launch','00:39'],['monke','Trailer','00:35'],['single','Music video 1','01:08'],['song','Music video 2','00:36'],['anthem','Music video 3','01:10']
]
const portrait = id=>id.startsWith('clip') || id==='field'
function card([id,title,time,post]){
 const preview=post || (interviews && id!=='clip2')?'preview-'+id:id
 if(post)return `<a class="video" href="https://x.com/${post}" target="_blank" rel="noopener" aria-label="Watch ${title} on X"><video loop muted playsinline preload="none" poster="media/still-${id}.webp" src="media/${preview}.mp4"></video><i aria-hidden="true"></i><small>${time}</small></a>`
 const poster='media/still-'+id+'.webp'
 return `<button class="video ${portrait(id)?'portrait':''}" data-id="${id}" aria-label="Play ${title}"><video loop muted playsinline preload="none" poster="${poster}" src="media/${preview}.mp4"></video><i aria-hidden="true"></i><small>${time}</small></button>`
}
const clips = `<section class="demo" id="work">
<div class="before"><div class="label">Original interview</div>${card(sources[0])}</div>
<svg class="arrow" viewBox="0 0 122 68" fill="none" aria-hidden="true"><path d="M5 53Q46 0 112 32 M88 8Q97 19 115 33L84 47" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>
<div class="after"><div class="label">Finished clips</div><div class="row">${sources.slice(1).map((item,i)=>`<div style="--n:${i}">${card(item)}</div>`).join('')}</div></div>
</section>`
const categories=interviews?films.map(f=>f[1]):['Product film','Launch','Trailer','Music videos']
const musicPicker=launch?`<div class="tracks" hidden role="group" aria-label="Choose a music video">
${films.slice(3).map(([id,title],i)=>`<button data-track="${i+3}" aria-label="${title}" aria-pressed="false"><img src="media/${id}.jpg" alt=""></button>`).join('')}</div>`:''
const gallery = `<section class="films" id="work">
<div class="tabs">${categories.map((title,i)=>`<button data-tab="${i}" aria-pressed="${i===0}">${title}</button>`).join('')}${launch?'<button class="request custom">What’s yours?</button>':''}</div>
${musicPicker}
${films.map((item,i)=>`<article ${i?'hidden':''}>${card(item)}</article>`).join('')}
${interviews?'<a class="cross" href="clips.html">See one interview become 10 clips</a>':''}</section>`
const action = `<button class="btn primary request">${page.cta}</button>`
const audiences={
 clips:[
  ['Podcasters','Turn one episode into a series of short clips.'],
  ['Founders','Explain your product in quick answers to customer questions.'],
  ['Creators and experts','Build your personal brand with weekly tips from one call.']
 ],
 launch:[
  ['Startups','Introduce your new app with a launch video.'],
  ['Businesses','Show how your product works in a short film.'],
  ['Marketing teams and agencies','Get a campaign trailer and shorter ads for social media.'],
  ['Artists and labels','Release a music video and teasers for your next single.']
 ],
 interviews:[
  ['Podcasters','Send your raw recording for a full edit and short highlights.'],
  ['Founders and experts','Record a remote interview to build your personal brand.'],
  ['Event organizers','Turn panels and guest interviews into episodes.'],
  ['Brand and marketing teams','Turn customer interviews into stories for your website.']
 ],
 ambassadors:[
  ['Apps and fintech teams','We show people how to use your wallet or payment app.'],
  ['Consumer brands','We demo your phone, wear your clothing or hand out drink samples.'],
  ['Community teams','We represent you at events and keep conversations going online.']
 ],
 activations:[
  ['App teams','Help guests install your app and try a feature on the spot.'],
  ['Product brands','Let people taste a drink, try on a jacket or test a device.'],
  ['Event organizers and sponsors','Bring people to your booth with a challenge they can share.']
 ]
}
const audienceKey=activation && ongoing?'ambassadors':service
const platformIcons={
 Instagram:'<g fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.7"/></g><circle cx="18" cy="6" r="1.35"/>',
 Facebook:'<circle cx="12" cy="12" r="11"/><path fill="white" d="M10.3 23v-8.5H7.5V11h2.8V8.6c0-3 1.8-4.7 4.6-4.7l2.7.2v3.1h-1.8c-1.4 0-1.8.7-1.8 1.8v2h3.4l-.6 3.5H14V23Z"/>',
 TikTok:'<path d="M13 2h3.6a5.6 5.6 0 0 0 5.3 5.3v3.8a9.4 9.4 0 0 1-5.2-1.7v6.2a7 7 0 1 1-8-6.8v3.9a3.15 3.15 0 1 0 4.3 3Z"/>',
 YouTube:'<rect x="1" y="4.3" width="22" height="15.4" rx="4.5"/><path fill="white" d="M10 8.4v7.2l6.2-3.6Z"/>',
 LinkedIn:'<rect x="1" y="1" width="22" height="22" rx="3"/><circle fill="white" cx="6.4" cy="6.6" r="1.8"/><path fill="white" d="M5 10h3v9H5zm5 0h3v1.2c2-2.6 6.4-2 6.4 2.7V19h-3v-5c0-2.5-3.3-2.3-3.3.2V19H10Z"/>',
 X:'<path fill-rule="evenodd" d="M2 2h6.3l5.1 6.8L19.4 2H22l-7.4 8.4L23 22h-6.3l-5.6-7.6L4.4 22H1.8l8.1-9.2Zm3.5 1.8 12.1 16.4h1.9L7.4 3.8Z"/>'
}
const platforms=['Instagram','TikTok','Facebook','YouTube',activation?'X':'LinkedIn']
const fit=`<section class="fit" aria-labelledby="fit-title">
<h2 id="fit-title">Is this <em>for me?</em></h2>
<dl>${audiences[audienceKey].map(([who,why])=>`<div><dt>${who}</dt><dd>${why}</dd></div>`).join('')}</dl>
<div class="channels"><p>We format your videos for</p><ul>${platforms.map(name=>`<li><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">${platformIcons[name]}</svg>${name}</li>`).join('')}</ul></div>
${action}</section>`
const more = `<section class="more split">
<div><h2>Need something <em>else?</em></h2>
<p>Tell us what you want to achieve. We’ll build a plan around your audience, channels and budget.</p></div>
<div><p>From a single video to a monthly series, we can handle research, scripts, remote recording, voiceover, editing and publishing. You approve the work before it goes live.</p>
<button class="btn primary request custom">Tell us your idea</button></div></section>`
if(!$('main h1'))$('main').innerHTML=`${activation?programTabs:''}<section class="hero"><h1>${page.title}</h1><p>${page.intro}</p>${action}</section>
${activation?activationWork(card):service==='clips'?clips:gallery}
<section class="portfolio"><h2>Across all ATH Studio projects</h2>
<div class="results"><div><strong>200+</strong>Posts</div><div><strong>10M+</strong>Views</div><div><strong>10K+</strong>Engagements</div></div></section>
${fit}
<section id="package"><h2>How it works</h2><div class="steps">${page.steps.map(([title,text],i)=>`<div><strong>0${i+1}</strong><h3>${title}</h3><p>${text}</p></div>`).join('')}</div>${action}</section>
${activation?'':more}
<section id="faq" class="split"><h2>FAQ</h2><div>${page.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
<section class="end"><h2>Prefer a call?</h2>${$('header .btn').outerHTML}</section>`
const campaign=new URLSearchParams(location.search).get('utm_campaign')?.slice(0,80)||''
if(campaign) for(const link of all('a[href*=".html"],a[href^="/"]')){
 const url=new URL(link.href)
 url.searchParams.set('utm_campaign',campaign)
 link.href=url.href
}
const player=$('#player'), video=$('#player video'), contact=$('#contact')
let visible=false
function previews(){
 for(const v of all('main video')){
  athPreviews.set(v,visible&&!player.open&&!contact.open&&!v.closest('[hidden]'))
 }
}
const demo=document.querySelector('.demo')
if(demo){
 const touchLayout=matchMedia('(max-width:760px), (pointer:coarse)')
 const row=demo.querySelector('.after .row')
 const clips=[...row.children]
 const sections=all('main > section:not(.hero):not(.demo)')
 let frame=0
 const clamp=x=>Math.max(0,Math.min(1,x))
 const ease=x=>{const p=clamp(x);return p*p*(3-2*p)}
 function revealOnScroll(){
  frame=0
  if(!touchLayout.matches){
   demo.classList.remove('scrub')
   for(const tile of clips)tile.style.pointerEvents=''
   return
  }
  demo.classList.add('scrub')
  const height=document.documentElement.clientHeight
  const y=Math.max(0,window.scrollY)
  const top=row.getBoundingClientRect().top+window.scrollY
  const start=Math.max(0,top-height*.91)
  const distance=Math.min(410,Math.max(240,height*.43))
  const progress=clamp((y-start)/distance)
  demo.style.setProperty('--progress',progress.toFixed(3))
  demo.style.setProperty('--arrow',ease((y-start+100)/130).toFixed(3))
  clips.forEach((tile,i)=>{
   const amount=ease((progress-i*.31)/.38)
   tile.style.setProperty('--shown',amount.toFixed(3))
   tile.style.pointerEvents=amount<.25?'none':''
  })
  for(const section of sections){
   const amount=ease((height-section.getBoundingClientRect().top)/(height*.23))
   section.style.setProperty('--seen',amount.toFixed(3))
  }
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(revealOnScroll)}
 window.addEventListener('scroll',schedule,{passive:true})
 window.addEventListener('resize',schedule)
 window.addEventListener('pageshow',schedule)
 document.fonts.ready.then(schedule)
 revealOnScroll()
}
function refreshWork(){
 if(visible && activation)$('#work').classList.add('run')
 if(visible && $('.demo') && !$('.demo').classList.contains('run')){
   $('.demo').classList.add('run')
 }
 previews()
}
const observer=new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting
 refreshWork()
},{threshold:0,rootMargin:'240px 0px'})
observer.observe($('#work'))
if(activation){
 for(const button of all('[data-feature]'))button.onclick=()=>{
  all('[data-feature]').forEach(el=>el.setAttribute('aria-pressed',el===button))
  all('.featured-film').forEach((el,i)=>el.hidden=i!==Number(button.dataset.feature))
  previews()
 }
}
if(activation){
 if(ongoing && (document.body.dataset.film||new URLSearchParams(location.search).get('film'))==='seoul-interview')all('[data-feature]')[1].click()
 for(const link of all('.postgrid a'))link.addEventListener('pointerenter',previews)
}
if(!reduced){
 const counter=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue
   counter.unobserve(target)
   const original=target.textContent
   const number=parseInt(original.replaceAll(',',''),10)
   const suffix=original.replace(/^[\d,]+/,'')
   const format=new Intl.NumberFormat('en-US',{minimumIntegerDigits:original.startsWith('0')?2:1})
   target.setAttribute('aria-label',original)
   target.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:440,easing:'ease-out'})
   if(target.closest('.results'))continue
   if(!Number.isFinite(number))continue
   const start=performance.now()
   function tick(now){
    const t=Math.max(0,Math.min(1,(now-start)/1050))
    const progress=1-(1-t)**3
    target.textContent=t===1?original:format.format(Math.floor(number*progress))+suffix
    if(t<1)requestAnimationFrame(tick)
   }
   requestAnimationFrame(tick)
  }
 },{threshold:.5})
 all('.results strong,.steps strong').forEach(el=>counter.observe(el))
}
athPreviews.init(refreshWork)
const highlights={shield:[8,23],bangkok:[7,22],monke:[10,24],single:[14,28],song:[10,24],anthem:[11,26]}
function bindHighlight(el){
 const [start,end]=athPreviews.small?[0,4.85]:highlights[el.closest('[data-id]').dataset.id]
 el.addEventListener('loadedmetadata',()=>{el.currentTime=start},{once:true})
 el.addEventListener('timeupdate',()=>{if(el.currentTime<end || el.paused)return
  const i=films.findIndex(([id])=>id===el.closest('[data-id]').dataset.id)
  el.currentTime=start
  if(i>=3 && !manualTrack)selectFilm(i===5?3:i+1)})
}
if(launch){
 for(const el of all('article video'))bindHighlight(el)
 document.addEventListener('previewupgrade',e=>{if(e.target.matches('article video'))bindHighlight(e.target)})
}
let manualTrack=false
function selectFilm(i){
 all('[data-tab]').forEach((b,n)=>b.setAttribute('aria-pressed',n===(launch?Math.min(i,3):i)))
 if(launch){
  $('.tracks').hidden=i<3
  all('[data-track]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.track)===i))
 }
 all('article').forEach((el,n)=>el.hidden=i!==n)
 previews()
}
if(launch||interviews){
 const query=(document.body.dataset.film||new URLSearchParams(location.search).get('film'))
 const alias={wormhole:'field',conta:'shield',reel:'shield',mirror:'shield',summer:'song',story:'customer'}
 selectFilm(Math.max(0,films.findIndex(([id])=>id===(alias[query]||query))))
}
function showFilm(id){
 if(!player.open)player.showModal()
 previews()
 video.defaultMuted=true
 video.muted=true
 video.src='media/'+id+'.mp4'
 video.poster='media/'+id+'.jpg'
 video.className=portrait(id)?'tall':''
 const n=Number(id.slice(-1))
 $('.switch').innerHTML=/^(source|clip)/.test(id)?['source','clip'].map((k,i)=>`<button data-id="${k+n}" aria-pressed="${k+n===id}">${i?'Final clip':'Original'}</button>`).join(''):''
 video.play().catch(()=>{})
}
player.onclose=()=>{video.pause();video.removeAttribute('src');video.load();previews()}
contact.onclose=()=>{
 previews()
}
document.addEventListener('click',e=>{
 const target=e.target
 if(target.matches('[data-tab]')){
  manualTrack=false
  selectFilm(Number(target.dataset.tab))
 }
 const track=target.closest('[data-track]')
 if(track){
  manualTrack=true
  selectFilm(Number(track.dataset.track))
 }
 const b=target.closest('[data-id]')
 if(b)showFilm(b.dataset.id)
 if(target.closest('.request')){
  if(location.protocol==='file:'){
   location.href='http://127.0.0.1:4317/'+location.pathname.split('/').pop()+location.search+'#request'
   return
  }
  configureRequest(!!target.closest('.custom'))
  openInquiry()
 }
 if((target.closest('.close')||target.matches('dialog'))&&!(sending&&target.closest('#contact')))target.closest('dialog').close()
})
const services=$('.services')
document.addEventListener('click',e=>{if(!services.contains(e.target))services.open=false})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && services.open){services.open=false;services.querySelector('summary').focus()}
})
// On touch Safari, focusout may have no relatedTarget before the link's click.
document.addEventListener('focusin',e=>{if(services.open&&!services.contains(e.target))services.open=false})
window.addEventListener('pageshow',e=>{if(e.persisted)services.open=false})
const form=$('#contact form')
// Keep the same top edge on every step. Safari's keyboard changes the
// visual viewport without necessarily changing the layout viewport.
const compactForm=matchMedia('(max-width:760px), (pointer:coarse)')
const viewport=window.visualViewport
function sizeInquiry(){
 if(!compactForm.matches)return
 const height=Math.floor(viewport?.height||innerHeight)
 const offset=Math.max(0,Math.round(viewport?.offsetTop||0))
 contact.style.setProperty('--visible-height',height+'px')
 contact.style.setProperty('--visible-top',offset+'px')
 contact.classList.toggle('short-view',height<450)
 const field=document.activeElement
 if(!contact.open||!field?.matches('input:not([type=radio]),textarea'))return
 const region=field.closest('.step-fields')
 if(!region)return
 const bounds=region.getBoundingClientRect(),control=field.getBoundingClientRect()
 if(control.bottom>bounds.bottom-4)region.scrollTop+=control.bottom-bounds.bottom+4
 else if(control.top<bounds.top)region.scrollTop+=control.top-bounds.top
}
function sizeOpenInquiry(){if(contact.open)sizeInquiry()}
viewport?.addEventListener('resize',sizeOpenInquiry)
viewport?.addEventListener('scroll',sizeOpenInquiry)
window.addEventListener('resize',sizeOpenInquiry)
contact.addEventListener('focusin',()=>requestAnimationFrame(sizeOpenInquiry))
function openInquiry(){
 sizeInquiry()
 contact.showModal()
 sizeInquiry()
 previews()
}
const monthly=activation&&ongoing
const offers={
 clips:'We’ll suggest what to record, how many clips to make and what it’ll cost.',
 launch:'We’ll suggest a video format, a creative direction and a price.',
 interviews:'We’ll recommend a recording or editing plan and send a quote.',
 activations:monthly?'We’ll suggest a monthly plan for your brand and what it’ll cost.':'We’ll suggest an event idea and estimate what it’ll cost to run.'
}
const budgets=['Under $1,000','$1,000 – $2,499','$2,500 – $4,999','$5,000 – $9,999','$10,000+']
let step=0, sending=false, draftType=''
form.noValidate=true
function configureRequest(custom=false,eventBrief=false){
 if(sending)return
 const type=eventBrief?'event':custom?'custom':'standard'
 const choices=eventBrief?['Plan an activation','Run an event','Help me decide']:custom?['One video','Ongoing content','Help me decide']:page.choices
 if(type!==draftType){
  draftType=type
  form.innerHTML=`
   <div class="step-head"><button type="button" data-back>Back</button><span class="step-count"></span></div>
   <div class="step-track" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
   <div data-step>
    <h2 tabindex="-1" autofocus>How can we help?</h2>
    <p>${eventBrief?offers.activations:offers[service]}</p>
    <input type="hidden" name="choice">
    <div class="pick-list">${choices.map(text=>`<button type="button" data-choice aria-pressed="false">${text}</button>`).join('')}</div>
   </div>
   <div data-step hidden>
    <h2 tabindex="-1">Where should we send your plan?</h2>
    <label>Your email<input name="email" type="email" autocomplete="email" inputmode="email" enterkeyhint="next" placeholder="you@company.com" maxlength="254" required pattern=".+@.+[.].+"></label>
    <button type="button" class="btn primary" data-next>Continue</button>
   </div>
   <div data-step hidden>
    <h2 tabindex="-1">Where can we see your work?</h2>
    <p>Share your website, social profile or a project. We’ll take a look before we suggest a plan.</p>
    <label>Public link<input name="link" type="text" inputmode="url" enterkeyhint="next" autocomplete="url" autocapitalize="none" spellcheck="false" placeholder="yourbrand.com or x.com/yourbrand" maxlength="700" aria-describedby="link-error" required></label>
    <p id="link-error" role="alert" hidden></p>
    <label>Note (optional)<textarea name="note" rows="2" maxlength="700" placeholder="${eventBrief||activation?'Your audience, location or date':'What would you like to achieve?'}"></textarea></label>
    <button type="button" class="btn primary" data-next>Continue</button>
   </div>
   <div data-step hidden>
    <h2 tabindex="-1">What’s your ${monthly?'monthly':'project'} budget?</h2>
    <p>Choose a range in USD so we can recommend a plan that fits.</p>
    <div class="pick-list">${budgets.map(text=>`<label><input type="radio" name="budget" required value="${text}"><span>${text}</span></label>`).join('')}</div>
    <button type="submit" class="btn primary" disabled>Send request</button>
    <p role="status"></p>
   </div>`
 }
 for(const next of form.querySelectorAll('[data-next]')){
  const panel=next.parentElement
  if(panel.querySelector('.step-fields'))continue
  const fields=document.createElement('div')
  fields.className='step-fields'
  panel.classList.add('entry-step')
  while(panel.firstChild!==next)fields.append(panel.firstChild)
  panel.prepend(fields)
 }
 goToStep(0)
}
function goToStep(n){
 step=n
 const panels=form.querySelectorAll('[data-step]')
 panels.forEach((el,i)=>el.hidden=i!==n)
 form.querySelector('[data-back]').hidden=!n
 form.querySelector('.step-count').textContent='Step '+(n+1)+' of 4'
 form.querySelectorAll('.step-track i').forEach((el,i)=>el.classList.toggle('filled',i<=n))
 form.scrollTop=0
 const fields=panels[n].querySelector('.step-fields')
 if(fields)fields.scrollTop=0
 sizeInquiry()
 if(contact.open){
  panels[n].querySelector(n===1||n===2?'input':'h2').focus({preventScroll:true})
  requestAnimationFrame(sizeOpenInquiry)
 }
}
function projectLink(input){
 const raw=input?.trim()
 if(!raw||/[\s\\]/.test(raw))return ''
 try{
  const url=new URL(/^https?:\/\//i.test(raw)?raw:'https://'+raw)
  const host=url.hostname
  if(url.username||url.password||!host.includes('.')||host.length>253)return ''
  if(host.split('.').some(label=>!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label)))return ''
  if(!/\.(?:[a-z]{2,63}|xn--[a-z0-9-]+)$/i.test(host)||/\.(?:local|localhost|internal|invalid|test|lan|home|onion)$/i.test(host))return ''
  return url.href.length<=700?url.href:''
 }catch{return ''}
}
function validateLink(){
 const field=form.elements.link
 const url=projectLink(field.value)
 if(url){field.value=url;return true}
 if(step!==2)goToStep(2)
 field.setAttribute('aria-invalid','true')
 const error=form.querySelector('#link-error')
 error.textContent='Enter a public link, like yourbrand.com or x.com/yourbrand.'
 error.hidden=false
 field.focus()
 return false
}
form.addEventListener('input',e=>{
 if(e.target.name!=='link')return
 e.target.removeAttribute('aria-invalid')
 form.querySelector('#link-error').hidden=true
})
function advance(){
 if(step===2&&!validateLink())return
 if(step===1&&!form.elements.email.reportValidity())return
 if(step===1||step===2)goToStep(step+1)
}
form.addEventListener('click',e=>{
 const button=e.target.closest('button')
 if(!button||sending)return
 if(button.matches('[data-choice]')){
  form.elements.choice.value=button.textContent
  form.querySelectorAll('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',b===button))
  goToStep(1)
 }else if(button.matches('[data-next]'))advance()
 else if(button.matches('[data-back]'))goToStep(step-1)
})
form.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&!e.isComposing&&e.target.matches('input[name=email],input[name=link]')){
  e.preventDefault()
  advance()
 }
})
form.addEventListener('change',e=>{
 if(e.target.name==='budget'){
  form.querySelector('[type=submit]').disabled=false
  window.athEvent?.('budget-selected')
 }
})
contact.addEventListener('cancel',e=>{if(sending)e.preventDefault()})
if(location.hash==='#request' && location.protocol!=='file:'){
 configureRequest(false,launch && new URLSearchParams(location.search).get('project')==='activation')
 openInquiry()
 contact.addEventListener('close',()=>history.replaceState(null,'',location.pathname+location.search),{once:true})
}
// Offer help once, after a quiet stretch on a visible page.
const invitation=document.createElement('aside')
invitation.id='invitation'
invitation.hidden=true
invitation.setAttribute('aria-label','Project suggestion')
const [headline,copy]={
 activations:activation&&ongoing?['Which markets are next?', 'Tell us where you want a local presence. We’ll suggest a plan.']:['Have an event coming up?', 'Share the date and your goal. We’ll suggest an activity your audience can try.'],
 clips:['What could you post this month?', 'Tell us about your product. We’ll suggest topics for your first recording.'],
 launch:['Which video fits your product?', 'Share a link and we’ll suggest a creative direction for your campaign.'],
 interviews:['Have a recording in mind?', 'Tell us about your footage and we’ll suggest an edit for your audience.']
}[service]
invitation.innerHTML=`<button class="dismiss" aria-label="Dismiss">×</button><h3>${headline}</h3><p>${copy}</p>${action}`
document.body.append(invitation)
let idleTimer, offered=contact.open
try{offered ||= sessionStorage.getItem('ath:invited')==='yes'}catch{}
function finishInvitation(){
 clearTimeout(idleTimer)
 offered=true
 try{sessionStorage.setItem('ath:invited','yes')}catch{}
}
function dismissInvitation(){
 finishInvitation()
 invitation.hidden=true
}
function scheduleInvitation(){
 clearTimeout(idleTimer)
 if(offered || document.hidden || player.open || contact.open || document.querySelector("#quick[open]"))return
 idleTimer=setTimeout(()=>{
  if(document.hidden || player.open || contact.open || document.querySelector("#quick[open]") || offered)return
  finishInvitation()
  invitation.hidden=false
 },20000)
}
for(const event of ['pointermove','pointerdown','keydown','scroll','visibilitychange']){
 document.addEventListener(event,scheduleInvitation,{passive:true})
}
document.addEventListener('click',e=>{
 if(e.target.closest('.message-us,.request,.dismiss,a[href*="calendly.com"]'))dismissInvitation()
 else if(e.target.closest('[data-id]'))invitation.hidden=true
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && !invitation.hidden)dismissInvitation()
})
player.addEventListener('close',scheduleInvitation)
scheduleInvitation()
function requestData(form){
 const data=Object.fromEntries(new FormData(form))
 if(activation)data.choice=(ongoing?'Ambassadors':'Activations')+' / '+data.choice
 return {service:activation && ongoing?'ambassadors':service,...data,campaign}
}
form.onsubmit=async e=>{
 e.preventDefault()
 if(sending||!form.elements.choice?.value)return
 if(step!==3){advance();return}
 if(!form.elements.email.checkValidity()){goToStep(1);form.elements.email.reportValidity();return}
 if(!validateLink()||!form.reportValidity())return
 const submit=form.querySelector('[type=submit]'),status=form.querySelector('[role=status]')
 const body=JSON.stringify(requestData(form))
 sending=true
 form.inert=true
 submit.disabled=true
 status.textContent='Sending…'
 try{
  const response=await fetch(document.body.dataset.inbox||'/api/request',{
    method:'POST',headers:{'Content-Type':'application/json'},
    body,signal:AbortSignal.timeout(10000)
  })
  if(response.status!==201)throw Error()
  window.athEvent?.('request-sent')
  draftType=''
  const [title,details]={
   clips:['Your clip plan is next.','We’ll review your link and suggest topics, a clip count and a price.'],
   launch:['Let’s plan your video.','We’ll review your project and suggest a format, a creative direction and a price.'],
   interviews:['Let’s shape your interview.','We’ll review your link and recommend a recording or editing plan with a quote.'],
   activations:monthly?['Let’s plan your brand presence.','We’ll suggest where to represent your brand, what to post and a monthly budget.']:['Let’s plan your activation.','We’ll suggest an activity for your audience and estimate what it’ll cost.']
  }[service]
  const recipient=form.elements.email.value
  form.innerHTML=`<div class="confirmation">
   <div class="sent-mark"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M4 12l5 5L20 6"/></svg>Brief received</div>
   <h2 tabindex="-1">${title}</h2>
   <p>${details}</p>
   <p>Look for our email at <strong></strong>.</p>
   <a class="btn primary" href="https://calendly.com/athcamera" target="_blank" rel="noopener">Book a call</a>
   <button type="button">Back to the site</button>
  </div>`
  form.querySelector('strong').textContent=recipient
  form.querySelector('button').onclick=()=>contact.close()
 }catch{
  window.athEvent?.('request-error')
  submit.disabled=false
  status.innerHTML='We couldn’t save your request. Please try again or <a href="https://calendly.com/athcamera" target="_blank" rel="noopener">book a call</a>.'
 }finally{
  sending=false
  form.inert=false
  if(contact.open)(submit.isConnected?submit:form.querySelector('h2')).focus({preventScroll:true})
 }
}
