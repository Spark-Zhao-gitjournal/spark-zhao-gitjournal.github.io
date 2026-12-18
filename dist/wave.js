'use strict';
(() => {
  // Orthographic traces through a vibrating surface. For each wave vector k,
  // cos(k·x + phase) cos(c |k| t) solves u_tt = c² Δu on the plane.
  // Varying the second coordinate produces the parallel curves in the view.
  const canvas=document.getElementById('wave'), ctx=canvas.getContext('2d');
  const control=document.getElementById('motion');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const root=document.documentElement;
  const modes=[[6.7,-1.85,-5.99,-.198],[11.1,2.12,-3.02,.046],[4.1,3.5,.3,-.063],[8.3,-3.5,1.6,.044]];
  const c=.030;
  let playing=!reduced.matches;
  try{if(!reduced.matches&&localStorage.getItem('ez-wave')==='pause')playing=false}catch{}
  let near=true, running=false, time=0, last=0, frame, width=0, height=0, color, grid;
  function setup(){
    const rect=canvas.getBoundingClientRect();
    width=rect.width;height=rect.height;
    const resolution=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(width*resolution);canvas.height=Math.round(height*resolution);
    ctx.setTransform(resolution,0,0,resolution,0,0);
    color=getComputedStyle(root).getPropertyValue('--wave').trim();
    // Cache spatial samples so each frame only needs a few temporal factors.
    const count=width<480?34:57, steps=Math.max(90,Math.ceil(width/4));
    grid=Array.from({length:count},(_,i)=>{
      const y=i/(count-1)-.5;
      return Array.from({length:steps+1},(_,j)=>{
        const x=j/steps;
        const sample=modes.map(([kx,ky,phase,a])=>a*Math.cos(kx*x+ky*y+phase));
        return [x*width,height*(.50+.50*y),...sample.map(m=>height*m)];
      });
    });
    draw();
  }
  function draw(){
    const [a,b,d,e]=modes.map(([kx,ky],i)=>Math.cos(c*Math.hypot(kx,ky)*time+[0,.35,.65,.4][i]));
    ctx.clearRect(0,0,width,height);
    ctx.strokeStyle=color;
    grid.forEach((row,i)=>{
      ctx.beginPath();
      for(const [x,y,m,n,p,q] of row)ctx.lineTo(x,y+a*m+b*n+d*p+e*q);
      ctx.globalAlpha=(.24+.14*Math.sin(Math.PI*i/grid.length))*(i%7===0?1.12:1);
      ctx.lineWidth=width<480?.64:.85;
      ctx.stroke();
    });
  }
  function loop(now){
    if(!running)return;
    frame=requestAnimationFrame(loop);
    if(now-last<1000/25)return;
    time+=Math.min((now-last)/1000,.09);
    last=now;
    draw();
  }
  function sync(){
    const active=playing&&near&&!document.hidden&&!document.getElementById('cv').open;
    if(active===running)return;
    running=active;
    if(active){last=performance.now();frame=requestAnimationFrame(loop)}
    else cancelAnimationFrame(frame);
  }
  function label(){
    control.classList.toggle('stopped',!playing);
    const text=root.lang==='en'?(playing?'Pause wave animation':'Play wave animation'):(playing?'暂停波动动画':'播放波动动画');
    control.title=text;
    control.setAttribute('aria-label',text);
  }
  control.addEventListener('click',()=>{
    playing=!playing;
    try{localStorage.setItem('ez-wave',playing?'play':'pause')}catch{}
    label();sync();
  });
  reduced.addEventListener('change',e=>{if(e.matches){playing=false;label();sync()}});
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('themechange',()=>{color=getComputedStyle(root).getPropertyValue('--wave').trim();draw()});
  document.addEventListener('languagechange',label);
  document.addEventListener('dialogchange',sync);
  new ResizeObserver(setup).observe(canvas);
  new IntersectionObserver(([entry])=>{near=entry.isIntersecting;sync()}).observe(canvas);
  setup();label();sync();
})();
