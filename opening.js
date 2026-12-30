'use strict';
// The opening before every round: a taunt, a build-up, the hit, three counts, and then the scene bursts open onto the question.
// Six scenes take turns, and the showdown has its own. The light swells and fades but never strobes, so it's safe for people sensitive to flashing.
const Opening = (() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), SCENES = ['storm', 'warp', 'inferno', 'blackhole', 'crystal', 'neon', 'duel', 'throne'];
  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}', FS = `precision highp float;
uniform vec2 R;uniform float t,hit,out_,beat,seed;uniform int S;uniform vec3 A,B,C;
float h1(float n){return fract(sin(n*127.1+seed)*43758.5453);}float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*no(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
mat2 ro(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float bolt(vec2 u,float k){float y=u.y*2.2,x=(h1(k)-.5)*1.9*step(.5,k)+(no(vec2(y*1.3,k*9.))-.5)*.75+(no(vec2(y*6.,k*5.))-.5)*.2+(no(vec2(y*19.,k*3.))-.5)*.06;float d=abs(u.x-x);return .0075/(d+.003)+.05/(d*3.+.12);}
vec3 storm(vec2 u,float e){vec2 q=u*1.5;q.x+=t*.12;float f=fb(q+fb(q*1.7-t*.25)*1.5);vec3 c=mix(vec3(.01,.015,.05),mix(B*.55,A*.7,f),f*f*1.5)*f*(.55+e*.75);
 for(int i=0;i<4;i++){float k=float(i),b=k*.75+.55,g=t-b;float v=i==3?(hit>0.?exp(-hit*1.7):0.):(g>0.?exp(-g*4.5):0.);c+=(mix(C,vec3(1),.5)*bolt(u,i==3?.1:k+1.)*.7+B*f*.5)*v;}
 c+=mix(C,vec3(1),.5)*bolt(u,2.6)*.55*beat;float rn=no(vec2(u.x*70.+u.y*9.,u.y*3.+t*26.));return c+C*smoothstep(.83,1.,rn)*.16;}
vec3 warp(vec2 u,float e){float r=length(u),a=atan(u.y,u.x);vec3 c=vec3(0);float z=t*(.5+t*.16);for(int i=0;i<4;i++){float k=float(i),n=70.+k*46.,id=floor((a/6.2832+.5)*n),h=h2(vec2(id,k*7.+3.)),w=fract(h*9.+z*(.6+h));float d=abs(fract((a/6.2832+.5)*n)-.5);float s=w*w*1.9;c+=mix(mix(A,B,h),C,h*h)*smoothstep(.5,.05,d)*smoothstep(.34*w+.03,0.,abs(r-s))*w*1.7;}
 c+=mix(B,A,.5+.5*sin(a*3.+t))*fb(vec2(a*2.5,1.2/(r+.12)+t*2.4))*.55*smoothstep(0.,.8,r)*e;return c+C*.05/(r+.05)*e;}
vec3 inferno(vec2 u,float e){vec3 c=vec3(0);for(int s=0;s<2;s++){float g=s==0?1.:-1.;vec2 q=vec2(u.x*1.7+float(s)*7.,u.y*g+1.02);q.x+=sin(t+u.y*4.)*.06;float f=fb(vec2(q.x*2.1,q.y*1.5-t*1.9)+fb(q*3.-vec2(0,t*2.7))*.9),H=.35+e*1.15;f=clamp(f*1.6-q.y/H*.95,0.,1.);c+=mix(mix(vec3(0),A*.95,smoothstep(.02,.4,f)),mix(B,vec3(1.,.82,.36),smoothstep(.72,1.05,f)),smoothstep(.3,.8,f))*(s==0?1.:.75);}
 for(int i=0;i<3;i++){float k=float(i);vec2 q=u*(6.+k*3.);q.y-=t*(2.6+k);q.x+=sin(q.y*.7+k)*.5;vec2 id=floor(q);vec2 f=fract(q)-.5-(vec2(h2(id),h2(id+9.))-.5)*.6;c+=B*.012/(dot(f,f)*3.+.004)*step(.72,h2(id+k))*.55;}return c;}
vec3 hole(vec2 u,float e){float r=length(u*vec2(1.,1.25)),a=atan(u.y*1.25,u.x);float L=.24+.03*sin(t*2.)-.1*e*step(hit,0.)+beat*.05;float sw=a*2.+3.6/(r+.12)+t*(1.4+e*2.2);float f=fb(vec2(cos(sw),sin(sw))*1.6+vec2(log(r+.05)*3.2+t*1.6));
 vec3 c=mix(A,B,f)*pow(f,2.)*3.1*smoothstep(L*.9,L*1.7,r)*exp(-r*.95)*(0.7+e);c+=mix(C,vec3(1),.5)*(.014/(abs(r-L)+.007))*(.45+e*.5);c+=B*.09*exp(-abs(u.y+u.x*.12)*17.)*(.3+e)/(r+.25);float st=step(.994,h2(floor(ro(1./(r+.3)+t*.15)*u*74.)));return (c+st*.7*smoothstep(.4,1.,r))*smoothstep(L*.82,L*1.02,r);}
vec3 crystal(vec2 u,float e){u*=2.7-e*.6;u=ro(t*.09)*u;vec2 g=floor(u),f=fract(u);float d1=9.,d2=9.;vec2 id=g;vec2 mr=vec2(0);for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 o=vec2(float(i),float(j)),q=o+.5+.42*sin(t*(.6+e)+6.28*vec2(h2(g+o),h2(g+o+31.)))-f;float d=dot(q,q);if(d<d1){d2=d1;d1=d;id=g+o;mr=q;}else if(d<d2)d2=d;}
 float ed=sqrt(d2)-sqrt(d1),h=h2(id),fa=.5+.5*sin(h*40.+dot(mr,vec2(cos(h*20.),sin(h*20.)))*5.+t*2.2);vec3 c=mix(A*.18,mix(A,B,h),fa*fa)*(.3+e*.8);c+=mix(C,vec3(1),.45)*(.022/(ed+.018))*(.32+e*.9);return c+vec3(1)*pow(fa,16.)*.7*e;}
vec3 neon(vec2 u,float e){float s=t*.35;u=ro(s*.6)*u;float a=atan(u.y,u.x),n=1.0472;float m=cos(floor(.5+a/n)*n-a)*length(u);float z=1./(m+.03)+t*(2.2+t*.55);float id=floor(z),w=abs(fract(z)-.5);vec3 k=mix(A,B,.5+.5*sin(id*1.3));vec3 c=k*(.035/(w*m*1.4+.012))*smoothstep(0.,.25,m)*(.25+e*.65);float ra=abs(sin(a*3.+1.5708));c+=C*.012/(ra*m+.012)*(.25+.75*step(.5,fract(z*.5)))*e*smoothstep(.02,.5,m);return c*(.8+.2*h1(id))+C*.02/(m+.03)*e;}
vec3 duel(vec2 u,float e){float x=u.x+(no(vec2(u.y*4.,t*3.))-.5)*.16;float side=smoothstep(-.03,.03,x);vec2 q=vec2(abs(x)*1.5,u.y*1.6);float f=fb(vec2(q.x*1.8+t*(1.2+e*1.8),q.y+x)+fb(q*2.3+vec2(t*1.6,0.)));vec3 c=mix(A,B,side)*pow(f,1.7)*2.3*(.45+e*.8)*(.4+smoothstep(1.6,.1,abs(x)));float d=abs(u.x-(no(vec2(u.y*3.,t*6.))-.5)*.3-(no(vec2(u.y*13.,t*9.))-.5)*.09);return c+vec3(1.,.95,.85)*(.013/(d+.004))*(.3+e*.9)+C*.06/(d+.1)*e;}
vec3 throne(vec2 u,float e){vec2 p=u-vec2(0.,.1);float r=length(p),a=atan(p.y,p.x);vec2 d=vec2(cos(a),sin(a));float on=smoothstep(-.05,.25,hit),w=pow(.5+.5*sin(a*14.+t*.5),3.)*.75+pow(.5+.5*sin(a*22.-t*.85),6.)*.6;w*=.45+.9*no(d*3.5+t*.35);
 float f=fb(u*1.5+vec2(t*.1,-t*.32)+fb(u*2.1-t*.12)*1.2);vec3 c=mix(B*.35,A*.75,f)*f*f*(.35+e*.75);c+=mix(B,A,clamp(w,0.,1.))*w*(1.05/(r*.9+.42))*e*on;
 for(int i=0;i<4;i++){float k=float(i),x=(k-1.5)*.95;vec2 q=u-vec2(x,1.35);float g=atan(q.x,-q.y)-sin(t*(.7+k*.13)+k*2.1)*.55;c+=mix(C,A,.35)*smoothstep(.13,0.,abs(g))*(.42-.1*length(q))*(1.15-on*.75);}
 c+=C*.022/(abs(r-.86-.02*sin(t*2.6))+.03)*e*on;for(int i=0;i<3;i++){float k=float(i);vec2 q=u*(5.+k*3.);q.y-=t*(1.2+k*.7);q.x+=sin(q.y*.6+k*2.)*.6;vec2 id=floor(q),z=fract(q)-.5-(vec2(h2(id),h2(id+9.))-.5)*.6;c+=C*.011/(dot(z,z)*3.+.004)*step(.74,h2(id+k))*.6*(.3+e);}return c;}
void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y*2./max(1.,R.x/R.y*.62);float r=length(u);float e=hit<0.?smoothstep(-2.7,0.,hit)*.75:.62+.75*exp(-hit*2.3);e+=beat*.42;
 if(hit>0.){float w=hit*2.4,b=(r-w)/.16;u*=1.-.32*exp(-b*b)*exp(-hit*1.5);}else u*=1.+.4*pow(smoothstep(-.5,0.,hit),3.);u*=1.-beat*.07;
 vec3 c=S==0?storm(u,e):S==1?warp(u,e):S==2?inferno(u,e):S==3?hole(u,e):S==4?crystal(u,e):S==5?neon(u,e):S==6?duel(u,e):throne(u,e);
 if(hit>0.){float w=hit*2.4,b=(r-w)/(.05+hit*.05);c+=mix(C,vec3(1),.6)*exp(-b*b)*exp(-hit*1.8)*1.3;c+=mix(A,C,.5)*exp(-hit*3.6)*.26;}
 c*=mix(1.,.36+.64*smoothstep(.25,1.35,r),smoothstep(-.2,.7,hit));c*=smoothstep(0.,.5,t);c*=1.-smoothstep(1.4,2.6,r)*.7;c=c/(1.+c*.55)*1.25;c=pow(max(c,0.),vec3(.92));float al=1.;
 if(out_>0.){float j=(fb(vec2(atan(u.y,u.x)*2.6,seed+out_))-.5)*.55,k=r+j-out_*out_*3.4;al=smoothstep(0.,.05,k);c=c*(1.+out_)+mix(C,vec3(1),.5)*.05/(abs(k)+.025)*(1.-out_);al=max(al,clamp(.03/(abs(k)+.02),0.,1.)*(1.-out_));}
 gl_FragColor=vec4(min(c,1.)*al,al);}`;
  const PAL = [[[.08, .85, .62], [.12, .5, 1], [.75, 1, .92]], [[.62, .2, 1], [.1, .62, 1], [1, .82, .35]], [[1, .13, .2], [1, .5, .06], [1, .9, .5]]], DUEL = [[1, .28, .12], [.14, .48, 1], [1, .85, .5]], FIRE = [[1, .13, .02], [1, .5, .06], [1, .9, .5]];
  const GOLD = [[1, .6, .07], [1, .22, .04], [1, .92, .55]], HON = { say: [[.75, .1, .2], [.3, .05, .35], [1, .75, .45]], p3: [[1, .42, .14], [.6, .13, .06], [1, .78, .55]], p2: [[.5, .66, 1], [.26, .32, .62], [.95, .98, 1]], tease: [[.5, .05, .1], [.18, .02, .16], [1, .5, .3]], crown: GOLD };
  let gl, cv, U = {}, run = null, raf = 0, scale = 1, failed = false;
  // The graphics chip needs up to a second to prepare the effect. warm() does that in the background, long before it is needed, so nothing freezes.
  let made = null;
  function begin() {
    if (gl || failed || made) return; cv = document.createElement('canvas'); cv.className = 'opn'; cv.setAttribute('aria-hidden', 'true');
    try {
      const g = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' }); if (!g) throw 0; const P = g.createProgram(), parts = [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]].map(([k, s]) => { const o = g.createShader(k); g.shaderSource(o, s); g.compileShader(o); g.attachShader(P, o); return o; });
      g.linkProgram(P); made = { g, P, parts, ext: g.getExtension('KHR_parallel_shader_compile') };
    } catch (e) { if (e) console.warn('The opening uses its simple version.', e.message ?? ''); failed = true; }
  }
  function setup() {
    if (gl || failed) return !!gl; begin(); if (!made) return false; const { g, P, parts } = made; made = null;
    try {
      if (!g.getProgramParameter(P, g.LINK_STATUS)) throw new Error(parts.map(o => g.getShaderInfoLog(o)).join(' ') || g.getProgramInfoLog(P) || 'The graphics stopped.'); gl = g; gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      for (const n of ['R', 't', 'hit', 'out_', 'beat', 'seed', 'S', 'A', 'B', 'C']) U[n] = gl.getUniformLocation(P, n);
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; failed = true; cv.remove(); });
    } catch (e) { console.warn('The opening uses its simple version.', e.message ?? ''); gl = null; failed = true; }
    return !!gl;
  }
  function warm() {
    if (gl || failed || made) return; begin(); const look = () => { if (!made) return; if (made.ext && !made.g.getProgramParameter(made.P, made.ext.COMPLETION_STATUS_KHR)) return void setTimeout(look, 60); if (made.ext && setup()) { cv.width = 16; cv.height = 9; gl.viewport(0, 0, 16, 9); gl.uniform2f(U.R, 16, 9); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.flush(); } }; look();
  }
  function size() { const phone = document.documentElement.classList.contains('isphone'), w = Math.min(phone ? 420 : 1100, innerWidth) * scale; cv.width = Math.max(160, Math.round(w)); cv.height = Math.max(90, Math.round(w * innerHeight / innerWidth)); gl.viewport(0, 0, cv.width, cv.height); }
  function paint(t, out) {
    const o = run; if (o.tl) { const m = o.tl.filter(m => m.at <= t).at(-1) ?? o.tl[0]; o.hit = m.aim ?? m.at; o.pal = calm.matches ? m.pal : o.pal.map((c, i) => c.map((x, j) => x + (m.pal[i][j] - x) * .07)); }
    const last = o.counts.filter(c => c <= t).at(-1); gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.t, t); gl.uniform1f(U.hit, t - o.hit); gl.uniform1f(U.out_, out); gl.uniform1f(U.beat, last === undefined ? 0 : Math.exp(-(t - last) * 4.2) * Math.min(1, (t - last) * 14)); gl.uniform1f(U.seed, o.seed); gl.uniform1i(U.S, o.scene);
    ['A', 'B', 'C'].forEach((k, i) => gl.uniform3fv(U[k], o.pal[i])); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function frame(now) {
    raf = 0; const o = run; if (!o || !gl) return; const t = (now - o.t0) / 1000, out = o.leaving ? (now - o.leaving) / 950 : 0; if (out >= 1) return stop();
    paint(t, out); if (o.n++ > 4) { o.slow += now - o.was; if (o.n % 14 === 0) { if (o.slow / 14 > 36 && scale > .3) { scale *= .7; size(); } o.slow = 0; } } o.was = now; raf = requestAnimationFrame(frame);
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; run?.timers.forEach(clearTimeout); run = null; cv?.remove(); document.body.classList.remove('opening'); }
  // secs: how long it lasts. left: how much of that remains, for a screen that joins halfway.
  function start(root, { secs, left = secs, round = 0, level = 1, duel = false, step = () => {} }) {
    stop(); const past = Math.max(0, secs - left), k = secs / (duel ? 8.5 : 7), hit = (duel ? 1.9 : 2.7) * k, counts = (duel ? [5.8, 6.7, 7.6] : [4.3, 5.2, 6.1]).map(c => c * k), scene = duel ? 6 : round % 6;
    run = { t0: performance.now() - past * 1000, hit, counts, scene, pal: duel ? DUEL : scene === 2 && level > 1 ? FIRE : PAL[level - 1] ?? PAL[2], seed: (round * 3.7 + 1) % 10, timers: [], n: 0, slow: 0, was: 0, leaving: 0 };
    const marks = [[0, 'say'], [hit, 'hit'], ...counts.map((c, i) => [c, 'c' + (3 - i)])], set = (n, late) => { if (root.isConnected) { root.dataset.step = n; const e = root.querySelector('.cnt'); if (e && n[0] === 'c') { e.textContent = n[1]; e.getAnimations?.().forEach(a => { a.cancel(); a.play(); }); } step(n, late); } };
    set(marks.filter(m => m[0] <= past).at(-1)[1], past > .4); marks.filter(m => m[0] > past).forEach(([at, n]) => run.timers.push(setTimeout(set, (at - past) * 1000, n)));
    document.body.classList.add('opening'); if (!setup()) return; size(); document.body.append(cv); cv.classList.remove('front'); if (calm.matches) return paint(hit + 1.2, 0); raf = requestAnimationFrame(frame);
  }
  // The podium runs on one timetable, so the big screen and every phone reach each name together.
  function plan({ team, places }, hex) {
    const tl = [], put = (n, d, pal, aim) => { tl.push({ at: t, n, pal, ...(aim && { aim: t + d }) }); t += d; }; let t = 0; if (!places.length) return { tl, secs: 0 };
    put('say', 2.8, HON.say, true); if (team) { const k = hex.map(x => (x / 255) ** 2.2); put('team', 3.1, [k, k.map(x => x * .45), k.map(x => .55 + x * .45)]); }
    for (const p of places) if (p.pos > 1) put('p' + p.pos, 3, HON['p' + p.pos]); put('tease', 3.5, HON.tease, true); put('crown', 5.6, HON.crown); return { tl, secs: t };
  }
  function podium(root, { tl, secs }, since, step) {
    stop(); const past = Math.min(since, secs), tease = tl.find(m => m.n === 'tease').at; run = { t0: performance.now() - past * 1000, tl, hit: 0, pal: tl[0].pal, counts: [0, .85, 1.6, 2.25, 2.8].map(x => tease + x), scene: 7, seed: 3, timers: [], n: 0, slow: 0, was: 0, leaving: 0 };
    const set = (m, late) => { if (root.isConnected) { root.dataset.step = m.n; root.querySelectorAll('[data-b]').forEach(e => e.classList.toggle('on', e.dataset.b === m.n)); } step(m.n, late); if (gl && calm.matches && run) paint(m.at + 1.2, 0); };
    document.body.classList.add('opening'); if (setup()) { size(); document.body.append(cv); cv.classList.remove('front'); if (!calm.matches) raf = requestAnimationFrame(frame); }
    set(tl.filter(m => m.at <= past).at(-1), past > .6); tl.filter(m => m.at > past).forEach(m => run.timers.push(setTimeout(set, (m.at - past) * 1000, m))); run.timers.push(setTimeout(step, (secs - past) * 1000, 'done'));
  }
  // The scene tears open from the middle and the question is behind it.
  function leave() { if (!run) return false; if (!gl || calm.matches || document.hidden) { stop(); return true; } run.timers.forEach(clearTimeout); run.leaving = performance.now(); cv.classList.add('front'); document.body.classList.remove('opening'); if (!raf) raf = requestAnimationFrame(frame); return true; }
  addEventListener('resize', () => { if (run && gl) size(); });
  const words = s => s.split(' ').map((w, i) => `<i style="--i:${i}">${w}</i>`).join(' ');
  return { start, warm, plan, podium, leave, stop, words, SCENES, state: () => ({ on: !!run, scene: run && SCENES[run.scene], gl: !!gl, scale, frames: run?.n ?? 0 }) };
})();
