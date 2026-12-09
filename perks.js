/* メンバーシープ（ひつじ会）の「今月の特典」ポップ。毎月ここの MONTH・LEAD・PERKS を書き換える */
(()=>{
const MONTH="12月";
const JOIN="https://reality.app/r/membership/4e8fd772";
const LEAD="12月の加入特典は以下の4つです 🎁";
const PERKS=[
  ["ケーキたべたべ委員会 参加権 🎂","12月24日(木)夜\nメンバー限定配信を予定しています！"],
  ["クリスマスボイスプレゼント 🎄","クリスマス当日、限定ボイスをお届けします♡"],
  ["年賀状をポストにお届け 📮","2027年の年賀状をお送りします！"],
  ["新年グッズ抽選会　当選：1名様 🎊","お好きな復刻グッズを1つプレゼント🎁"]
];
const btns=[...document.querySelectorAll("#perkBtn,.perkOpen")];
if(!btns.length)return;
let btn=btns[0];
const st=document.createElement("style");
st.textContent=`
.pkdim{position:fixed;inset:0;z-index:40;background:#3a2c1688;display:flex;padding:30px 20px;overflow:auto}
.pkcard{position:relative;width:100%;max-width:360px;margin:auto;background:#fffaf0;border-radius:10px;padding:30px 20px 20px;box-shadow:0 12px 30px #0004;animation:pkin .35s cubic-bezier(.2,.9,.3,1.3)}
.pkcard::before{content:"";position:absolute;left:50%;top:-12px;width:96px;height:24px;margin-left:-48px;background:repeating-linear-gradient(135deg,#e8b4a8cc 0 8px,#f6d9d0cc 8px 16px);transform:rotate(-3deg)}
.pkx{position:absolute;right:6px;top:6px;width:42px;height:42px;background:none;border:0;font-family:inherit;font-size:30px;line-height:1;color:var(--ink);cursor:pointer}
.pkhead{display:flex;align-items:center;gap:12px;padding-right:30px}
.pkm{flex:none;width:56px;height:56px;border-radius:50%;background:var(--accent);border:2px solid var(--ink);display:flex;align-items:center;justify-content:center;font-size:20px;color:var(--ink)}
.pkcard h2{margin:0;font-size:21px;line-height:1.3;color:var(--ink);-webkit-text-stroke:.4px currentColor}
.pklead{margin:12px 0 4px;font-size:15px;color:var(--soft)}
.pkcard ol{list-style:none;margin:0;padding:0;counter-reset:n}
.pkcard li{counter-increment:n;display:block;padding:12px 0 10px 38px;position:relative;border-bottom:1px dashed #c9a35c}
.pkcard li:last-child{border-bottom:0}
.pkcard li::before{content:counter(n);position:absolute;left:0;top:12px;width:28px;height:28px;border-radius:50%;background:#9a574d;color:#fffaf0;font-size:15px;line-height:28px;text-align:center}
.pkcard li b{display:block;font-weight:400;font-size:17px;color:var(--ink);-webkit-text-stroke:.4px currentColor}
.pkcard li span{display:block;font-size:14px;color:var(--soft);white-space:pre-line;margin-top:2px}
.pkjoin{box-sizing:border-box;display:block;width:100%;text-align:center;margin:18px 0 4px;padding:15px 20px;border-radius:12px;color:#fffaf0;text-decoration:none;font-size:21px;-webkit-text-stroke:.5px currentColor;background:#c04f44;box-shadow:0 4px 0 #8a342b,0 6px 8px #6b542040}
.pkjoin:active{transform:translateY(3px);box-shadow:0 1px 0 #8a342b}
.pkprice{margin-top:8px;text-align:center;font-size:14px;color:var(--soft)}
@keyframes pkin{from{opacity:0;transform:translateY(20px) scale(.94)}}
@media (prefers-reduced-motion:reduce){.pkcard{animation:none}}`;
document.head.append(st);
let d=null;
const hide=()=>{if(d){d.remove();d=null}btn.focus({preventScroll:true})};
btns.forEach(b=>b.addEventListener("click",()=>{
  btn=b;
  if(d)return;
  d=document.createElement("div");d.className="pkdim";
  const c=document.createElement("div");c.className="pkcard";c.setAttribute("role","dialog");c.setAttribute("aria-modal","true");c.setAttribute("aria-labelledby","pkt");
  const x=document.createElement("button");x.type="button";x.className="pkx";x.setAttribute("aria-label","とじる");x.textContent="×";
  const head=document.createElement("div");head.className="pkhead";
  const m=document.createElement("div");m.className="pkm";m.textContent=MONTH;
  const h=document.createElement("h2");h.id="pkt";h.textContent="ひつじ会 加入特典";
  head.append(m,h);
  const lead=document.createElement("p");lead.className="pklead";lead.textContent=LEAD;
  const ol=document.createElement("ol");
  PERKS.forEach(([t,s])=>{const li=document.createElement("li"),b=document.createElement("b"),sp=document.createElement("span");b.textContent=t;sp.textContent=s;li.append(b,sp);ol.append(li)});
  const pr=document.createElement("p");pr.className="pkprice";pr.textContent="メンバーシープ（ひつじ会）は月額1,500円です";
  const jn=document.createElement("a");jn.className="pkjoin";jn.href=JOIN;jn.target="_blank";jn.rel="noopener";jn.textContent="ひつじ会に入る ↗";
  c.append(x,head,lead,ol,pr,jn);d.append(c);document.body.append(d);
  x.onclick=hide;d.onclick=e=>{if(e.target===d)hide()};x.focus({preventScroll:true});
}));
addEventListener("keydown",e=>{if(e.key==="Escape"&&d)hide()});
})();
