function show(id){document.querySelectorAll('.card').forEach(c=>c.classList.add('hidden'));document.getElementById(id).classList.remove('hidden');}
function checkNick(){if(document.getElementById('ok').checked)show('page3');else alert('Ae bhakol 😂\nSahi option choose karo.');}
const no=document.getElementById('noBtn');
if(no){no.onmouseover=()=>{no.style.position='relative';no.style.left=(Math.random()*200-100)+'px';no.style.top=(Math.random()*120-60)+'px';};}
const msg=`My baby,

I am extremely sorry my love,
ahan baccha chi humar,
please maaf k di ye beta hmar,
bewkuf hai prr hai toh aapke hi bauwa,
naadaan hai thode jada,
par hai toh aapke hi babu n,
hmar praan,
sorry beta ❤️`;
function showLetter(){show('page4');let i=0,l=document.getElementById('letter');l.textContent='';(function t(){if(i<msg.length){l.textContent+=msg[i++];setTimeout(t,35);}else document.getElementById('nextBtn').classList.remove('hidden');})();}

function finish(){show('page6');for(let i=0;i<100;i++){let d=document.createElement('div');d.textContent='❤️';d.style.position='fixed';d.style.left=Math.random()*100+'vw';d.style.top='-20px';d.style.fontSize='20px';document.body.appendChild(d);let y=0;let it=setInterval(()=>{y+=5;d.style.top=y+'px';if(y>window.innerHeight){clearInterval(it);d.remove();}},20);}}
