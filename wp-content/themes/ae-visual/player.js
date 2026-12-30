(()=>{
const d=document.querySelector('dialog'), frame=d?.querySelector('iframe'), cards=document.querySelectorAll('.card');
document.querySelectorAll('#library section, #library .ae-panel').forEach(section=>{
 const grid=section.querySelector('.grid');
 if(!grid)return; const entries=[...grid.querySelectorAll('.card')];
 const input=section.querySelector('input[type=search]')||document.createElement('input');
 input.type='search';
 const name=section.querySelector('h2')?.textContent||section.id;
 input.setAttribute('aria-label','Search '+name);
 input.classList.add('ae-search');
 input.placeholder=matchMedia('(max-width:767px)').matches?({'videos':'Search sermons','articles':'Search articles','community':'Search community'}[section.id]||'Search'):section.id==='videos'?'Search title, scripture, church or year':section.id==='articles'?'Search title, publisher or year':'Search title, organization or year';
 section.querySelector('#empty')?.remove();
 const status=document.createElement('output');
 status.className='matches';
 grid.before(input,status);
 const normalize=s=>s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 function filter(){
 const words=normalize(input.value).split(' ');
 let n=0;
 entries.forEach(card=>{
 const text=normalize([...card.children].map(el=>el.textContent).join(' '));
 card.hidden=!words.every(word=>text.includes(word));
 if(!card.hidden)n++;
 });
 status.textContent=n?n+' of '+entries.length:'No matches. Try another search or clear the field.';
 }
 input.addEventListener('input',filter);
 filter();
});
if(!d?.showModal)return;
cards.forEach(c=>{if(!c.dataset.video)return;c.onclick=event=>{
if(event.ctrlKey||event.metaKey)return;
event.preventDefault();
d.querySelector('a').href=c.href;
d.showModal();
frame.src='https://www.youtube-nocookie.com/embed/'+c.dataset.video+'?autoplay=1&start='+c.dataset.start;
}});
d.querySelector('button').onclick=()=>d.close();
d.onclose=()=>frame.removeAttribute('src');
})();
