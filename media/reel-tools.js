window.__llReel3 = async function(){
const W=1080,H=1920,FPS=30;
const c=document.createElement('canvas'); c.width=W; c.height=H; const g=c.getContext('2d');
const SANS='"Helvetica Neue",Helvetica,Arial,sans-serif', SERIF='Georgia,"Times New Roman",serif';
const BG=[['#1E3D2F','#3F5A4A','#C98B5E'],['#5B1F3A','#B8456B','#F2A07B'],['#10283F','#1F6F78','#9AD3BC'],['#3B2416','#9C6B4E','#F3D9B1'],
['#2A1B4A','#6B4BB8','#F0B6D0'],['#1E3D2F','#4E7A5A','#E7C9A1'],['#5B1F3A','#C0533F','#F6C177'],['#F6F1E7','#F3E4D2','#F3E4D2']];
const S=[['REALTORS',['Free tools every','realtor should','bookmark'],'mid',''],
['1/5 · LISTINGS',['Price cut or','rate buydown?'],'mid','See which saves the buyer more.'],
['2/5 · SELLERS',['Seller','net sheet'],'big','What they actually walk away with.'],
['3/5 · BUYERS',['Rent vs buy','break-even'],'mid','The year buying starts to win.'],
['4/5 · SOCIAL',['Caption','generator'],'big','Plus a Fair Housing word check.'],
['5/5 · DAILY',['A post idea','for every day'],'mid','Never stare at a blank screen.'],
['ALL FREE · NO SIGN-UP',['14 tools for','real estate','agents'],'end','listedandloved.github.io/tools']];
const D=[2.6,2.3,2.3,2.3,2.3,2.3,3.8]; const T0=[]; let acc=0; for(const d of D){T0.push(acc); acc+=d;} const TOTAL=acc;
function draw(t){
  let i=0; while(i<D.length-1 && t>=T0[i+1]) i++;
  const lt=t-T0[i], z=1+Math.min(0.1,0.035*lt*3);
  g.save(); g.translate(W/2,H/2); g.scale(z,z); g.translate(-W/2,-H/2);
  const gr=g.createLinearGradient(0,0,W*0.55,H); const b=BG[i===S.length-1?7:i]; gr.addColorStop(0,b[0]); gr.addColorStop(0.55,b[1]); gr.addColorStop(1,b[2]);
  g.fillStyle=gr; g.fillRect(-60,-100,W+120,H+200);
  const last=i===S.length-1, fg=last?'#2b2420':'#fff', acc2=last?'#9C6B4E':'rgba(255,255,255,.9)';
  if(!last){ g.fillStyle='rgba(255,255,255,.10)'; g.beginPath(); g.arc(W+130,170,350,0,7); g.fill(); g.fillStyle='rgba(255,255,255,.08)'; g.beginPath(); g.arc(60,H-140,260,0,7); g.fill(); }
  const [k,lines,kind,sub]=S[i];
  const lh = kind==='q'?125:((kind==='end'||kind==='mid')?135:160), fs = kind==='q'?'italic 104px '+SERIF:((kind==='end'||kind==='mid')?'bold 112px '+SANS:'bold 150px '+SANS);
  const blockH = 90 + lines.length*lh + (sub?120:0) + (last?220:0); let y=(H-blockH)/2;
  g.textBaseline='top'; g.fillStyle=acc2; g.font='500 46px '+SANS; g.fillText(k,90,y); y+=90;
  g.fillStyle=fg; g.font=fs; for(const ln of lines){ g.fillText(ln,90,y); y+=lh; }
  if(sub){ g.fillStyle=last?'#2b2420':'rgba(255,255,255,.92)'; g.font='500 52px '+SANS; g.fillText(sub,90,y+30); y+=120; }
  if(last){ g.fillStyle='#9C6B4E'; const bw=560,bh=124; const r=62,x=90,yy=y+60; g.beginPath(); g.moveTo(x+r,yy); g.arcTo(x+bw,yy,x+bw,yy+bh,r); g.arcTo(x+bw,yy+bh,x,yy+bh,r); g.arcTo(x,yy+bh,x,yy,r); g.arcTo(x,yy,x+bw,yy,r); g.fill();
    g.fillStyle='#fff'; g.font='bold 56px '+SANS; g.fillText('Comment TOOLS',x+66,yy+32); }
  if(i>0&&!last){ g.fillStyle='rgba(255,255,255,.75)'; g.font='bold 40px '+SANS;  }
  g.restore();
  g.fillStyle=last?'#9C6B4E':'rgba(255,255,255,.85)'; g.font='bold 34px '+SANS; g.save(); g.letterSpacing='7px'; g.fillText('LISTED & LOVED',90,H-160); g.restore();
}
// audio
const ac=new AudioContext(); const dest=ac.createMediaStreamDestination(); const master=ac.createGain(); master.gain.value=0.7; master.connect(dest);
const st=ac.currentTime+0.3, beat=0.5;
const noise=ac.createBuffer(1,ac.sampleRate*0.3,ac.sampleRate); const nd=noise.getChannelData(0); for(let i=0;i<nd.length;i++) nd[i]=Math.random()*2-1;
function env(node,t,a,dec){const gn=ac.createGain(); gn.gain.setValueAtTime(0.0001,t); gn.gain.exponentialRampToValueAtTime(a,t+0.005); gn.gain.exponentialRampToValueAtTime(0.0001,t+dec); node.connect(gn); gn.connect(master); return gn;}
function kick(t){const o=ac.createOscillator(); o.frequency.setValueAtTime(150,t); o.frequency.exponentialRampToValueAtTime(45,t+0.25); env(o,t,0.9,0.35); o.start(t); o.stop(t+0.4);}
function snare(t){const s=ac.createBufferSource(); s.buffer=noise; const f=ac.createBiquadFilter(); f.type='highpass'; f.frequency.value=1200; s.connect(f); env(f,t,0.35,0.18); s.start(t); s.stop(t+0.25);}
function hat(t){const s=ac.createBufferSource(); s.buffer=noise; const f=ac.createBiquadFilter(); f.type='highpass'; f.frequency.value=7000; s.connect(f); env(f,t,0.12,0.05); s.start(t); s.stop(t+0.08);}
function bell(fr,t){for(const [m,a] of [[1,0.16],[2.76,0.06],[5.4,0.03]]){const o=ac.createOscillator(); o.frequency.value=fr*m; env(o,t,a,0.7); o.start(t); o.stop(t+0.8);}}
function pad(fs,t,d){for(const fr of fs){const o=ac.createOscillator(); o.type='triangle'; o.frequency.value=fr; const gn=ac.createGain(); gn.gain.setValueAtTime(0.0001,t); gn.gain.linearRampToValueAtTime(0.035,t+0.1); gn.gain.linearRampToValueAtTime(0.0001,t+d); o.connect(gn); gn.connect(master); o.start(t); o.stop(t+d);}}
function bass(fr,t){const o=ac.createOscillator(); o.type='square'; o.frequency.value=fr; const f=ac.createBiquadFilter(); f.type='lowpass'; f.frequency.value=600; o.connect(f); env(f,t,0.12,0.4); o.start(t); o.stop(t+0.45);}
const CH=[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]], BS=[65.4,55,43.65,49];
const mel=[784,659,784,880,784,659,523,587,698,659,587,523,587,659,784,0];
for(let b=0;b<10;b++){const s=st+b*4*beat, c=b%4; pad(CH[c],s,4*beat);
  for(let k=0;k<4;k++){ if(s+k*beat<st+TOTAL-0.5){ bass(BS[c],s+k*beat); const f=mel[c*4+k]; if(f) bell(f,s+k*beat);} }
  for(let k=0;k<8;k++) if(s+k*beat/2<st+TOTAL-0.3) hat(s+k*beat/2);
  for(const o of [0,2,2.5]) if(s+o*beat<st+TOTAL-0.3) kick(s+o*beat);
  for(const o of [1,3]) if(s+o*beat<st+TOTAL-0.3) snare(s+o*beat);}
master.gain.setValueAtTime(0.7,st+TOTAL-1.2); master.gain.linearRampToValueAtTime(0.0001,st+TOTAL);
// record
const vs=c.captureStream(FPS); const stream=new MediaStream([...vs.getVideoTracks(),...dest.stream.getAudioTracks()]);
const types=['video/mp4;codecs=avc1.640028,mp4a.40.2','video/mp4;codecs=avc1,mp4a','video/mp4','video/webm;codecs=vp9,opus'];
const mime=types.find(m=>MediaRecorder.isTypeSupported(m));
const rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:6000000}); const chunks=[]; rec.ondataavailable=e=>chunks.push(e.data);
draw(0);
const done=new Promise(r=>rec.onstop=r);
while(ac.currentTime<st-0.05) await new Promise(r=>setTimeout(r,10));
rec.start(250);
const ch=new MessageChannel(); let running=true;
ch.port1.onmessage=()=>{ if(!running) return; const t=ac.currentTime-st; if(t>=TOTAL){ running=false; rec.stop(); return;} draw(Math.max(0,t)); ch.port2.postMessage(0); };
const tick=()=>{ if(!running) return; const t=ac.currentTime-st; if(t>=TOTAL){ running=false; rec.stop(); return;} draw(Math.max(0,t)); setTimeout(tick,1000/FPS); };
tick();
await done;
const blob=new Blob(chunks,{type:mime.split(';')[0]});
window.__llReelFile=new File([blob],'free-tools-for-realtors.'+(mime.includes('mp4')?'mp4':'webm'),{type:mime.split(';')[0]});
return {mime,size:blob.size};
};
'defined'
