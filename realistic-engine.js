/* Fikr_e_Akhirat_77 — photographic, silent loop renderer. No network dependencies or audio APIs. */
window.ClipStudio=(()=>{'use strict';
const TAU=Math.PI*2,cache=new Map();
const rnd=i=>{let n=Math.sin(i*127.1+311.7)*43758.5453;return n-Math.floor(n)};
async function load(src){if(!src)throw Error('Asal tasveer abhi dastiyab nahin.');if(cache.has(src)){let v=cache.get(src);cache.delete(src);cache.set(src,v);return v}let im=new Image();im.decoding='async';let promise=new Promise((resolve,reject)=>{im.onload=()=>resolve(im);im.onerror=()=>{cache.delete(src);reject(Error('Tasveer load nahin hui. Dobara koshish karein.'))}});im.src=src;cache.set(src,promise);while(cache.size>8)cache.delete(cache.keys().next().value);return promise}
function paint(canvas,im,clip,phase,opts={}){let x=canvas.getContext('2d',{alpha:false}),W=960,H=540,p=((phase%1)+1)%1,q=p*TAU,v=clip.v||0;let low=opts.low||false;
x.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#05090e';x.fillRect(0,0,W,H);
if(!im||!im.naturalWidth)return;let scale=Math.max(W/im.naturalWidth,H/im.naturalHeight)*(1.065+.025*Math.cos(q)),iw=im.naturalWidth*scale,ih=im.naturalHeight*scale,px=Math.sin(q+(v%3)*Math.PI/3)*.34,py=Math.cos(q)*.3;x.drawImage(im,(W-iw)*(.5+px),(H-ih)*(.5+py),iw,ih);
let shade=x.createLinearGradient(0,0,0,H);shade.addColorStop(0,'#02070c0d');shade.addColorStop(1,'#02070c30');x.fillStyle=shade;x.fillRect(0,0,W,H);
function dot(a,b,r,c){x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,TAU);x.fill()}
function line(a,b,c,d,col,width=1){x.strokeStyle=col;x.lineWidth=width;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()}
function glow(a,b,r,col){let g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');x.fillStyle=g;x.fillRect(a-r,b-r,r*2,r*2)}
let effect=clip.effect||'none',strength=clip.strength||1;
if(effect==='stars'){for(let i=0;i<(low?24:60);i++){x.globalAlpha=(.1+.45*(.5+.5*Math.sin(q+i*1.8)))*strength;dot(rnd(i+1)*W,rnd(i+6)*H*.6,.5+rnd(i+8)*1.1,'#dbe9ec')}x.globalAlpha=1}
if(effect==='shooting-star'){let fade=Math.pow(Math.sin(Math.PI*p),8);x.globalAlpha=fade*.65;let a=-150+1250*p,b=40+210*p;line(a,b,a-100,b-30,'#d9e6ed',1.3);glow(a,b,12,'#d8edff55');x.globalAlpha=1}
if(effect==='rain'||effect==='downpour'||effect==='storm'){let n=effect==='downpour'?160:75;if(low)n=Math.floor(n*.5);for(let i=0;i<n;i++){let yy=((rnd(i+9)+p*3)%1)*740-100,xx=((rnd(i+3)-p*2+2)%1)*1260-150;line(xx,yy,xx-10,yy+22,'#c4d6dd30',effect==='downpour'?1.3:.8)}if(effect==='storm'){let pulse=Math.pow(Math.max(0,Math.cos(q)),40)*.17;x.fillStyle='rgba(215,228,238,'+pulse+')';x.fillRect(0,0,W,H)}}
if(effect==='fog'||effect==='smoke'||effect==='clouds'){let n=low?5:9;for(let i=0;i<n;i++){let a=rnd(i+4)*W+Math.sin(q+i*.9)*85,b=(effect==='clouds'?100:330)+Math.cos(q+i)*55;glow(a,b,150+rnd(i+9)*140,effect==='smoke'?'#a7a5a013':'#c7d3d416')}}
if(effect==='embers'||effect==='motes'){let n=low?20:45;for(let i=0;i<n;i++){let pos=((rnd(i+5)-p+2)%1),fade=Math.sin(pos*Math.PI);x.globalAlpha=fade*(effect==='embers'?.65:.3);let a=rnd(i+1)*W+Math.sin(q+i)*20,b=pos*680-70;dot(a,b,.6+rnd(i+8)*1.7,effect==='embers'?'#dca16d':'#e4dac0')}x.globalAlpha=1}
if(effect==='rays'){x.globalCompositeOperation='screen';for(let i=0;i<5;i++){x.fillStyle='rgba(215,208,171,'+(.012+.006*Math.sin(q+i))+')';x.beginPath();x.moveTo(450+i*9,0);x.lineTo(170+i*140+Math.sin(q)*12,H);x.lineTo(240+i*140+Math.sin(q)*12,H);x.lineTo(470+i*9,0);x.fill()}x.globalCompositeOperation='source-over'}
if(effect==='radiance'||effect==='dawn')glow(480+Math.sin(q)*65,effect==='dawn'?480:240,430,effect==='dawn'?'#ead4a522':'#e6d3a51a');
if(effect==='heat'){for(let j=0;j<14;j++){x.strokeStyle='#d9b69a09';x.beginPath();for(let yy=150;yy<=H;yy+=20){let xx=j*76+Math.sin(yy/75+q+j)*5;yy===150?x.moveTo(xx,yy):x.lineTo(xx,yy)}x.stroke()}}
if(effect==='tremble'){/* Camera displacement remains periodic; no abrupt seismic jump. */x.fillStyle='rgba(12,7,7,'+(.02+.015*Math.sin(q*4))+')';x.fillRect(0,0,W,H)}
if(effect==='water'){for(let i=0;i<(low?12:25);i++){let yy=H*.64+rnd(i)*H*.32,xx=rnd(i+4)*W+Math.sin(q+i)*16;x.globalAlpha=.12+.08*Math.sin(q+i);line(xx,yy,xx+15+rnd(i+6)*35,yy,'#d7e4dd',.7)}x.globalAlpha=1}
if(effect==='pattern'||effect==='route'||effect==='title'||effect==='transition')decor(x,clip,p,W,H,opts);
x.globalAlpha=1;x.globalCompositeOperation='source-over';}
function decor(x,clip,p,W,H,opts){let q=p*TAU,v=clip.v||0,a=Math.pow(Math.sin(Math.PI*p),2),effect=clip.effect;x.strokeStyle='#d1b67b70';x.fillStyle='#e5d4ad';x.lineWidth=1;
if(effect==='pattern'){x.globalAlpha=.2+.1*Math.sin(q);for(let k=0;k<4;k++)x.strokeRect(28+k*11,28+k*11,W-56-k*22,H-56-k*22);x.globalAlpha=1}
if(effect==='route'){let pts=[[150,390],[300,300],[450,340],[600,200],[790,150]],f=(1-Math.cos(q))/2;x.lineWidth=2;x.beginPath();x.moveTo(...pts[0]);for(let i=1;i<pts.length;i++){let z=Math.min(1,Math.max(0,f*(pts.length-1)-(i-1))),b=pts[i-1],d=pts[i];x.lineTo(b[0]+(d[0]-b[0])*z,b[1]+(d[1]-b[1])*z)}x.stroke();pts.forEach(([a,b])=>{x.beginPath();x.arc(a,b,4,0,TAU);x.fill()})}
if(effect==='title'){x.globalAlpha=a;x.textAlign='center';x.textBaseline='middle';x.font=(v===2?'76':'38')+'px Nastaliq,serif';let text=clip.u;if(opts.roman){text=clip.n;x.font='32px system-ui'}else if(v===1){let words=text.split(' ');text=words.slice(0,Math.ceil(a*words.length)).join(' ')}else if(v===2)text=['۵','۴','۳','۲','۱'][Math.min(4,Math.floor(p*5))];if(v===3){x.fillStyle='#081420aa';x.fillRect(75,402,810,100);x.fillStyle='#dfcd9c';x.fillRect(75,402,810*a,2)}x.fillText(text,480,v===3?448:270);x.globalAlpha=1;x.textAlign='start'}
if(effect==='transition'){let f=(1-Math.cos(q))/2;if(v===0){let g=x.createLinearGradient(-300+1500*f,0,300+1500*f,0);g.addColorStop(0,'transparent');g.addColorStop(.5,'#ead7a65a');g.addColorStop(1,'transparent');x.fillStyle=g;x.fillRect(0,0,W,H)}else if(v===1){x.fillStyle='#02060b';x.fillRect(0,0,W,H*f)}else if(v===2){for(let i=0;i<100;i++){x.globalAlpha=f*.5;x.beginPath();x.arc(rnd(i)*W,rnd(i+2)*H,1+f*5,0,TAU);x.fill()}x.globalAlpha=1}else if(v===4){x.fillStyle='#050b12';x.beginPath();x.arc(W/2,H/2,580*f,0,TAU);x.fill()}else{x.fillStyle='rgba(0,0,0,'+f+')';x.fillRect(0,0,W,H)}}}
return {load,paint,clear:()=>cache.clear(),version:'realistic-1'};
})();
