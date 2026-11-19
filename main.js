(() => {
  const canvas = document.getElementById('signal-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d', { alpha: false });
    let width = 0, height = 0, dpr = 1, raf = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const palette = [[115,246,232],[112,161,255],[169,136,255],[245,104,177]];
    let particles = [];
    function resize(){
      dpr=Math.min(devicePixelRatio||1,2); width=innerWidth; height=innerHeight;
      canvas.width=width*dpr; canvas.height=height*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
      const count=Math.min(180,Math.max(65,Math.floor(width*height/12000)));
      particles=Array.from({length:count},(_,i)=>({x:Math.random()*width,y:Math.random()*height,vx:0,vy:0,size:.4+Math.random()*1.6,speed:.25+Math.random()*.8,phase:Math.random()*7,tone:palette[i%palette.length]}));
    }
    function field(x,y,t){const nx=x/Math.max(width,1),ny=y/Math.max(height,1);return{x:Math.sin(ny*8.7+t*.00028+Math.sin(nx*5.5))*1.4+Math.sin((nx+ny)*12-t*.00016),y:Math.cos(nx*7.1-t*.00022+Math.cos(ny*4.5))*1.3+Math.cos((nx-ny)*10+t*.0002)}}
    function draw(t){
      const bg=ctx.createRadialGradient(width*.52,height*.47,0,width*.52,height*.47,Math.max(width,height)*.72); bg.addColorStop(0,'#101932');bg.addColorStop(.5,'#080d1b');bg.addColorStop(1,'#03040a');ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
      ctx.save();ctx.globalAlpha=.11;ctx.strokeStyle='#7382b8';ctx.lineWidth=.5;const gap=Math.max(42,Math.min(74,width/18));for(let x=-height;x<width+height;x+=gap){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+height*.3,height);ctx.stroke()}for(let y=0;y<height;y+=gap){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(width,y+Math.sin(y*.02)*8);ctx.stroke()}ctx.restore();
      ctx.save();ctx.globalCompositeOperation='lighter';for(const p of particles){const ox=p.x,oy=p.y,f=field(p.x,p.y,t);p.vx=(p.vx+f.x*.018)*.965;p.vy=(p.vy+f.y*.018)*.965;p.x+=p.vx*p.speed+.08;p.y+=p.vy*p.speed+.035;if(p.x<-20||p.x>width+20||p.y<-20||p.y>height+20){p.x=Math.random()*width;p.y=Math.random()*height;p.vx=p.vy=0}const a=.12+.42*(.5+.5*Math.sin(t*.0013+p.phase));const[r,g,b]=p.tone;ctx.strokeStyle=`rgba(${r},${g},${b},${a})`;ctx.lineWidth=p.size;ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(p.x,p.y);ctx.stroke();ctx.fillStyle=`rgba(${r},${g},${b},${Math.min(.75,a+.18)})`;ctx.fillRect(p.x,p.y,p.size,p.size)}ctx.restore();
      const scanX=((t*.035)%(width+260))-130,beam=ctx.createLinearGradient(scanX-100,0,scanX+100,0);beam.addColorStop(0,'rgba(115,246,232,0)');beam.addColorStop(.5,'rgba(115,246,232,.055)');beam.addColorStop(1,'rgba(115,246,232,0)');ctx.fillStyle=beam;ctx.fillRect(scanX-100,0,200,height);if(!reduced.matches)raf=requestAnimationFrame(draw);
    }
    addEventListener('resize',resize,{passive:true});resize();draw(0);
  }

  const gate=document.getElementById('age-gate');
  if(gate){
    const accepted=sessionStorage.getItem('signal-house-age-ok')==='yes'; if(accepted) gate.hidden=true;
    document.querySelector('[data-age-yes]')?.addEventListener('click',()=>{sessionStorage.setItem('signal-house-age-ok','yes');gate.hidden=true;document.querySelector('#payment-area')?.focus()});
    document.querySelector('[data-age-no]')?.addEventListener('click',()=>{window.location.href='index.html'});
  }

  const revealObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}),{threshold:.12}):null;
  document.querySelectorAll('.reveal').forEach(el=>revealObserver?.observe(el));
})();
