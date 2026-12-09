/* アイコンをタップするとプロフィールが開く。項目はここに足していく */
(()=>{
const PROFILE = [
  ["名前","ひつじのわるつ"],
  ["所属","Atoms 6期生"],
  ["デビュー","2025年3月4日"],
  ["歌枠","毎週水曜日"],
  ["FM / FN","🐏💭 ／ ひつじかいさん"],
  ["タグ",{tag:"#ひつじの日記"}],
  ["二次創作",{tag:"#ひつ次創作"}],
  ["夢",["オリジナル楽曲を作る","M3でCDアルバムを出す","作品・世界観を作り続ける","せかいでいちばん かしこいひつじになる"]]
];
const photo=document.querySelector(".photo");
if(!photo)return;
const font=document.createElement("link");font.rel="stylesheet";
font.href="https://fonts.googleapis.com/css2?family=Caveat&display=swap";
const style=document.createElement("style");
style.textContent=`
.pfwrap{position:relative;zoom:1.12;width:150px;margin:0 auto 12px;animation:pfhop 5s infinite}
@keyframes pfhop{0%,18%,100%{transform:none}4%{transform:translateY(-14px)}8%{transform:none}11%{transform:translateY(-6px)}14%{transform:none}}
@media (prefers-reduced-motion:reduce){.pfwrap{animation:none}}
.pfwrap button{display:block;background:none;border:0;padding:0;cursor:pointer;font:inherit;color:inherit}
.pfwrap .photo{margin:0}
.pfwrap>button.pfopen{position:relative;z-index:1;top:26px}
.pfwrap .pftap{position:absolute;z-index:2;left:-14px;top:128px;width:92px;height:58px;padding:0;background:none;border:0;cursor:pointer;color:#4f7f94;filter:drop-shadow(0 3px 3px #4f7f9438);animation:pftapb 4s ease-in-out infinite}
.pfwrap .pftap svg{position:absolute;inset:0;width:100%;height:100%}
.pfwrap .pftap span{position:relative;display:block;margin-top:-3px;font-family:'Caveat',cursive;font-size:34px;line-height:1}
@keyframes pftapb{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-5px) rotate(-4deg)}}
@media (prefers-reduced-motion:reduce){.pfwrap .pftap{animation:none}}
.pfwrap .cheki{position:absolute;z-index:0;left:-50px;top:2px;width:190px;padding:8px 8px 28px;background:#fff;box-shadow:0 4px 12px #6b542040;transform:rotate(7deg);transform-origin:50% 40%;transition:transform .2s}
.pfwrap .cheki img{display:block;width:100%;height:auto}
.pfwrap .cheki:active{transform:rotate(7deg) translateY(2px)}
.pfwrap .cheki.c2{left:50px;top:24px;width:176px;padding:7px 7px 24px;transform:rotate(-7deg);z-index:0}
.pfwrap .cheki.c2:active{transform:rotate(-7deg) translateY(2px)}
.pfwrap{margin-top:40px;margin-bottom:56px}
.pfwrap .pfhint{position:absolute;z-index:3;left:100px;top:-44px;font-family:'Caveat',cursive;font-size:42px;line-height:1;color:#9a574d;transform:rotate(6deg);text-align:left;overflow:visible;padding:2px 22px 2px 6px;background:none;border:0}
.pfhint svg{display:block;margin:2px 0 0 0}
.pfdim{position:fixed;inset:0;z-index:40;background:#3a2c1688;display:flex;padding:30px 26px;overflow:auto;text-align:center}
.pfdim[hidden]{display:none}
.pfcard{position:relative;width:100%;max-width:340px;margin:auto;background:#fffaf0;border-radius:10px;padding:24px 20px 14px;box-shadow:0 12px 30px #0004;transform:rotate(-1deg);animation:pfin .35s cubic-bezier(.2,.9,.3,1.3)}
.pfcard::before{content:"";position:absolute;left:50%;top:-12px;width:96px;height:24px;margin-left:-48px;background:#e6cb7ecc;transform:rotate(-3deg)}
.pfcard img{width:84px;height:84px;border-radius:50%;border:3px solid var(--accent);object-fit:cover}
.pfcard h2{margin:0;font-family:'Caveat',cursive;font-weight:400;font-size:30px;color:#9a574d}
.pfcard dl{display:grid;grid-template-columns:auto 1fr;text-align:left;font-size:15px;margin-top:2px}
.pfcard dt,.pfcard dd{margin:0;padding:5px 4px;border-bottom:1px solid #e6d6a8}
.pftag{color:#9a574d;text-decoration:underline;text-underline-offset:3px}
.pfdream div{padding:1px 0}
.pfdream div::before{content:"";display:inline-block;width:7px;height:7px;margin-right:8px;border-radius:50%;background:#d99a8c;vertical-align:2px}
.pfcard dt.pfdt{grid-column:1/-1;border-bottom:0;padding-bottom:0}
.pfcard dd.pfdream{grid-column:1/-1}
.pfsheet{display:block;width:100%;margin-top:12px;padding:8px;background:#fff;border:0;border-radius:3px;box-shadow:0 3px 6px #6b542040;cursor:pointer;font:inherit;color:var(--ink)}
.pfsheet img{display:block;width:100%;height:auto;border-radius:0;border:0}
.pfsheet span{display:block;margin-top:6px;font-size:14px;-webkit-text-stroke:.4px currentColor}
.pfview{position:fixed;inset:0;z-index:50;background:#2a2012ee;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:14px;overflow:auto}
.pfview[hidden]{display:none}
.pfview img{max-width:100%;max-height:72vh;height:auto;background:#fff;border-radius:4px}
.pfview .pfsv{display:inline-block;padding:9px 22px;border-radius:99px;background:var(--accent);color:var(--ink);font-size:16px;-webkit-text-stroke:.4px currentColor}
.pfview .pfsave{display:inline-block;padding:9px 24px;border-radius:99px;background:var(--accent);color:var(--ink);text-decoration:none;font-size:17px;-webkit-text-stroke:.4px currentColor}

.pfview .pfvx{position:absolute;right:8px;top:8px;width:44px;height:44px;background:none;border:0;font-size:32px;color:#f6eed5;cursor:pointer}
.pfnote{display:block;font-size:11px;color:var(--soft)}
.pfcard dt{color:var(--soft);padding-right:16px}
.pfcard .pfx{position:absolute;right:6px;top:6px;width:42px;height:42px;background:none;border:0;font-family:inherit;font-size:30px;line-height:1;color:var(--ink);cursor:pointer}
@keyframes pfin{from{opacity:0;transform:translateY(20px) scale(.92)}}
@media (prefers-reduced-motion:reduce){.pfcard{animation:none}}`;
document.head.append(font,style);

const wrap=document.createElement("div");wrap.className="pfwrap";photo.before(wrap);
const open=document.createElement("button");open.type="button";open.setAttribute("aria-label","プロフィールを開く");
open.append(photo);open.className="pfopen";
const cheki2=document.createElement("button");cheki2.type="button";cheki2.className="cheki c2";cheki2.setAttribute("aria-label","プロフィールを開く");cheki2.innerHTML='<img src="zutto.jpg" alt="" width="170" height="96">';
const cheki=document.createElement("button");cheki.type="button";cheki.className="cheki";cheki.setAttribute("aria-label","三面図を見る");cheki.innerHTML='<img src="sanmenzu.jpg" alt="" width="164" height="109">';
const hint=document.createElement("button");hint.type="button";hint.className="pfhint";hint.tabIndex=-1;hint.setAttribute("aria-hidden","true");
hint.innerHTML='Profile<svg width="54" height="46" viewBox="0 0 54 46" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#pfwob)"><defs><filter id="pfwob" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2"/></filter></defs><path d="M44 2C47 14 40 20 33 17C26 14 29 6 36 9C44 13 38 30 26 34C20 36 14 36 8 32"/><path d="M45 3C48 13 41 21 34 18" stroke-width="1.2" opacity=".7"/><path d="M17 24L7 32l12 8"/><path d="M15 26L8 31" stroke-width="1.2" opacity=".7"/></svg>';
const tap=document.createElement("button");tap.type="button";tap.className="pftap";tap.tabIndex=-1;tap.setAttribute("aria-hidden","true");
tap.innerHTML='<svg viewBox="0 0 92 58" aria-hidden="true"><g fill="#dcecf3" stroke="#b9d6e3" stroke-width="1.5"><rect x="8" y="30" width="76" height="22" rx="11"/><circle cx="27" cy="30" r="15"/><circle cx="48" cy="23" r="20"/><circle cx="69" cy="32" r="13"/></g><g fill="#dcecf3"><rect x="10" y="32" width="72" height="18" rx="9"/><circle cx="48" cy="25" r="18"/><circle cx="27" cy="31" r="13"/><circle cx="69" cy="33" r="11"/></g></svg><span>Tap</span>';
wrap.append(cheki,cheki2,open,hint,tap);

const dim=document.createElement("div");dim.className="pfdim";dim.hidden=true;
dim.innerHTML='<div class="pfcard" role="dialog" aria-modal="true" aria-labelledby="pfh"><button type="button" class="pfx" aria-label="とじる">×</button><img alt=""><h2 id="pfh" lang="en">Profile</h2><dl></dl></div>';
dim.querySelector("img").src=photo.getAttribute("src");
const dl=dim.querySelector("dl");
PROFILE.forEach(([k,v])=>{const t=document.createElement("dt"),d=document.createElement("dd");t.textContent=k;
  if(v&&v.tag){const a=document.createElement("a");a.textContent=v.tag+" ↗";a.title="Xで投稿";a.className="pftag";a.target="_blank";a.rel="noopener";
    a.href="https://twitter.com/intent/tweet?text="+encodeURIComponent(v.tag);d.append(a)}
  else if(Array.isArray(v)){d.className="pfdream";t.className="pfdt";v.forEach(x=>{const p=document.createElement("div");p.textContent=x;d.append(p)})}
  else d.textContent=v;
  dl.append(t,d)});
const sh=document.createElement("button");sh.type="button";sh.className="pfsheet";
sh.innerHTML='<img src="sanmenzu.jpg" alt="ひつじのわるつの三面図" loading="lazy"><span>3面図を見る</span>';
dim.querySelector(".pfcard").append(sh);
const vw=document.createElement("div");vw.className="pfview";vw.hidden=true;
vw.innerHTML='<button type="button" class="pfvx" aria-label="とじる">×</button><img src="sanmenzu.jpg" alt="ひつじのわるつの三面図"><p class="pfsv">画像を長押しすると保存できます</p>';
document.body.append(vw);
sh.onclick=()=>{vw.hidden=false;vw.querySelector(".pfvx").focus({preventScroll:true})};
const vhide=()=>{vw.hidden=true;sh.focus({preventScroll:true})};
vw.querySelector(".pfvx").onclick=vhide;vw.onclick=e=>{if(e.target===vw)vhide()};
document.body.append(dim);
const close=dim.querySelector(".pfx");
const hide=()=>{dim.hidden=true;open.focus({preventScroll:true})};
open.onclick=hint.onclick=cheki.onclick=cheki2.onclick=tap.onclick=()=>{dim.hidden=false;close.focus({preventScroll:true})};
close.onclick=hide;
dim.onclick=e=>{if(e.target===dim)hide()};
addEventListener("keydown",e=>{if(e.key!=="Escape")return;if(!vw.hidden)vhide();else if(!dim.hidden)hide()});
})();
