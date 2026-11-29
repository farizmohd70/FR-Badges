(()=>{
const $=s=>document.querySelector(s),F=window.FRPACKS;
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2400)};
function draw(){const l=F.find($('#q').value);$('#plist').innerHTML=F.html(l);$('#cnt').textContent=l.length+' pack'+(l.length===1?'':'s')}
F.bind($('#plist'),toast);
const q0=FRNAV.get().q;if(q0)$('#q').value=q0;
$('#q').addEventListener('input',()=>{FRNAV.rep({q:$('#q').value});draw()});
draw();
})();
