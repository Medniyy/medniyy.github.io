;(()=>{
 const home=document.body.classList.contains('home')
 const host=home?document.body:document.querySelector('.hero')
 if(!host)return
 const trigger=document.createElement('button')
 trigger.type='button'
 trigger.className='message-us ask'
 trigger.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H9l-6 4V7a3 3 0 0 1 2-3Z"/><path d="M7 9h10M7 13h7"/></svg>Message us'
 host.append(trigger)
 const dialog=document.createElement('dialog')
 dialog.id='quick'
 dialog.setAttribute('aria-labelledby','quick-title')
 dialog.innerHTML=`<button class="quick-close" type="button" aria-label="Close">×</button>
 <form>
  <h2 id="quick-title">Message us</h2>
  <div class="fields">
   <label>Your message<textarea autofocus name="note" required rows="3" maxlength="700" placeholder="Ask a question or paste a link"></textarea></label>
   <label>Your email or Telegram username<input name="contact" required autocapitalize="none" spellcheck="false" maxlength="254" placeholder="you@company.com or username"></label>
   <p>We’ll reply by email or Telegram. Please don’t send passwords or payment details.</p>
   <button class="btn primary" type="submit">Send message</button>
  </div>
  <p role="status"></p>
 </form>`
 document.body.append(dialog)
 const form=dialog.querySelector('form'),status=form.querySelector('[role=status]')
 const submit=form.querySelector('[type=submit]'),close=dialog.querySelector('.quick-close')
 const {note,contact}=form.elements
 const fields=form.querySelector('.fields'),title=form.querySelector('h2')
 let sending=false
 for(const button of document.querySelectorAll('.message-us')){
  button.setAttribute('aria-haspopup','dialog')
  button.addEventListener('click',()=>{
   if(fields.hidden){
    fields.hidden=false
    title.textContent='Message us'
    status.textContent=''
   }
   dialog.showModal()
  })
 }
 close.onclick=()=>dialog.close()
 dialog.oncancel=e=>{if(sending)e.preventDefault()}
 dialog.addEventListener('click',e=>{
  if(e.target===dialog){
   e.stopPropagation()
   if(!sending)dialog.close()
  }
 })
 form.oninput=e=>e.target.setCustomValidity('')
 form.onsubmit=async e=>{
  e.preventDefault()
  if(sending)return
  const value=contact.value.trim(),message=note.value.trim()
  const reply=/^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(value)?'@'+value:value
  if(!message)note.setCustomValidity('Please write a message.')
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reply)&&!/^@[A-Za-z][A-Za-z0-9_]{3,31}$/.test(reply)){
   contact.setCustomValidity('Enter an email address or a Telegram username with or without @.')
  }
  if(!form.reportValidity())return
  const service=home?'home':document.body.classList.contains('activations')?(document.querySelector('.programs a[aria-current]')?.textContent.toLowerCase().includes('ambassador')?'ambassadors':'activations'):document.body.classList.contains('interviews')?'interviews':document.body.classList.contains('launch')?'launch':'clips'
  sending=close.disabled=submit.disabled=true
  fields.inert=true
  status.textContent='Sending…'
  try{
   const result=await fetch(document.body.dataset.inbox||'/api/request',{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({kind:'message',service,contact:reply,note:message}),signal:AbortSignal.timeout(12000)
   })
   if(result.status!==201)throw Error()
   form.reset()
   fields.hidden=true
   title.textContent='Message sent.'
   status.textContent='We’ll reply to '+reply+'.'
  }catch{
   status.textContent='Your message couldn’t be sent. Please try again.'
  }finally{
   fields.inert=false
   sending=close.disabled=submit.disabled=false
   if(fields.hidden)close.focus()
  }
 }
})()

