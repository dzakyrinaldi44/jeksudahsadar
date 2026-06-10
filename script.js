
let i=0;const s=document.querySelectorAll('.slide');
function show(){s.forEach(x=>x.classList.remove('active'));s[i].classList.add('active');}
function nextSlide(){i=Math.min(i+1,s.length-1);show();}
function startLove(){document.getElementById('bgm').play().catch(()=>{});nextSlide();}
