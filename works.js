/* 「歌ってみた」のサムネイル：押すと大きな窓で再生する。動画を足すときは VIDEOS に1行足すだけ */
(()=>{
const VIDEOS=[
{id:"sKff0T_s89k",title:"ファンサ"},
{id:"MRTT-p5hNsU",title:"ずっとずっとずっと"},
{id:"0ETCpEkL1YM",title:"アタシポンコツアンドロイド"},
{id:"wFUHmzh6qM4",title:"ハートブーケ"}
];
const mv=document.getElementById("wkMv");if(!mv||!VIDEOS.length)return;
const $=id=>document.getElementById(id);
const st=document.createElement("style");
st.textContent=`
[hidden]{display:none!important}
.works .thumb{position:absolute;inset:0;display:block;width:100%;height:100%;padding:0;border:0;background:#3a2c16;cursor:pointer;-webkit-tap-highlight-color:transparent}
.works .thumb img{width:100%;height:100%;object-fit:cover;display:block}
.works .thumb i{position:absolute;left:50%;top:50%;width:46px;height:32px;margin:-16px 0 0 -23px;background:#e0312a;border-radius:9px;box-shadow:0 2px 6px #0006}
.works .thumb i::after{content:"";position:absolute;left:18px;top:8px;border-left:14px solid #fff;border-top:8px solid transparent;border-bottom:8px solid transparent}
.works .thumb:active i{transform:scale(.94)}
.wk .dim{position:fixed;inset:0;z-index:12;background:#3a2c16bb;display:flex;padding:16px;overflow:auto}
.wk .card{position:relative;width:100%;max-width:560px;background:#fffaf0;border-radius:16px;padding:58px 14px 18px;box-shadow:0 12px 30px #0004;margin:auto;text-align:center;color:var(--ink)}
.wk .card::before{content:"";position:absolute;left:0;right:0;top:0;height:10px;border-radius:16px 16px 0 0;background:repeating-linear-gradient(135deg,#d99a8c 0 12px,#fffaf0 12px 20px,#c9a35c 20px 32px,#fffaf0 32px 40px)}
.wk .x{position:absolute;right:4px;top:12px;width:48px;height:44px;background:none;border:0;font:inherit;font-size:28px;color:inherit;cursor:pointer}
.wk .pl{position:relative;width:100%;aspect-ratio:16/9;background:#3a2c16;border-radius:6px;overflow:hidden}
.wk .pl iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.wk .pc{margin:12px 0 0;font-size:18px;-webkit-text-stroke:.4px currentColor}.wk .ps{margin:0;font-size:13px;color:var(--soft)}
.wk .go{font:inherit;font-size:17px;min-height:48px;padding:10px 28px;margin-top:14px;border:0;border-radius:2px;color:#6b3f37;cursor:pointer;transform:rotate(-2deg);background:#f0c9bd;-webkit-text-stroke:.3px currentColor}
.wk .go:active{transform:rotate(-2deg) translateY(2px)}
.wk :focus-visible,.works :focus-visible{outline:3px solid var(--ink);outline-offset:2px}
`;
document.head.append(st);
const wrap=document.createElement("div");wrap.className="wk";
wrap.innerHTML='<div class="dim" id="wkDim" hidden><div class="card" role="dialog" aria-modal="true" aria-label="歌ってみた"><button type="button" class="x" data-x aria-label="とじる">×</button><div class="pl" id="wkPl"></div><p class="pc" id="wkPc"></p><p class="ps">cover</p><button type="button" class="go" id="wkNext">ほかの動画</button></div></div>';
document.body.append(wrap);
let cur=-1,opener=null;
function pick(){let i=Math.floor(Math.random()*VIDEOS.length);if(VIDEOS.length>1)while(i===cur)i=Math.floor(Math.random()*VIDEOS.length);cur=i;return VIDEOS[i]}
function setThumb(v){
  mv.textContent="";
  const b=document.createElement("button");b.type="button";b.className="thumb";b.setAttribute("aria-label",v.title+"（歌ってみた）を再生する");
  const im=document.createElement("img");im.alt="";im.loading="lazy";im.referrerPolicy="no-referrer";
  im.src="https://i.ytimg.com/vi/"+encodeURIComponent(v.id)+"/mqdefault.jpg";
  const pl=document.createElement("i");pl.setAttribute("aria-hidden","true");
  b.append(im,pl);b.onclick=()=>openPlayer(v);mv.append(b);
  $("wkCap").textContent=v.title;$("wkSub").textContent="cover";
}
function play(v){
  const pl=$("wkPl");pl.textContent="";
  const f=document.createElement("iframe");
  f.src="https://www.youtube-nocookie.com/embed/"+encodeURIComponent(v.id)+"?autoplay=1&rel=0&playsinline=1";
  f.title=v.title+"（歌ってみた）";
  f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";
  pl.append(f);$("wkPc").textContent=v.title;
}
function openPlayer(v){opener=document.activeElement;$("wkDim").hidden=false;play(v);$("wkNext").focus({preventScroll:true})}
function closePlayer(){$("wkDim").hidden=true;$("wkPl").textContent="";if(opener&&opener.focus)opener.focus({preventScroll:true})}
$("wkNext").onclick=()=>{const v=pick();play(v);setThumb(v)};
$("wkDim").onclick=e=>{if(e.target===$("wkDim")||e.target.hasAttribute("data-x"))closePlayer()};
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("wkDim").hidden)closePlayer()});
setThumb(pick());
})();
