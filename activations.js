const legacyActivation=location.pathname.endsWith('/activations.html') && new URLSearchParams(location.search).get('mode')==='activation'
if(document.body.dataset.inbox && legacyActivation){
 const destination=new URL('activation.html',location.href)
 destination.search=location.search
 destination.searchParams.delete('mode')
 destination.hash=location.hash
 location.replace(destination)
}
const ongoing=!location.pathname.endsWith('/activation.html') && !legacyActivation
const program=ongoing?{
 title:'Your brand. <em>Worldwide.</em>',
 intro:'We represent your brand at events worldwide, create videos and keep the conversation going online.',
 cta:'Plan a partnership',
 choices:['Represent my brand','Manage our team','Both'],
 steps:[
 ['Learn your product','We get to know your customers, try the product and agree on goals, tone and what we can publish independently.'],
 ['Show up for you','We pick events, pitch ideas and start conversations. We film interviews, run demos and capture reactions on site.'],
 ['Keep it going','We edit, post and reply to your community. Between trips we produce new content remotely and report back on what worked.']
 ],
 faq:[
 ['Where can you represent us?', 'We’re based in Southeast Asia and travel to major events worldwide, including Korea Blockchain Week. We’ve worked in Seoul and Singapore and joined a team in Florianópolis, Brazil. Share your dates and we’ll check availability.'],
 ['How much time will this take from our team?', 'We agree on a brief and an approval process up front. Then we handle ideas, production, posting and community replies. You decide which decisions need your sign-off.'],
 ['Can you coordinate our ambassadors?', 'Yes. We can plan assignments, brief creators, review drafts and bring the team’s results into one report.'],
 ['What can you make remotely?', 'We can host recorded conversations, create tutorials and turn footage from your team into short videos for a regular posting schedule.']
 ]
}:{
 title:'<em>20 community posts</em> from one activation.',
 intro:'We build a live experience around your product, help people try it and send you videos to share after the event.',
 cta:'Plan an activation',
 choices:['Live activation','Product onboarding','Both'],
 steps:[
 ['Set the direction','Tell us what you want to achieve, or let us choose a goal and plan the activation around your product.'],
 ['We run it on site','We design the activity, host it on site and guide participants through their first use of your product.'],
 ['We take it online','We edit the highlights, publish the posts and send you the footage and a results report.']
 ],
 faq:[
 ['Can you help people install our app?', 'Yes. We can build a guided install into the activity and use your tracking link or QR code to measure how many participants complete it.'],
 ['Do we need to send a team?', 'We can host and film the whole experience. We’ll need access to your product and someone to approve the concept before the event.'],
 ['What can we publish afterwards?', 'We can deliver a recap film, participant interviews and short edits for your channels. We agree on the deliverables before the event and can handle posting too.']
 ]
}
const programTabs=`<nav class="programs" aria-label="Ways to work together">
<a href="activations.html" ${ongoing?'aria-current="page"':''}>Brand ambassadors</a>
<a href="activations.html?mode=activation" ${ongoing?'':'aria-current="page"'}>Activations</a></nav>`
const samplePosts=ongoing?[
 ['trend','Trending content','Frame_tailor_/status/2109594331241935168'],
 ['stunt','Social skits','met_lparmy/status/2115419236097212710'],
 ['remake','Trend remakes','Frame_tailor_/status/2116145563821371544'],
 ['event-interview','Event interviews','validotxyz/status/2119832606489432087'],
 ['party','On-site reels','Frame_tailor_/status/2093640222366179780'],
 ['announcement','Announcements','MeteoraEco/status/2100530275600273415']
]:[
 ['flip','Event recap','islanddao/status/2118695212327583824'],
 ['flip-bts','Behind the scenes','Frame_tailor_/status/2118725539158512046'],
 ['event-interview','Event interview','validotxyz/status/2119832606489432087'],
 ['field-fun','Community short','validotxyz/status/2119900714478833714']
]
const featureFilms=ongoing?[
 ['seoul','Seoul recap','00:25','Frame_tailor_/status/2113016081149534389'],
 ['seoul-interview','Street interviews','00:19','validotxyz/status/2116301719361691941']
]:[['activation','Bottle-flip challenge','01:04','islanddao/status/2118695212327583824']]
function activationWork(card){
 return `<section id="work" class="case">
 <div class="proof">
 <div class="featured"><div class="label">${ongoing?featureFilms.map(([,title],i)=>`<button data-feature="${i}" aria-pressed="${!i}">${title}</button>`).join(''):featureFilms[0][1]}</div>
 ${featureFilms.map((film,i)=>`<div class="featured-film" ${i?'hidden':''}>${card(film)}
 <div class="feature-actions"><a href="https://x.com/${film[3]}" target="_blank" rel="noopener">Watch on X</a><button data-id="${film[0]}">Play here</button></div></div>`).join('')}</div>
 <svg class="arrow" viewBox="0 0 122 68" fill="none" aria-hidden="true"><path d="M5 53Q46 0 112 32 M88 8Q97 19 115 33L84 47" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>
 <div><div class="label">${ongoing?'More work':'Event posts'}</div>
 <div class="postgrid">${samplePosts.map(([name,label,path],i)=>`<a href="https://x.com/${path}" target="_blank" rel="noopener" aria-label="${label} by @${path.split('/')[0]} on X" style="--i:${i}"><video loop muted playsinline preload="none" src="media/${name}.mp4" poster="media/still-${name}.webp"></video><span>${label}</span></a>`).join('')}</div></div>
 </div>
 </section>`
}
