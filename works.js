/* 「作品」の枠：歌ってみたをランダムに1本表示する。動画を足すときは VIDEOS に1行足すだけ */
(()=>{
const VIDEOS=[
{id:"sKff0T_s89k",title:"ファンサ",artist:"HoneyWorks"},
{id:"MRTT-p5hNsU",title:"ずっとずっとずっと",artist:"羊毛とおはな"},
{id:"0ETCpEkL1YM",title:"アタシポンコツアンドロイド",artist:"ササキトモコ",note:"オミセノトナリさんと"},
{id:"wFUHmzh6qM4",title:"ハートブーケ",artist:"HoneyWorks feat.REALITY",note:"自爆霊子さん・七転八倒あがくさんと"}
];
const box=document.getElementById("worksBox");if(!box||!VIDEOS.length)return;
const st=document.createElement("style");
st.textContent=`
[hidden]{display:none!important}
.wk .go{position:relative;font:inherit;font-size:14px;white-space:nowrap;padding:6px 10px;border:0;border-radius:2px;color:#6b3f37;cursor:pointer;transform:rotate(-2deg);background:#f0c9bd;margin-top:6px;-webkit-text-stroke:.3px currentColor}
.wk .go:active{transform:rotate(-2deg) translateY(2px)}
.wk .dim{position:fixed;inset:0;z-index:12;background:#3a2c1688;display:flex;padding:16px;overflow:auto}
.wk .card{position:relative;width:100%;max-width:480px;background:#fffaf0;border-radius:16px;padding:30px 14px 18px;box-shadow:0 12px 30px #0004;margin:auto;text-align:center;color:var(--ink)}
.wk .card::before{content:"";position:absolute;left:0;right:0;top:0;height:10px;border-radius:16px 16px 0 0;background:repeating-linear-gradient(135deg,#d99a8c 0 12px,#fffaf0 12px 20px,#c9a35c 20px 32px,#fffaf0 32px 40px)}
.wk .x{position:absolute;right:6px;top:12px;width:40px;height:40px;background:none;border:0;font:inherit;font-size:26px;color:inherit;cursor:pointer}
.wk h2{margin:0 0 8px;font-weight:400;font-size:20px;-webkit-text-stroke:.5px currentColor}
.wk .mv{position:relative;width:100%;aspect-ratio:16/9;background:#3a2c16;border-radius:6px;overflow:hidden}
.wk .mv iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.wk .cap{margin:10px 0 2px;font-size:17px;-webkit-text-stroke:.4px currentColor}
.wk .sub{margin:0;font-size:13px;color:var(--soft)}
.wk .row{display:flex;flex-direction:column;gap:10px;align-items:center;margin-top:14px}
.wk .row .go{font-size:16px;padding:7px 22px}
.wk .row a{font-size:14px;color:var(--ink)}
.wk :focus-visible{outline:3px solid var(--ink);outline-offset:2px}
`;
document.head.append(st);
const wrap=document.createElement("div");wrap.className="wk";
wrap.innerHTML='<div class="dim" id="wkDim" hidden><div class="card" role="dialog" aria-modal="true" aria-labelledby="wkh"><button type="button" class="x" data-x aria-label="とじる">×</button><h2 id="wkh">歌ってみた</h2><div class="mv" id="wkMv"></div><p class="cap" id="wkCap"></p><p class="sub" id="wkSub"></p><div class="row"><button type="button" class="go" id="wkNext">ほかの動画</button><a id="wkYt" target="_blank" rel="noopener">YouTubeで見る ↗</a></div></div></div>';
document.body.append(wrap);
const $=id=>document.getElementById(id);
let cur=-1,opener=null;
function show(){
  let i=Math.floor(Math.random()*VIDEOS.length);
  if(VIDEOS.length>1)while(i===cur)i=Math.floor(Math.random()*VIDEOS.length);
  cur=i;const v=VIDEOS[i];
  $("wkMv").textContent="";
  const f=document.createElement("iframe");
  f.src="https://www.youtube-nocookie.com/embed/"+encodeURIComponent(v.id)+"?autoplay=1&rel=0&playsinline=1";
  f.title=v.title+"（歌ってみた）";
  f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";
  $("wkMv").append(f);
  $("wkCap").textContent=v.title+"／"+v.artist;
  $("wkSub").textContent=v.note?"ひつじのわるつ cover（"+v.note+"）":"ひつじのわるつ cover";
  $("wkYt").href="https://www.youtube.com/watch?v="+encodeURIComponent(v.id);
  $("wkNext").hidden=VIDEOS.length<2;
}
function open_(){opener=document.activeElement;$("wkDim").hidden=false;show();$("wkNext").focus({preventScroll:true})}
function close_(){$("wkDim").hidden=true;$("wkMv").textContent="";cur=-1;if(opener&&opener.focus)opener.focus({preventScroll:true})}
document.querySelectorAll(".worksOpen").forEach(b=>b.onclick=open_);
$("wkNext").onclick=show;
$("wkDim").onclick=e=>{if(e.target===$("wkDim")||e.target.hasAttribute("data-x"))close_()};
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("wkDim").hidden)close_()});
})();
