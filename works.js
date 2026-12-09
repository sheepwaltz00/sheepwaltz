/* 「作品」の枠：歌ってみたをランダムに1本、そのまま表示する。動画を足すときは VIDEOS に1行足すだけ */
(()=>{
const VIDEOS=[
{id:"sKff0T_s89k",title:"ファンサ",artist:"HoneyWorks"},
{id:"MRTT-p5hNsU",title:"ずっとずっとずっと",artist:"羊毛とおはな"},
{id:"0ETCpEkL1YM",title:"アタシポンコツアンドロイド",artist:"ササキトモコ"},
{id:"wFUHmzh6qM4",title:"ハートブーケ",artist:"HoneyWorks"}
];
const mv=document.getElementById("wkMv");if(!mv||!VIDEOS.length)return;
const $=id=>document.getElementById(id);
let cur=-1;
function pick(){let i=Math.floor(Math.random()*VIDEOS.length);if(VIDEOS.length>1)while(i===cur)i=Math.floor(Math.random()*VIDEOS.length);cur=i;return VIDEOS[i]}
function show(v,auto){
  mv.textContent="";
  const f=document.createElement("iframe");
  f.src="https://www.youtube-nocookie.com/embed/"+encodeURIComponent(v.id)+"?rel=0&playsinline=1"+(auto?"&autoplay=1":"");
  f.title=v.title+"（歌ってみた）";
  f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";
  mv.append(f);
}
const first=pick();
/* 題名は先に出し、動画の読み込みは、画面に近づいたときに始める */
$("wkCap").textContent=first.title;
$("wkSub").textContent="cover";
if("IntersectionObserver" in window){
  const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();show(first,false)}},{rootMargin:"300px"});
  io.observe(mv);
}else show(first,false);
})();
