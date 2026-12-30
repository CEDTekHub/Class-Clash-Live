'use strict';
// The opening page plays like a film trailer: the lights slam on, the camera flies over the crowd, two bolts collide, and the title lands.
// Lights only ever come on one after another and stay on, and there is one soft flash, so it's safe for people sensitive to flashing.
const Trailer = (() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), TL = { lamps: [.4, .8, 1.2, 1.6, 2], fly: 2.3, dark: 5, hit: 6.1, word: 6.55, end: 8.9 };
  const SAY = [[.45, 2.2, 'One question.'], [2.45, 3.65, 'Every phone in the room.'], [3.75, 5, 'Only the first one wins.']];
  const FS = `precision highp float;uniform vec2 R;uniform float t,fly,dark,ch,hit;uniform float L[5];
float h1(float n){return fract(sin(n*127.1)*43758.5453);}float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*no(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
vec3 hue(float h){return .5+.5*cos(6.2832*(h+vec3(0.,.33,.67)));}
float lampx(float k){return (k-2.)*.8;}
vec3 night(vec2 u,float all){float hz=.12;vec3 c=mix(vec3(.02,.016,.07),vec3(.05,.03,.16),smoothstep(1.,-.2,u.y))*(.35+all);
 c+=mix(vec3(.4,.15,.8),vec3(.1,.4,.9),.5+.5*sin(u.x*1.5))*fb(u*vec2(1.4,2.2)+vec2(t*.06,-t*.03))*smoothstep(-.1,.9,u.y)*.35*all;
 for(int i=0;i<5;i++){float k=float(i),x=lampx(k),y=.78-abs(k-2.)*.05;vec2 q=u-vec2(x,y);float on=L[i];
  vec2 g=q*vec2(17.,17.);vec2 f=fract(g)-.5;float bank=step(abs(q.x),.235)*step(abs(q.y),.118);c+=vec3(1.,.96,.88)*bank*smoothstep(.36,.1,length(f))*(on*1.7+.03);
  c+=vec3(.55,.68,1.)*on*(.02/(dot(q*vec2(.8,1.7),q*vec2(.8,1.7))+.045));
  float a=atan(q.x,-q.y)-(x*-.42+sin(t*.6+k*2.)*.16*(.3+fly));c+=mix(vec3(.5,.65,1.),hue(k*.2+.55),.45)*smoothstep(.17,0.,abs(a))*step(q.y,0.)*smoothstep(2.3,.0,length(q))*on*.34*(.75+.5*fb(q*4.+t*.4));}
 float T=t*.35+fly*13.;for(int i=0;i<11;i++){float k=float(i),p=(k+fract(T))/11.,id=floor(T)-k,s=.045+1.25*p*p*p,y=hz-p*.1-s*.72,x=u.x/s+h1(id)*9.;float cell=floor(x),h=h2(vec2(cell,id)),f=x-cell-.5;float v=(u.y-y)/s-.13*h-.05*sin(t*5.+h*40.)*(.3+fly);
  float head=smoothstep(.2,.17,length(vec2(f,(v-.42)*.9))),body=smoothstep(.44,.38,abs(f)+max(0.,v-.12)*.75)*step(v,.32),ph=step(.62,h),side=h>.8?.27:-.27;float arm=ph*smoothstep(.055,.035,abs(f-side*(.75+.3*v)))*step(0.,v)*step(v,.86);float solid=max(max(head,body),arm);
  float fade=smoothstep(0.,.2,p)*smoothstep(1.,.86,p);vec3 lit=mix(vec3(.05,.035,.16),hue(h*.45+.55)*.16,.5)*(.15+all*.85)*(.3+.7*smoothstep(-.2,.6,v))*(1.15-.75*p);float rim=smoothstep(.05,.0,.2-length(vec2(f,(v-.42)*.9)))*smoothstep(.36,.56,v)*head+smoothstep(.07,0.,.44-abs(f)-max(0.,v-.12)*.75)*body*(1.-head)*smoothstep(0.,.25,v)*.5;c=mix(c,lit+mix(vec3(.75,.85,1.),hue(h+.5),.35)*rim*all*.55,solid*fade);
  if(ph>.5){vec2 q=vec2(f-side,v-.95);float tw=.55+.45*sin(t*(1.+h*3.)+h*50.);c+=mix(vec3(1.),hue(h*3.),.45)*(.0075/(dot(q,q)+.006))*tw*fade*smoothstep(.62,.3,abs(v-.95))*smoothstep(.5,.3,abs(f))*(.35+.65*all+.25);}
  if(y<-1.2)break;}
 return c;}
float zig(float x,float k){return (no(vec2(x*2.6+k*7.,floor(t*14.)*.37+k))-.5)*.34+(no(vec2(x*9.,floor(t*20.)*.61+k))-.5)*.12+(no(vec2(x*27.,k*3.+floor(t*24.)))-.5)*.05;}
void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y*2./max(1.,R.x/R.y*.56);u=(gl_FragCoord.xy-.5*R)/R.y*2.;if(R.x<R.y)u*=.8;float all=(L[0]+L[1]+L[2]+L[3]+L[4])*.2;vec2 w=u;
 if(hit>0.){float r=length(u),b=(r-hit*2.6)/.18;w*=1.-.3*exp(-b*b)*exp(-hit*1.4);}w.y+=sin(fly*3.1416)*.1;w*=1.-fly*.1;
 float back=hit>0.?.75+.25*exp(-hit):1.-dark*.93;vec3 c=night(w,all)*back;
 vec3 O=vec3(1.,.42,.12),B=vec3(.2,.5,1.);
 if(hit<0.&&ch>0.){float e=ch*ch*ch;for(int i=0;i<2;i++){float g=i==0?-1.:1.;vec3 q=i==0?O:B;float tip=g*2.4*(1.-e),x=u.x;float y=u.y-zig(x,g+2.)*min(1.,abs(x)*1.6);float in_=smoothstep(-.02,.05,(x-tip)*g);c+=mix(q,vec3(1.),.45)*(.011/(abs(y)+.005)+.03/(abs(y)*2.4+.09))*in_*exp(-max(0.,(x-tip)*g)*.55)*1.2;vec2 d=u-vec2(tip,0.);c+=mix(q,vec3(1.),.35)*(.035/(dot(d,d)+.012))*(.35+e);c+=q*.16*e*smoothstep(2.4,0.,abs(u.x-tip));}}
 if(hit>0.){float r=length(u),a=atan(u.y,u.x),b=(r-hit*2.6)/(.05+hit*.06);vec3 s=mix(O,B,smoothstep(-.5,.5,u.x));c+=mix(s,vec3(1.),.45)*exp(-b*b)*exp(-hit*1.5)*1.5;c+=mix(s,vec3(1.),.6)*exp(-hit*3.4)*.75*smoothstep(0.,.05,hit);
  float ry=pow(.5+.5*sin(a*13.+t*.6),4.)*.8+pow(.5+.5*sin(a*21.-t*.8),6.)*.6;c+=s*ry*(.42/(r+.35))*smoothstep(0.,.5,hit)*(.55+.45*fb(vec2(a*3.,t*.5)));c+=s*.16/(r+.3)*smoothstep(0.,.3,hit);
  c*=mix(1.,.5+.5*smoothstep(.2,1.5,r),smoothstep(.1,.8,hit));for(int i=0;i<3;i++){float k=float(i);vec2 q=u*(5.+k*3.);q.y-=t*(1.+k*.6);q.x+=sin(q.y*.6+k*2.)*.6;vec2 id=floor(q),z=fract(q)-.5-(vec2(h2(id),h2(id+9.))-.5)*.6;c+=mix(s,vec3(1.,.85,.5),.5)*.011/(dot(z,z)*3.+.004)*step(.76,h2(id+k))*.6;}}
 c=c/(1.+c*.5)*1.25;c*=1.-smoothstep(1.1,2.3,length(u*vec2(.72,1.)))*.7;gl_FragColor=vec4(pow(max(c,0.),vec3(.92)),1.);}`;
  let el = null, gl = null, cv = null, U = {}, raf = 0, t0 = 0, playing = false, timers = [], done = null, scale = 1, n = 0, slow = 0, was = 0;
  function setup() {
    cv = document.createElement('canvas'); el.prepend(cv);
    try {
      gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!gl) throw 0; const P = gl.createProgram();
      for (const [k, s] of [[gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'], [gl.FRAGMENT_SHADER, FS]]) { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); gl.attachShader(P, o); }
      gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(P)); gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      for (const k of ['R', 't', 'fly', 'dark', 'ch', 'hit', 'L']) U[k] = gl.getUniformLocation(P, k); size();
    } catch (e) { if (e) console.warn('The trailer uses its simple version.', e.message ?? ''); gl = null; }
  }
  function size() { if (!gl) return; const w = Math.min(1100, innerWidth) * scale; cv.width = Math.max(160, Math.round(w)); cv.height = Math.max(90, Math.round(w * innerHeight / innerWidth)); gl.viewport(0, 0, cv.width, cv.height); }
  const ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  // s: seconds into the trailer, or below zero while it waits to be started
  function paint(s, clock) {
    if (!gl) return; gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.t, clock); gl.uniform1f(U.fly, ease((s - TL.fly) / (TL.dark - TL.fly + .3))); gl.uniform1f(U.dark, s < TL.hit ? ease((s - TL.dark) / .35) : 0); gl.uniform1f(U.ch, Math.max(0, Math.min(1, (s - TL.dark - .15) / (TL.hit - TL.dark - .15)))); gl.uniform1f(U.hit, s < 0 ? -9 : s - TL.hit);
    gl.uniform1fv(U.L, new Float32Array(TL.lamps.map(l => { const d = s - l; return s < 0 || d < 0 ? 0 : Math.min(1, d / .05) * (1 + .7 * Math.exp(-d * 5)); }))); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function frame(now) { raf = 0; if (!el) return; paint(playing ? (now - t0) / 1000 : -1, now / 1000 % 3600); if (n++ > 4) { slow += now - was; if (n % 16 === 0) { if (slow / 16 > 38 && scale > .35) { scale *= .7; size(); } slow = 0; } } was = now; if (!calm.matches) raf = requestAnimationFrame(frame); }
  function stop() { cancelAnimationFrame(raf); raf = 0; timers.forEach(clearTimeout); timers = []; playing = false; removeEventListener('keydown', keys, true); removeEventListener('resize', size); gl?.getExtension('WEBGL_lose_context')?.loseContext(); gl = null; el?.remove(); el = null; }
  function leave(now) { if (!el) return; const e = el, f = done; done = null; e.classList.add('gone'); if (now) Sound.cut(); f?.(); if (calm.matches) return stop(); removeEventListener('keydown', keys, true); setTimeout(() => { if (el === e) stop(); }, 620); }
  function keys(e) { if (!el || el.classList.contains('gone') || /^(F\d|Tab|Shift|Control|Alt|Meta)/.test(e.key)) return; e.preventDefault(); e.stopPropagation(); if (e.key === 'Escape' || playing) leave(true); else play(); }
  function open(waiting) {
    stop(); n = slow = 0; el = document.createElement('div'); el.className = 'trailer' + (waiting ? ' wait' : ''); el.innerHTML = `<div class="fit hello tt">${LOCKUP}</div>${SAY.map(s => `<p class="tline"><span>${Opening.words(s[2])}</span></p>`).join('')}${waiting ? '<div class="tgate"><button class="go" data-t="play">Start the show</button><small>Press any key or click. Turn your speakers up.</small></div>' : ''}<button class="skipit" data-t="skip">${waiting ? 'Skip to the game' : 'Skip'}</button><p class="tby">Creator: <b>CedTEKHub</b></p>`;
    document.body.append(el); setup(); el.addEventListener('click', e => { if (e.target.closest('[data-t=skip]') || playing) return leave(true); play(); }); addEventListener('keydown', keys, true); addEventListener('resize', size); raf = requestAnimationFrame(frame);
  }
  function play() {
    if (!el) open(false); el.classList.remove('wait'); el.querySelector('.tgate')?.remove(); el.querySelector('.skipit').textContent = 'Skip'; el.querySelector('.skipit').focus?.({ preventScroll: true }); document.activeElement?.blur?.();
    playing = true; const go = () => { if (!el || !playing) return; t0 = performance.now(); Sound.long('trailer', TL); if (calm.matches) { paint(TL.hit + 1.2, 12); el.classList.add('hit', 'word'); timers.push(setTimeout(leave, 2600)); return; }
      const lines = [...el.querySelectorAll('.tline')]; SAY.forEach(([a, b], i) => timers.push(setTimeout(() => lines[i].classList.add('on'), a * 1000), setTimeout(() => lines[i].classList.add('off'), b * 1000 - 180)));
      TL.lamps.forEach((l, i) => timers.push(setTimeout(() => jolt(5 + i), l * 1000))); timers.push(setTimeout(() => { el.classList.add('hit'); jolt(26); }, TL.hit * 1000), setTimeout(() => { el.classList.add('word'); jolt(20); Fx.burst([innerWidth / 2, innerHeight * .5], { n: 150, v: 1300, col: ['#ff9f1c', '#fff', '#5aa2ff', '#ffe14d'] }); }, TL.word * 1000), setTimeout(leave, TL.end * 1000)); };
    const w = Sound.warm(); w ? Promise.race([w, new Promise(r => setTimeout(r, 900))]).then(go) : go(); // the crowd takes a moment to gather
  }
  const jolt = p => el?.animate(Array.from({ length: 8 }, (_, i) => ({ transform: i % 7 ? `translate(${(Math.random() - .5) * p}px,${(Math.random() - .5) * p}px)` : 'none' })), { duration: 340 });
  return { wait(f) { done = f; open(true); }, play(f) { done = f; open(false); play(); }, on: () => !!el && !el.classList.contains('gone'), TL, _paint(s) { cancelAnimationFrame(raf); raf = 0; paint(s, s + 3); }, stop };
})();
