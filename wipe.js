'use strict';
// Moving from one screen to the next. The old screen stays on top as a copy, and is torn, sliced, flooded or curtained away, so the game itself never has to wait.
const Wipe = (() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), KIND = { lava: 0, slash: 1, gates: 2, curtain: 3 }, SECS = { lava: 1.75, slash: 1.05, gates: 1.5, curtain: 2.1, tear: 1.05, sweep: .85 };
  // k runs from 0 (nothing) through 1 (all covered, the old screen is taken away) to 2 (all open)
  const FS = `precision highp float;uniform vec2 R;uniform float t,k;uniform int S;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*no(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
vec3 hue(float h){return .5+.5*cos(6.2832*(h+vec3(0.,.33,.67)));}
vec4 lava(vec2 p,float a){float w=(fb(vec2(p.x*a*2.2,t*.7))-.5)*.34+sin(p.x*a*5.+t*3.)*.025;float hi=k*1.35-.18+w,lo=(k-1.)*1.4-.2+(fb(vec2(p.x*a*2.6+9.,t*.6))-.5)*.34;float d=min(hi-p.y,p.y-lo);
 vec2 q=vec2(p.x*a,p.y)*2.6-vec2(0.,t*1.5);float f=fb(q+fb(q*1.6+t*.4)*1.5),cr=smoothstep(.33,.52,f);vec3 c=mix(vec3(1.,.55,.08)*1.2,vec3(.16,.02,.01),cr);c=mix(c,vec3(1.,.92,.55),smoothstep(.3,.16,f)*.8);c+=vec3(1.,.35,.05)*(.03/(abs(d)+.03));float al=smoothstep(0.,.012,d);float g=.022/(abs(d)+.022);return vec4(c*al+vec3(1.,.4,.08)*g*(1.-al)*.9,max(al,g*.8*(1.-al)));}
vec4 slash(vec2 p,float a){float x=p.x*a+p.y*.55-.27*1.;x/=a;float b=floor(p.y*7.+p.x*a*-.0),n=mod(b,2.);float z=n<.5?p.x+p.y*.18:1.-p.x+p.y*.18;float dl=h2(vec2(b,3.))*.28;float hi=(k*1.28-dl)*1.35,lo=((k-1.)*1.28-dl*.8)*1.45;float d=min(hi-z,z-lo);
 vec2 q=vec2(p.x*a*30.+p.y*6.,p.y*3.+t*7.);vec3 c=mix(vec3(.03,.03,.12),vec3(.12,.06,.32),p.y);c+=vec3(.45,.65,1.)*smoothstep(.82,1.,no(q))*.5;vec3 e=n<.5?vec3(1.,.2,.62):vec3(.15,.75,1.);float row=abs(fract(p.y*7.)-.5);c+=e*smoothstep(.44,.5,row)*.9;float al=smoothstep(0.,.004,d),g=.012/(abs(d)+.008);c+=e*g*1.4;return vec4(c*al+e*g*(1.-al),max(al,min(1.,g)*(1.-al)));}
vec4 gates(vec2 p,float a){float c0=k<1.?1.-pow(1.-min(1.,k*1.12),3.):1.-pow(max(0.,k-1.08)/.92,2.2);float x=abs(p.x-.5)*2.,e=1.-c0,d=x-e;float l=(x-e)*a*.5;vec2 q=vec2(l*3.2,p.y*4.);vec2 f=abs(fract(q)-.5);float pan=smoothstep(.49,.46,max(f.x,f.y));vec3 c=mix(vec3(.05,.055,.13),vec3(.15,.16,.32),p.y*.6+.4*no(vec2(l*2.,p.y*60.)))*(.55+.45*pan);c+=vec3(.55,.7,1.)*smoothstep(.02,.0,abs(max(f.x,f.y)-.465))*.22;c+=vec3(.6)*smoothstep(.05,.02,length(f-.42))*.5;
 c+=hue(p.y*.5+t*.25+.5)*(.016/(abs(l-.05)+.008))*.8+hue(p.y*.5+t*.25)*(.006/(abs(l-.5)+.006))*.5;float seam=exp(-abs(k-1.)*7.);c+=mix(hue(p.y*.6+t*.3+.4),vec3(1.),.5)*seam*(.05/(l+.03));float al=smoothstep(0.,.003,d);float g=.014/(abs(d)*a+.014)*(1.-al)*(.3+c0);return vec4(c*al+hue(p.y*.5+t*.25+.5)*g,max(al,g));}
vec4 curtain(vec2 p,float a){float c0=k<1.?1.-pow(1.-min(1.,k*1.15),2.5):1.-pow(smoothstep(1.15,2.,k),1.5);float sway=sin(p.y*5.+t*3.5)*.012*(1.-c0)+(1.-p.y)*(1.-p.y)*.06*sin(c0*3.1416);float x=abs(p.x-.5)*2.+sway,e=1.-c0*1.04,d=x-e;float w=max(.12,1.-e),fo=(x-e)/w*9.;float s=.5+.5*sin(fo*6.2832+sin(p.y*3.+fo)*.35);s=pow(s,1.3);vec3 c=mix(vec3(.12,.0,.03),vec3(.78,.05,.12),s);c+=vec3(1.,.45,.4)*pow(s,9.)*.35;c*=.55+.55*p.y+.25*no(vec2(fo*8.,p.y*90.));
 float hem=smoothstep(.055,.05,p.y+.012*s);c=mix(c,mix(vec3(.5,.24,.02),vec3(1.,.82,.35),s)*(.8+.3*step(.5,fract(fo*8.))),hem);float tr=smoothstep(.022,.017,abs(d-.012));c=mix(c,vec3(1.,.8,.35)*(.6+.5*sin(p.y*160.)),tr*.9);float al=smoothstep(0.,.004,d);return vec4(c*al,al);}
void main(){vec2 p=gl_FragCoord.xy/R;float a=R.x/R.y;vec4 c=S==0?lava(p,a):S==1?slash(p,a):S==2?gates(p,a):curtain(p,a);c=clamp(c,0.,1.);gl_FragColor=vec4(min(c.rgb,vec3(c.a)),c.a);}`;
  let gl, cv, U = {}, failed = false, run = null, raf = 0;
  // The graphics chip needs up to a second to prepare the effect. warm() does that in the background, long before it is needed, so nothing freezes.
  let made = null;
  function begin() {
    if (gl || failed || made) return; cv = document.createElement('canvas'); cv.className = 'wipe'; cv.setAttribute('aria-hidden', 'true');
    try {
      const g = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!g) throw 0; const P = g.createProgram(), parts = [[g.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'], [g.FRAGMENT_SHADER, FS]].map(([k, s]) => { const o = g.createShader(k); g.shaderSource(o, s); g.compileShader(o); g.attachShader(P, o); return o; });
      g.linkProgram(P); made = { g, P, parts, ext: g.getExtension('KHR_parallel_shader_compile') };
    } catch (e) { if (e) console.warn('Screen changes use their simple version.', e.message ?? ''); failed = true; }
  }
  function setup() {
    if (gl || failed) return !!gl; begin(); if (!made) return false; const { g, P, parts } = made; made = null;
    try {
      if (!g.getProgramParameter(P, g.LINK_STATUS)) throw new Error(parts.map(o => g.getShaderInfoLog(o)).join(' ') || g.getProgramInfoLog(P) || 'The graphics stopped.'); gl = g; gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      for (const n of ['R', 't', 'k', 'S']) U[n] = gl.getUniformLocation(P, n);
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; failed = true; end(); });
    } catch (e) { console.warn('Screen changes use their simple version.', e.message ?? ''); gl = null; failed = true; }
    return !!gl;
  }
  function warm() {
    if (gl || failed || made) return; begin(); const look = () => { if (!made) return; if (made.ext && !made.g.getProgramParameter(made.P, made.ext.COMPLETION_STATUS_KHR)) return void setTimeout(look, 60); if (made.ext && setup()) { cv.width = 16; cv.height = 9; gl.viewport(0, 0, 16, 9); gl.uniform2f(U.R, 16, 9); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.flush(); } }; look();
  }
  // A still copy of the screen that is leaving, with the world behind it.
  function copy() {
    const g = document.createElement('div'); g.className = 'leaving'; g.setAttribute('aria-hidden', 'true'); g.inert = true; const back = Arena.snap(), a = document.querySelector('#app').cloneNode(true); a.className = 'main'; for (const e of [a, ...a.querySelectorAll('[id]:not(svg *)')]) if (e.id !== 'grp') e.removeAttribute('id'); a.querySelectorAll('audio,.crack').forEach(e => e.remove());
    if (back) g.append(back); g.append(a); return g;
  }
  function end() { cancelAnimationFrame(raf); raf = 0; if (!run) return; run.timers.forEach(clearTimeout); run.ghosts.forEach(g => g.remove()); run.wall?.remove(); run = null; cv?.remove(); }
  function paint(now) {
    raf = 0; const o = run; if (!o || !gl) return; const s = (now - o.t0) / 1000 / o.secs, m = o.kind === 'curtain' ? .3 : o.kind === 'gates' ? .42 : .5; if (s >= 1) return end(); const k = s < m ? s / m : 1 + (s - m) / (1 - m); if (k >= 1 && o.ghosts.length) { o.ghosts.forEach(g => g.remove()); o.ghosts = []; }
    draw(o.kind, k, (now - o.t0) / 1000 + 3); raf = requestAnimationFrame(paint);
  }
  function draw(kind, k, t) { gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.t, t); gl.uniform1f(U.k, k); gl.uniform1i(U.S, KIND[kind]); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  // Call this just before the new screen is drawn.
  function go(kind, sound = true) {
    end(); const app = document.querySelector('#app'); if (!app.firstElementChild || document.hidden) return; if (sound) Sound.play(kind); const secs = SECS[kind]; if (KIND[kind] !== undefined && !calm.matches && !setup()) kind = 'sweep'; const g = copy(), o = run = { kind, secs, t0: performance.now(), ghosts: [g], timers: [], wall: null };
    app.after(g); g.querySelector('.main').scrollTop = app.scrollTop; o.timers.push(setTimeout(end, (calm.matches ? .4 : secs) * 1000 + 150));
    if (calm.matches) { g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: 'forwards' }); return; }
    if (kind in KIND) { cv.width = Math.min(1100, innerWidth); cv.height = Math.round(cv.width * innerHeight / innerWidth); gl.viewport(0, 0, cv.width, cv.height); document.body.append(cv); draw(kind, 0, 3); raf = requestAnimationFrame(paint); return; }
    if (kind === 'sweep') { const w = document.createElement('div'); w.className = 'wall'; document.body.append(w); o.wall = w; const t = { duration: secs * 1000, easing: 'cubic-bezier(.5,0,.25,1)', fill: 'forwards' }; w.animate([{ transform: 'translateX(-60vw) skewX(-12deg)' }, { transform: 'translateX(130vw) skewX(-12deg)' }], t); const s = 21.3 * innerHeight / innerWidth / 2; g.animate([{ clipPath: `polygon(${-30 + s}% 0,130% 0,130% 100%,${-30 - s}% 100%)` }, { clipPath: `polygon(${160 + s}% 0,161% 0,161% 100%,${160 - s}% 100%)` }], t); return; }
    // Lightning runs down the middle, and the two halves fall away from it.
    const r = g.cloneNode(true), c = g.querySelector('canvas'); if (c) r.querySelector('canvas').getContext('2d').drawImage(c, 0, 0); g.after(r); o.ghosts.push(r); let x = 50; const J = Array.from({ length: 13 }, (_, i) => { x += (Math.random() - .5) * 9 + (50 - x) * .25; return [x, i / 12 * 100]; }), P = J.map(p => `${p[0].toFixed(1)}% ${p[1].toFixed(1)}%`);
    g.style.clipPath = `polygon(0 0,${P.join(',')},0 100%)`; r.style.clipPath = `polygon(100% 0,${P.join(',')},100% 100%)`; Fx.line(J.map(p => [p[0] / 100 * innerWidth, p[1] / 100 * innerHeight])); Fx.shake(true);
    for (const [e, d] of [[g, -1], [r, 1]]) e.animate([{ transform: 'none' }, { transform: `translateX(${d * .8}vw)`, offset: .2, easing: 'cubic-bezier(.6,0,.9,.4)' }, { transform: `translate(${d * 62}vw,14vh) rotate(${d * 13}deg)` }], { duration: secs * 1000, fill: 'forwards' });
  }
  return { go, warm, end, kinds: Object.keys(SECS), busy: () => !!run, _still(kind, k) { setup(); cv.width = Math.min(1100, innerWidth); cv.height = Math.round(cv.width * innerHeight / innerWidth); gl.viewport(0, 0, cv.width, cv.height); document.body.append(cv); draw(kind, k, 3 + k); } };
})();
