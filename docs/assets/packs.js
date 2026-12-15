/* FR Badges: the ready-made packs in the repo, one per look. Shared by Packs, Library and Community. */
(()=>{
const RAW='https://raw.githubusercontent.com/farizmohd70/FR-Badges/main/';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const list=(window.STYLES_DATA||[]).map(s=>{const anim=/^animated/i.test(s.note);
 return {id:s.id,name:s.name,note:s.note,bg:s.bg,anim,file:s.folder==='Badges'?'badges.json':s.folder.toLowerCase()+'.json',img:RAW+s.folder+'/subpack.'+(anim?'webp':'png')}});
list.forEach(p=>p.url=RAW+p.file);
const find=(q)=>{q=(q||'').trim().toLowerCase();return list.filter(p=>!q||p.name.toLowerCase().includes(q)||p.note.toLowerCase().includes(q))};
const DEMO=['res-4k','lang-en','stream-netflix','source-remux','lang-hi','stream-prime-video','dr-dolby-vision','lang-es','stream-apple-tv','acodec-atmos','stream-disney-plus','lang-fr','stream-max','codec-hevc','stream-hulu','source-webdl','stream-paramount'];
const strip=p=>{const P=window.P;if(!P||!P.byId)return '';return DEMO.filter(i=>P.byId[i]).map(i=>`<img loading="lazy" src="${P.src(i,p.id)}" alt="" draggable="false">`).join('')};
const row=(p,off)=>`<div class="opk" data-pk="${p.id}"><div class="opk-s${p.id==='text-black'?' bk':''}"><div class="opk-b">${strip(p)}</div></div>
 <div class="opk-t"><div class="n">${esc(p.name)}${p.anim?'<span class="tg">Animated</span>':''}${off?'<span class="tg">Official</span>':''}</div><div class="hint" style="margin:0">${esc(p.note)}</div></div>
 <div class="bar"><a class="b2 sm pri" href="make?load=${encodeURIComponent(p.url)}" style="text-decoration:none">${ic('packopen')}Load in Builder</a><button type="button" class="b2 sm" data-pa="copy" title="Copy URL" aria-label="Copy URL for ${esc(p.name)}">${ic('copy')}<span class="lb">Copy URL</span></button><a class="b2 sm" href="${p.url}" target="_blank" rel="noopener" style="text-decoration:none" title="Open the JSON file" aria-label="Open the JSON file for ${esc(p.name)}">${ic('external')}<span class="lb">JSON</span></a></div></div>`;
function html(l,off){return l.length?l.map(p=>row(p,off)).join(''):'<div class="empty">Nothing found. Try a different word.</div>'}
function bind(root,toast){root.addEventListener('click',e=>{const t=e.target.closest('[data-pa=copy]');if(!t)return;const p=list.find(x=>x.id===t.closest('[data-pk]').dataset.pk);if(!p)return;
 (navigator.clipboard?navigator.clipboard.writeText(p.url):Promise.reject()).then(()=>toast('URL copied. Paste it into Nuvio.')).catch(()=>toast('Could not copy'))})}
window.FRPACKS={list,find,html,bind};
})();
