const c=document.getElementById('game'),x=c.getContext('2d'),W=720,H=420,PH=86,PW=12;
let py=H/2-PH/2,cy=py,ball,scoreYou=0,scoreCpu=0,rally=0,running=false,paused=false,keys={},wins=+(localStorage.getItem('era-pong-wins')||0);
function resetBall(dir){ball={x:W/2,y:H/2,vx:4.6*dir,vy:(Math.random()*4-2)};}
function draw(){x.fillStyle='#080c11';x.fillRect(0,0,W,H);x.strokeStyle='rgba(255,255,255,.25)';x.setLineDash([8,10]);x.beginPath();x.moveTo(W/2,0);x.lineTo(W/2,H);x.stroke();x.setLineDash([]);
 const paddle=(px,yy)=>{const g=x.createLinearGradient(px,yy,px,yy+PH);g.addColorStop(0,'#fff');g.addColorStop(1,'#8a97a5');x.fillStyle=g;x.beginPath();x.roundRect(px,yy,PW,PH,6);x.fill();};
 paddle(18,py);paddle(W-30,cy);
 if(ball){x.fillStyle='#fff';x.shadowColor='#dfe8f2';x.shadowBlur=16;x.beginPath();x.arc(ball.x,ball.y,9,0,7);x.fill();x.shadowBlur=0;}
 if(!running){x.fillStyle='rgba(240,244,248,.95)';x.font='800 30px Arial';x.textAlign='center';x.fillText(scoreYou||scoreCpu?'MATCH OVER':'READY?',W/2,H/2-16);}}
function update(){document.getElementById('you').textContent=scoreYou;document.getElementById('cpu').textContent=scoreCpu;document.getElementById('rally').textContent=rally;document.getElementById('wins').textContent=wins;}
function point(who){if(who==='you')scoreYou++;else scoreCpu++;rally=0;update();
 if(scoreYou>=7||scoreCpu>=7){running=false;if(scoreYou>=7){wins++;localStorage.setItem('era-pong-wins',wins);update();}
  document.getElementById('msg').textContent=scoreYou>=7?'★ You win the duel '+scoreYou+'–'+scoreCpu+'!':'Computer wins '+scoreCpu+'–'+scoreYou+'. Press Start for a rematch.';draw();return;}
 document.getElementById('msg').textContent=who==='you'?'Point to you!':'Point to the computer.';
 resetBall(who==='you'?-1:1);}
function step(){if(!running||paused)return;
 if(keys.ArrowUp)py-=7;if(keys.ArrowDown)py+=7;py=Math.max(0,Math.min(H-PH,py));
 const speed=+document.getElementById('diff').value,target=ball.y-PH/2;
 cy+=Math.max(-speed,Math.min(speed,target-cy));cy=Math.max(0,Math.min(H-PH,cy));
 ball.x+=ball.vx;ball.y+=ball.vy;
 if(ball.y<9||ball.y>H-9){ball.vy*=-1;ball.y=Math.max(9,Math.min(H-9,ball.y));}
 if(ball.vx<0&&ball.x-9<=30&&ball.x>14&&ball.y>=py&&ball.y<=py+PH){const rel=(ball.y-(py+PH/2))/(PH/2);ball.vx=Math.min(11,Math.abs(ball.vx)*1.06);ball.vy=rel*6;ball.x=40;rally++;update();}
 if(ball.vx>0&&ball.x+9>=W-30&&ball.x<W-14&&ball.y>=cy&&ball.y<=cy+PH){const rel=(ball.y-(cy+PH/2))/(PH/2);ball.vx=-Math.min(11,Math.abs(ball.vx)*1.06);ball.vy=rel*6;ball.x=W-40;rally++;update();}
 if(ball.x<-16)point('cpu');else if(ball.x>W+16)point('you');
 draw();requestAnimationFrame(step);}
function start(){scoreYou=0;scoreCpu=0;rally=0;py=cy=H/2-PH/2;paused=false;running=true;resetBall(Math.random()<.5?-1:1);update();
 document.getElementById('msg').textContent='Match on — first to 7.';draw();requestAnimationFrame(step);}
function moveTo(clientY){const r=c.getBoundingClientRect();py=((clientY-r.top)/r.height)*H-PH/2;py=Math.max(0,Math.min(H-PH,py));if(!running)draw();}
c.addEventListener('mousemove',e=>moveTo(e.clientY));
c.addEventListener('touchmove',e=>{e.preventDefault();moveTo(e.touches[0].clientY);},{passive:false});
addEventListener('keydown',e=>{keys[e.key]=true;if(e.key.startsWith('Arrow'))e.preventDefault();});
addEventListener('keyup',e=>keys[e.key]=false);
document.getElementById('startBtn').onclick=start;
document.getElementById('pauseBtn').onclick=e=>{if(!running)return;paused=!paused;e.target.textContent=paused?'▶ Resume':'❚❚ Pause';if(!paused)requestAnimationFrame(step);};
resetBall(1);update();draw();
