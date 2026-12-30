// Original layered vector landscape. Seeded jitter keeps silhouettes consistent across builds.
import {writeFileSync} from 'node:fs'
let seed=27
const rnd=()=> (seed=(seed*16807)%2147483647)/2147483647
const n=x=>Math.round(x*10)/10
let svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1100 240" preserveAspectRatio="none">
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#ffbc86"/><stop offset=".62" stop-color="#ffde9f"/><stop offset="1" stop-color="#fff1bf"/></linearGradient>
<linearGradient id="fog"><stop stop-color="#fff0de"/><stop offset=".25" stop-color="#ffedd9"/><stop offset=".42" stop-color="#ffebd2" stop-opacity=".88"/><stop offset=".62" stop-color="#ffe2bb" stop-opacity=".22"/><stop offset=".82" stop-color="#ffd8ae" stop-opacity="0"/></linearGradient>
<linearGradient id="water" x2="0" y2="1"><stop stop-color="#ffdb9e"/><stop offset="1" stop-color="#ffa26a"/></linearGradient>
<radialGradient id="glow"><stop stop-color="#ffffcb" stop-opacity=".72"/><stop offset="1" stop-color="#ffda8e" stop-opacity="0"/></radialGradient>
<filter id="paper"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" stitchTiles="stitch"/></filter>
<path id="bird" d="M0 0q7 -1 11 4q3 -7 11 -8q-7 3 -10 11q-6 -6 -12 -7" fill="#793f32"/>
`
for(let t=0;t<6;t++){
 let d='M0 0l-1 -57'
 for(const side of [-1,1]){
 for(let i=0;i<17;i++){
 const y=-92+i*4.7,w=side*(3+i*.76)*(.6+rnd()*.65)
 d+=`M0 ${n(y-8)}l${n(w*.5)} 8 l${n(w*.5)} ${n(rnd()*5+3)}l${n(-w*.35)} -1 l${n(w*.24)} 3 L0 ${n(y+6)}Z`
 }
 }
 svg+=`<path id="pine${t}" d="${d}M-1.9 0L0 -103L2 0Z"/>`
}
svg+=`</defs><path fill="url(#sky)" d="M0 0H1100V240H0Z"/>
<circle fill="url(#glow)" cx="810" cy="103" r="240"/><circle fill="#fff8d6" cx="810" cy="103" r="61"/>
<g fill="#fff6d3" opacity=".55">
<path d="M495 58q24 -4 46 -5q16 -11 29 -6q30 -21 60 -2q13 -1 22 5q42 0 69 5zM677 80q25 -2 48 -6q16 -7 33 -1l49 6zM851 37q36 -5 49 -5q16 -8 33 -4q27 -14 51 -1q23 0 28 4l66 4z"/>
<path d="M822 91q20 -4 48 -5q14 -9 27 -3q15 -3 27 1l38 4zM383 27q43 -6 102 -5l45 4z"/></g>`
function ridge(points,color,rough,trees=0){
 let d='M0 240',forest=''
 for(let i=1;i<points.length;i++){
 const [x,y]=points[i-1],[end,h]=points[i]
 for(let j=x;j<end;j+=2){
 const ht=n(y+(h-y)*(j-x)/(end-x)+rough*(.5*Math.sin(j*.2)+.5*Math.sin(j*.52)+rnd()-.5))
 d+=`L${j} ${ht}`
 if(trees&&rnd()<.68)forest+=pine(j,ht+2,trees*(.3+rnd()))
 }
 }
 svg+=`<g fill="${color}"><path d="${d}V240H0Z"/>${forest}</g>`
}
function pine(x,y,h){return `<use xlink:href="#pine${Math.floor(rnd()*6)}" transform="translate(${x} ${y}) scale(${n(h*1.04)/100} ${n(h)/100})"/>`}
ridge([[220,171],[516,112],[580,142],[682,94],[715,114],[739,102],[794,132],[841,109],[866,118],[938,68],[1023,122],[1104,90]],'#ffba77',3)
ridge([[300,177],[537,129],[581,133],[634,105],[673,123],[699,134],[728,127],[786,147],[808,142],[831,150],[889,121],[952,105],[1017,73],[1050,89],[1104,65]],'#fa995f',2)
ridge([[400,158],[584,123],[661,154],[714,147],[787,167],[837,156],[906,122],[939,130],[995,107],[1104,84]],'#e97648',2)
ridge([[384,154],[482,129],[547,143],[639,159],[724,172],[780,177],[816,175],[919,150],[955,132],[988,138],[1104,95]],'#cb5539',1.6,5)
svg+='<path d="M400 176H1100V240H400Z" fill="url(#water)"/>'
for(let i=0;i<135;i++){
 const y=rnd()*64,x=810+(rnd()-.5)*(95+y*2)
 svg+=`<rect x="${n(x)}" y="${n(y+177)}" width="${n(rnd()*32)}" height="${n(.35+rnd())}" fill="#fff6be" opacity="${n(rnd()*.9)}"/>`
}
svg+='<path fill="#b7452e" d="M1100 129L882 166L831 180L1010 183L867 191L1100 206Z"/><path d="M310 126L655 170L748 185L604 190L694 202L450 226Z" fill="#ed7841"/>'
ridge([[360,144],[452,156],[537,183],[593,197],[639,208],[722,226],[764,241],[802,246],[891,202],[934,191],[1010,166],[1104,138]],'#963c2e',2,10)
ridge([[383,180],[507,201],[576,228],[631,250],[832,251],[903,226],[933,216],[1033,182],[1104,158]],'#622b29',2,16)
for(const [x,y,h] of [[910,220,29],[935,223,45],[956,219,34],[977,217,63],[990,221,87],[1004,207,53],[1025,200,90],[1045,192,121],[1082,202,170],[1060,188,90],[1100,182,135],[625,224,28],[604,218,44],[586,223,55],[551,213,42]]){
 svg+=`<g fill="#612b27">${pine(x,y,h)}</g>`
}
ridge([[869,250],[980,222],[1104,189]],'#381e21',1,12)
svg+='<g fill="#381e21">'+pine(1040,221,90)+pine(1082,224,138)+pine(1011,225,51)+pine(998,230,45)+'</g>'
for(const [x,y,k] of [[686,45,.85],[664,61,.54],[720,51,.45],[750,26,.58],[904,54,.56],[925,47,.35]])svg+=`<use xlink:href="#bird" transform="translate(${x} ${y}) scale(${k})"/>`
svg+='<rect width="1100" height="240" fill="url(#fog)"/><rect width="100%" height="100%" opacity=".078" filter="url(#paper)" style="mix-blend-mode:multiply"/></svg>'
writeFileSync('public/sunrise.svg',svg)
