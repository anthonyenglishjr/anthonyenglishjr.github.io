
(()=>{
const tabs=[...document.querySelectorAll('#library [role=tab]')],lib=document.getElementById('library');
if(!lib||!tabs.length||document.body.classList.contains('elementor-editor-active'))return;
function select(tab){
 for(const t of tabs){
 const panel=document.getElementById(t.hash.slice(1));
 t.setAttribute('aria-selected',t===tab);
 t.tabIndex=t===tab?0:-1;
 panel.hidden=t!==tab;
 panel.setAttribute('role','tabpanel');
 panel.setAttribute('aria-labelledby',t.id);
 panel.tabIndex=0;
 }
}
function route(){
 const t=tabs.find(t=>t.hash===location.hash);
 if(t){select(t);lib.scrollIntoView();}
}
select(tabs[0]);route();
addEventListener('hashchange',route);
addEventListener('load',route);
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return;
 const t=tabs.find(t=>t.hash===a.hash);
 if(!t)return;
 e.preventDefault();
 if(location.hash!==a.hash)history.pushState(null,'',a.hash);
 select(t);t.focus({preventScroll:true});lib.scrollIntoView();
}));
tabs.forEach((t,i)=>t.onkeydown=e=>{
 const next={ArrowRight:(i+1)%3,ArrowLeft:(i+2)%3,Home:0,End:2,' ':i}[e.key];
 if(Number.isInteger(next)){e.preventDefault();tabs[next].click()}
});
})();
