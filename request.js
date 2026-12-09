/* リクエストのタブと小窓。SEND_URL が空の間は「準備中」で、何も送信しない */
(()=>{
const SEND_URL = "https://script.google.com/macros/s/AKfycbyRoFVaC3Y1fXARpx3u_FN1Kiamh0TLrZVyf7X9ev5qofqImjnVjtZ71LFD7aDmcWyM/exec";
const CSS = "\n[hidden]{display:none!important}\n.req{--card:#fffaf0}\n.req button,.req input{font:inherit;color:inherit}\n.req .btn{display:block;width:100%;border:1px solid var(--ink);border-radius:8px;padding:10px;background:var(--accent);font-size:18px;cursor:pointer;-webkit-text-stroke:.3px currentColor}\n.req .dim{position:fixed;inset:0;z-index:10;background:#3a2c1688;display:flex;padding:20px;overflow:auto;text-align:center}\n.req .card{position:relative;width:100%;max-width:340px;background:var(--card);border-radius:16px;padding:32px 22px 22px;box-shadow:0 12px 30px #0004;margin:auto}\n.req .card::before{content:\"\";position:absolute;left:0;right:0;top:0;height:10px;border-radius:16px 16px 0 0;background:repeating-linear-gradient(135deg,#d99a8c 0 12px,var(--card) 12px 20px,#c9a35c 20px 32px,var(--card) 32px 40px)}\n.req .x{position:absolute;right:8px;top:14px;width:40px;height:40px;background:none;border:0;font-size:26px;cursor:pointer}\n.req h2{margin:0;color:var(--ink);font-weight:400;font-size:23px;-webkit-text-stroke:.5px currentColor}\n.req .s{font-size:14px;color:var(--soft);margin:4px 0 12px}\n.req .soon{font-size:14px;background:#f3dcd4;border-radius:6px;padding:4px 8px}\n.req label{display:block;text-align:left;font-size:15px;margin-top:10px}\n.req .card input{display:block;width:100%;border:0;border-bottom:1px solid var(--ink);border-radius:6px 6px 0 0;background:var(--paper);padding:8px;font-size:18px}\n.req input::placeholder{color:#a8966f}\n.req .hp{position:absolute!important;left:-9999px}\n.req :focus-visible{outline:3px solid var(--ink);outline-offset:2px}\n#reqTab{position:fixed;right:0;top:50%;z-index:6;display:flex;flex-direction:column;align-items:center;gap:8px;width:48px;padding:12px 4px 14px;background:var(--accent);border:1px solid var(--ink);border-right:0;border-radius:16px 0 0 16px;box-shadow:-3px 4px 12px #6b542040;cursor:pointer;transform:translateY(-50%);animation:slideOut .7s cubic-bezier(.2,.9,.3,1.3) .6s backwards}\n#reqTab svg{width:32px;height:24px;flex:none}\n#reqTab span{writing-mode:vertical-rl;font-size:16px;letter-spacing:.12em;-webkit-text-stroke:.3px currentColor}\n@keyframes slideOut{from{transform:translate(100%,-50%)}}\n#sky{position:fixed;inset:0;z-index:11;pointer-events:none;overflow:hidden}\n#sky svg.trail{width:100%;height:100%}\n#plane{position:absolute;left:0;top:0;width:74px;height:56px;offset-anchor:center;offset-rotate:auto 35deg}\n.req .flower{width:46px;height:46px;margin:6px auto 12px;display:block}\n@media (prefers-reduced-motion:reduce){#reqTab{animation:none}}\n.req .rstamp{display:block;width:104px;height:104px;margin:2px auto 10px;transform:rotate(-9deg);mix-blend-mode:multiply;animation:stampIn .55s cubic-bezier(.2,.9,.3,1.25) .2s backwards}\n.req #doneBox .card{animation:cardPop .35s cubic-bezier(.2,.9,.3,1.2)}\n.req .ds{font-size:14px;color:var(--soft);margin:0 0 14px}\n@keyframes stampIn{from{transform:rotate(-24deg) scale(2.1);opacity:0}}\n@keyframes cardPop{from{transform:scale(.88);opacity:0}}\n@media (prefers-reduced-motion:reduce){.req .rstamp,.req #doneBox .card{animation:none}}\n";
const HTML = "<button type=\"button\" id=\"reqTab\" aria-label=\"曲をリクエスト\">\n<svg viewBox=\"0 0 40 30\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"36\" height=\"26\" rx=\"3\" fill=\"#fffaf0\" stroke=\"#55432a\" stroke-width=\"2\"/><path d=\"M3 4l17 13L37 4\" fill=\"none\" stroke=\"#55432a\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M3 27l12-12M37 27L25 15\" fill=\"none\" stroke=\"#55432a\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"20\" cy=\"17\" r=\"4.500\" fill=\"#d99a8c\"/></svg>\n<span>曲をリクエスト</span>\n</button>\n\n<div class=\"dim\" id=\"formBox\" hidden>\n<form class=\"card\" id=\"form\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"h\">\n<button type=\"button\" class=\"x\" data-close aria-label=\"とじる\">×</button>\n<h2 id=\"h\">リクエストのお手紙</h2>\n<p class=\"s\">聴きたい曲を教えてね</p>\n<p class=\"soon\" id=\"soon\">※受付は準備中です。まだ届きません。</p>\n<label for=\"title\">曲名</label>\n<input id=\"title\" name=\"title\" maxlength=\"60\" required placeholder=\"例：月のワルツ\" autocomplete=\"off\">\n<label for=\"artist\">アーティスト名</label>\n<input id=\"artist\" name=\"artist\" maxlength=\"60\" placeholder=\"例：諫山実生\" autocomplete=\"off\">\n<input class=\"hp\" name=\"website\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\">\n<button type=\"submit\" class=\"btn\" style=\"margin-top:20px\">送る</button>\n<p class=\"s\" style=\"margin:10px 0 0\">名前やメールアドレスは送られません</p>\n</form>\n</div>\n\n<div id=\"sky\" hidden>\n<svg class=\"trail\"><defs><mask id=\"m\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"4000\" height=\"4000\"><path id=\"draw\" fill=\"none\" stroke=\"#fff\" stroke-width=\"14\"/></mask></defs>\n<path id=\"dots\" mask=\"url(#m)\" fill=\"none\" stroke=\"#9a574d\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-dasharray=\"3 11\"/></svg>\n<svg id=\"plane\" viewBox=\"0 0 64 48\" aria-hidden=\"true\"><path d=\"M2 22L62 2 40 46 28 30z\" fill=\"#fffaf0\" stroke=\"#55432a\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M28 30L62 2 22 25l2 17z\" fill=\"#e6cb7e\" stroke=\"#55432a\" stroke-width=\"2\" stroke-linejoin=\"round\"/></svg>\n</div>\n\n<div class=\"dim\" id=\"doneBox\" hidden>\n<div class=\"card\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"d\">\n<svg class=\"flower\" id=\"flowerIc\" hidden viewBox=\"0 0 32 32\" aria-hidden=\"true\"><g fill=\"#d99a8c\"><circle cx=\"16\" cy=\"9\" r=\"6\"/><circle cx=\"22.7\" cy=\"13.8\" r=\"6\"/><circle cx=\"20.1\" cy=\"21.7\" r=\"6\"/><circle cx=\"11.9\" cy=\"21.7\" r=\"6\"/><circle cx=\"9.3\" cy=\"13.8\" r=\"6\"/></g><circle cx=\"16\" cy=\"16\" r=\"4.2\" fill=\"#f6d77a\"/></svg><svg class=\"rstamp\" id=\"stamp\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"#c0574b\"><circle cx=\"60\" cy=\"60\" r=\"55\" stroke-width=\"3\"/><circle cx=\"60\" cy=\"60\" r=\"47\" stroke-width=\"1.5\"/></g><text x=\"60\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" fill=\"#c0574b\" style=\"font-family:inherit\">うけつけ</text><path d=\"M24 64H96\" stroke=\"#c0574b\" stroke-width=\"1.5\"/><text id=\"stampD\" x=\"60\" y=\"90\" text-anchor=\"middle\" font-size=\"22\" fill=\"#c0574b\" style=\"font-family:inherit\"></text></svg>\n<h2 id=\"d\"></h2>\n<p class=\"s\" id=\"msg\"></p><p class=\"ds\" id=\"ds\"></p>\n<button type=\"button\" class=\"btn\" data-close>とじる</button>\n</div>\n</div>\n\n";
const style=document.createElement("style");style.textContent=CSS;document.head.append(style);
const root=document.createElement("div");root.className="req";root.innerHTML=HTML;document.body.append(root);
const $=id=>document.getElementById(id);
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
$("soon").hidden=!!SEND_URL;
const closeAll=()=>{$("formBox").hidden=$("doneBox").hidden=true;$("reqTab").focus({preventScroll:true})};
$("reqTab").onclick=()=>{$("form").reset();$("formBox").hidden=false;$("title").focus()};
root.querySelectorAll("[data-close]").forEach(b=>b.onclick=closeAll);
addEventListener("keydown",e=>{if(e.key==="Escape"&&!($("formBox").hidden&&$("doneBox").hidden))closeAll()});
async function send(){
  if(!SEND_URL)return null;
  try{const r=await fetch(SEND_URL,{method:"POST",body:new URLSearchParams(new FormData($("form")))});return (await r.json()).ok===true}
  catch(e){return false}
}
let busy=false;
$("form").addEventListener("submit",async e=>{
  e.preventDefault();
  if(busy||!$("title").value.trim()){$("title").focus();return}
  busy=true;document.activeElement.blur();
  const result=send();
  if(!calm){
    await $("form").animate([{},{transform:"scale(.15) rotate(-8deg)",opacity:0}],{duration:450,easing:"ease"}).finished;
    $("formBox").hidden=true;
    await fly();
  }
  const ok=await result;
  $("d").textContent=ok===null?"受付は準備中です":ok?"お手紙、届きました":"送れませんでした";
  $("msg").textContent=ok===null?"まだ届いていません。始まったら、また送ってね。":ok?"リクエストありがとう！":"少し時間をおいて、もう一度送ってね。";
  $("ds").textContent=ok===true?"歌枠の参考に、ゆっくり読むね。":"";$("ds").hidden=ok!==true;
  const jp=new Date(Date.now()+(new Date().getTimezoneOffset()+540)*6e4);
  $("stampD").textContent=(jp.getMonth()+1)+"."+jp.getDate();
  $("stamp").hidden=ok!==true;$("flowerIc").hidden=ok===true;
  $("formBox").hidden=true;$("doneBox").hidden=false;busy=false;
});
/* 左から入り、中央で一回転して右へ */
async function fly(){
  const w=innerWidth,h=innerHeight,k=Math.min(w/340,1.4),cx=w/2,cy=h*.55;
  const p=(x,y)=>(cx+x*k).toFixed(1)+" "+(cy+y*k).toFixed(1);
  const d=`M -60 ${(cy+20*k).toFixed(1)} C ${p(-130,25)}, ${p(-60,20)}, ${p(0,0)} C ${p(95,-33)}, ${p(80,-135)}, ${p(0,-135)} C ${p(-80,-135)}, ${p(-90,-30)}, ${p(5,0)} C ${p(80,23)}, ${p(160,-25)}, ${w+80} ${(cy-100*k).toFixed(1)}`;
  $("dots").setAttribute("d",d);$("draw").setAttribute("d",d);
  $("plane").style.offsetPath=`path("${d}")`;
  $("sky").hidden=false;
  const len=$("draw").getTotalLength(), opt={duration:1900,easing:"cubic-bezier(.35,.1,.65,.9)",fill:"both"};
  $("draw").style.strokeDasharray=len;
  const a=$("plane").animate([{offsetDistance:"0%"},{offsetDistance:"100%"}],opt);
  const b=$("draw").animate([{strokeDashoffset:len},{strokeDashoffset:0}],opt);
  await a.finished;
  const c=$("sky").animate([{opacity:1},{opacity:0}],{duration:350,fill:"forwards"});
  await c.finished;
  $("sky").hidden=true;[a,b,c].forEach(x=>x.cancel());
}
})();
