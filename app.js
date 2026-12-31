const API='https://git-portfoliocard-api.vercel.app'; // apna API URL yahan dalein
const $=id=>document.getElementById(id);
const md=u=>{if($('md'))$('md').textContent=`![My stats](${API}/api/card?username=${u})`};
if($('md'))md('yashwantsingh4115');
if($('in'))$('in').textContent=`npm install ${location.origin}/portfolio-card.tgz`;
const url=u=>{const c=$('c')?$('c').value.replace('#',''):'',t=$('t')?$('t').value:'light';return `${API}/api/card?username=${encodeURIComponent(u)}&theme=${t}`+(c?`&color=${c}`:'')};
if($('f'))$('f').onsubmit=e=>{e.preventDefault();const u=$('u').value.trim(),src=url(u);md(src.split('username=')[1]);$('card').src=src;$('card').alt='Stats card of '+u};
if($('dl'))$('dl').onclick=()=>fetch($('card').src).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='git-portfoliocard.svg';a.click();URL.revokeObjectURL(a.href)}).catch(()=>alert('Card could not download. Check the username and API URL.'));
if($('vs'))$('vs').onsubmit=e=>{e.preventDefault();for(const n of ['1','2']){const u=$('u'+n).value.trim(),i=$('c'+n);i.src=url(u);i.alt='Stats card of '+u;i.hidden=false}};
document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>navigator.clipboard.writeText($(b.dataset.c).textContent).then(()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1500)}));
const GH='yashwantsingh4115'; // apna GitHub username yahan dalein
document.querySelectorAll('[data-gh]').forEach(a=>a.href=`https://github.com/${GH}${a.dataset.gh}`);
if($('list'))fetch(`https://api.github.com/users/${GH}/repos?sort=updated&per_page=6`).then(r=>r.ok?r.json():Promise.reject()).then(rs=>{
const L=$('list');L.textContent=rs.length?'':'No public repos yet.';
rs.forEach(r=>{const a=document.createElement('a'),b=document.createElement('b');a.className='box';a.href=r.html_url;b.textContent=r.name;a.append(b,r.description||r.language||'Repository');L.append(a)})
}).catch(()=>$('list').textContent='Repos could not load. Check the username or try later.');
