'use strict';
// The living world behind every screen: a stadium, a storm city, a volcano, and a golden hall for the champions.
// It heats up as the clock runs down. Lightning swells and fades slowly and never strobes, so it's safe for people sensitive to flashing.
// On a slow computer it draws less, then turns off the frosted glass, and in the end holds still.
const Arena = (() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), phone = document.documentElement.classList.contains('isphone'), NAMES = ['stadium', 'city', 'volcano', 'hall'];
  const FS = `precision highp float;uniform vec2 R;uniform float t,heat,mixr,dim;uniform int S,P;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*no(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
vec3 hue(float h){return .5+.5*cos(6.2832*(h+vec3(0.,.33,.67)));}
float beam(vec2 u,vec2 o,float a,float w){vec2 q=u-o;float g=abs(atan(q.x,-q.y)-a);return smoothstep(w,0.,g)*smoothstep(3.,.1,length(q));}
// a stadium at night: tiers of people with lights in their hands, screens around the ring, and a neon court
vec3 stadium(vec2 u,float e){float H=-.2;vec3 A=mix(vec3(.05,.75,.95),vec3(1.,.35,.2),e),B=mix(vec3(.5,.18,1.),vec3(1.,.1,.4),e);vec3 c=vec3(0);
 if(u.y>H){float y=(u.y-H)-u.x*u.x*.07;float top=.74;
  c=mix(vec3(.05,.03,.17),vec3(.01,.01,.05),smoothstep(top,1.25,y));
  if(y<top&&y>0.){float r=y*24.,row=floor(r),x=u.x*(1.-y*.22)*30.+h2(vec2(row,1.))*9.;vec2 id=vec2(floor(x),row),f=vec2(fract(x),fract(r))-.5;float h=h2(id);float wv=smoothstep(.75,1.,sin(u.x*2.2-t*(1.+e*2.)+h*.5));f.y-=wv*.16*(.4+e);
   float body=smoothstep(.42,.2,length(f*vec2(1.,.9)+vec2(0,.12)));c=mix(vec3(.035,.02,.1),mix(B,A,h)*.2+.02,body)*(.55+.5*sin(y*9.));
   float tw=smoothstep(.86,1.,h2(id+7.))*(.35+.65*pow(.5+.5*sin(t*(.8+h*1.6)+h*40.),3.));c+=mix(vec3(1),hue(h),.5)*tw*smoothstep(.2,0.,length(f-vec2(.1,.2)))*1.5*(.7+e);c+=mix(A,B,h)*wv*body*.35;}
  for(int i=0;i<2;i++){float k=float(i),yy=y-(k<.5?.02:.41),b=smoothstep(.022,.016,abs(yy));float s=fract(u.x*.45+t*.05*(k<.5?1.:-1.));float seg=step(.14,fract(u.x*7.+t*.5*(k<.5?1.:-1.)));c=mix(c,hue(s*.7+.45+e*.4)*(.35+.6*seg),b);c+=hue(s*.7+.45+e*.4)*.0032/(abs(yy)+.02);}
  c+=vec3(.8,.9,1.)*smoothstep(.02,.0,abs(y-top))*.5;float lx=fract(u.x*2.5)-.5;c+=vec3(.9,.95,1.)*.0022/(dot(vec2(lx/2.5,y-top-.03),vec2(lx/2.5,y-top-.03))+.0016);
 }else{float d=H-u.y;vec2 p=vec2(u.x/(d+.05),1./(d+.05));float g=min(abs(fract(p.x*1.4+.5)-.5)/1.4,abs(fract(p.y*.9-t*(.12+e*.4))-.5)/.9*.6);float w=.012+.004*p.y;c=mix(vec3(.03,.015,.1),B*.16,exp(-d*3.));c+=mix(A,B,clamp(d*1.1,0.,1.))*(w*.5/(g+w*.55))*.4*smoothstep(0.,.14,d);
  float rr=length(vec2(p.x,(p.y-1.75)*.8));c+=A*.02/(abs(rr-.92)+.022)*.9+B*.012/(abs(rr-1.12-.03*sin(t*2.))+.02);c+=hue(u.x*.3+.5)*exp(-d*9.)*.3;}
 for(int i=0;i<5;i++){float k=float(i),x=(k-2.)*.72;c+=mix(mix(A,vec3(1),.45),B,h2(vec2(k,3.)))*beam(u,vec2(x,1.15),sin(t*(.32+k*.07)*(1.+e)+k*1.9)*.62,.085)*(.2+e*.16);}return c;}
// a city in a storm: towers with lit windows, rain, slow lightning, and a wet street that mirrors it all
vec3 towers(vec2 u,float e,float fl){vec3 sky=mix(vec3(.13,.07,.36),vec3(.015,.02,.09),smoothstep(-.1,1.,u.y));float cl=fb(u*vec2(1.3,2.4)+vec2(t*.05,0.));sky=mix(sky,mix(vec3(.24,.15,.52),vec3(.6,.14,.32),e),cl*cl*smoothstep(-.1,.6,u.y)*.9);
 sky+=vec3(.6,.7,1.)*fl*cl*1.3;float bx=.55*sin(floor(t/7.)*2.4),py=u.y*2.2,wob=bx+(no(vec2(py*1.4,floor(t/7.)))-.5)*.7+(no(vec2(py*6.,3.))-.5)*.16+(no(vec2(py*19.,5.))-.5)*.05;sky+=vec3(.75,.85,1.)*(.006/(abs(u.x-wob)+.004)+.03/(abs(u.x-wob)+.12))*fl*step(0.,u.y);vec3 c=sky;
 for(int l=0;l<3;l++){float k=float(l),n=3.2-k*.75,x=u.x*n+k*7.3+t*.012*(k+1.),id=floor(x),f=fract(x),h=h2(vec2(id,k+2.)),w=.06+.1*h2(vec2(id,9.));float ht=(.72-k*.2)*(.35+h*.95);
  if(u.y<ht&&f>w&&f<1.-w){vec3 base=mix(vec3(.10,.07,.26),vec3(.025,.02,.08),k/2.)*(1.+fl*.8);float ed=min(f-w,1.-w-f);base+=mix(vec3(.2,.5,1.),vec3(1.,.2,.6),h)*smoothstep(.035,0.,ed)*.35;
   vec2 q=vec2((f-w)/(1.-2.*w)*(6.+floor(h*4.)),u.y*(26.-k*5.));vec2 wi=floor(q),wf=abs(fract(q)-.5);float on=step(.56-e*.14,h2(wi+id*13.+k*5.))*(.75+.25*sin(t*.7+h2(wi)*40.));base+=mix(mix(vec3(1.,.72,.3),vec3(.3,.85,1.),h2(vec2(id,4.))),vec3(1.,.3,.5),step(.86,h2(wi+3.)))*on*step(wf.x,.3)*step(wf.y,.27)*(.3+k*.2);
   if(h>.62)base+=hue(h*3.)*smoothstep(.016,.004,abs(u.y-ht+.03))*1.1;c=base;}
  c+=mix(vec3(.2,.16,.6),vec3(.6,.1,.4),e)*exp(-abs(u.y)*7.)*.13;}return c;}
vec3 city(vec2 u,float e){float H=-.34,ph=fract(t/7.)*7.;float fl=smoothstep(0.,.12,ph)*exp(-ph*1.5)*(.5+e*.5);vec3 c;if(u.y>H)c=towers(u-vec2(0,H),e,fl);else{float d=H-u.y;float rip=(no(vec2(u.x*7./(d+.25),d*36.-t*1.4))-.5)*(.05+d*.22);c=towers(vec2(u.x+rip,d*1.15+rip*.5),e,fl)*vec3(.62,.6,.78)*(1.-d*.65);float ln=abs(u.x)/(d+.04);c+=mix(vec3(.15,.6,1.),vec3(1.,.25,.4),e)*.014/(abs(ln-1.25)+.03)*smoothstep(0.,.2,d);}
 vec2 r=vec2(u.x*46.+u.y*7.,u.y*2.4+t*(7.+e*4.));float rn=smoothstep(.86,1.,no(r))*.5+smoothstep(.88,1.,no(r*vec2(1.9,.8)+9.))*.3;return c+vec3(.5,.62,1.)*rn*.28;}
// a volcano: a burning crater, rivers of lava down the slope, and a molten lake
vec3 volcano(vec2 u,float e){float H=-.4;vec3 hot=vec3(1.,.36,.05),deep=vec3(.8,.04,.08);vec3 c;vec2 v=u-vec2(0,H);
 if(v.y>0.){float s=fb(vec2(u.x*1.2+t*.03,u.y*1.5-t*.12)+fb(u*2.2-vec2(0,t*.16))*.9);float d=length((u-vec2(0.,.42))*vec2(1.,.85));c=mix(vec3(.05,.01,.05),vec3(.34,.05,.07),s*s*1.6)+hot*exp(-d*2.3)*(.42+e*.45)*(.6+s*.7);
  float pl=smoothstep(.16+.25*max(0.,u.y-.4),0.,abs(u.x+(no(vec2(u.y*3.-t*1.2,2.))-.5)*.2))*smoothstep(.2,.32,u.y)*smoothstep(1.25,.35,u.y);c+=mix(deep,vec3(1.,.7,.25),pl)*pl*(.45+e*.75)*(.4+.9*no(vec2(u.x*9.,u.y*5.-t*3.4)));
  for(int l=0;l<2;l++){float k=float(l);float r=k<.5?.8-abs(u.x)*.86+(no(vec2(u.x*5.,1.))-.5)*.12+(no(vec2(u.x*17.,4.))-.5)*.05-smoothstep(.17,.0,abs(u.x))*.1:.14+.3*smoothstep(.55,1.7,abs(u.x))+(no(vec2(u.x*3.4,8.))-.5)*.24+(no(vec2(u.x*13.,8.))-.5)*.07;
   if(v.y<r){float rock=fb(u*vec2(5.,8.)+k*9.);vec3 b=mix(vec3(.10,.03,.06),vec3(.03,.01,.03),k)*(.5+rock);if(k<.5){float x=u.x,riv=9.;for(int j=0;j<3;j++){float m=float(j)-1.;float cx=m*(.8-v.y)*.62+(no(vec2(v.y*7.,m*3.+5.))-.5)*.17*(1.-v.y);riv=min(riv,abs(x-cx)/(1.15-v.y));}float fl=no(vec2(u.x*16.,v.y*11.+t*1.5));b+=mix(deep,vec3(1.,.72,.22),fl)*smoothstep(.034,.008,riv)*(.8+e*.6)+hot*.0045/(riv+.02)*(.7+e);}
    b+=hot*smoothstep(.03,0.,r-v.y)*(k<.5?.4*exp(-abs(u.x)*2.5):.14);b+=hot*exp(-v.y*8.)*.25;c=b;}}
 }else{float d=-v.y;vec2 p=vec2(u.x/(d+.12),1./(d+.12));float f=fb(p*vec2(1.5,1.)+vec2(0.,t*.12)+fb(p*1.3-t*.09)*1.3);float cr=smoothstep(.5,.62-e*.03,f);c=mix(mix(deep,vec3(1.,.66,.2),smoothstep(.4,.2,f)),vec3(.07,.015,.03),cr)*(.6+e*.45);c+=hot*exp(-d*10.)*.5;}
 for(int i=0;i<3;i++){float k=float(i);vec2 q=u*(4.5+k*3.);q.y-=t*(.7+k*.35)*(1.+e);q.x+=sin(q.y*.6+k*2.)*.6;vec2 id=floor(q),z=fract(q)-.5-(vec2(h2(id),h2(id+9.))-.5)*.6;c+=vec3(1.,.55,.18)*.006/(dot(z,z)*3.+.003)*step(.76,h2(id+k))*(.45+e*.4);}return c;}
// the hall of champions: gold pillars, slow rays, drifting gold dust and a polished floor
vec3 hallw(vec2 u,float e){float r=length(u-vec2(0.,.15)),a=atan(u.y-.15,u.x);vec3 c=mix(vec3(.2,.015,.05),vec3(.03,.003,.05),smoothstep(.1,1.4,r));float w=pow(.5+.5*sin(a*12.+t*.14),3.)*.6+pow(.5+.5*sin(a*19.-t*.2),5.)*.5;c+=vec3(1.,.46,.06)*w*.4/(r+.45)*smoothstep(.02,.4,r);c+=vec3(1.,.7,.3)*.035/(abs(r-.72)+.05)*.5+vec3(1.,.45,.08)*.085/(r+.22);
 for(int i=0;i<3;i++){float k=float(i),x=abs(u.x)-(.92+k*.42),w2=.1-k*.012;if(abs(x)<w2){float s=x/w2;float fl=.72+.28*cos(s*22.);c=mix(vec3(.3,.09,.01),vec3(1.,.66,.18),pow(max(0.,1.-abs(s+.35)),1.6))*fl*(1.05-k*.24)*(.55+.45*smoothstep(-.6,.9,u.y));}float cp=smoothstep(.02,.012,abs(u.y-.86))*smoothstep(w2*1.4,w2*1.3,abs(x));c=mix(c,vec3(1.,.82,.42)*.8,cp);}
 float dr=.93+.05*sin(u.x*9.+sin(t*.3)*.3)+.1*cos(u.x*2.6);if(u.y>dr)c=mix(vec3(.45,.02,.12),vec3(.16,0.,.07),.5+.5*sin(u.x*42.));return c;}
vec3 hall(vec2 u,float e){float H=-.5;vec3 c;if(u.y>H)c=hallw(u,e);else{float d=H-u.y;c=hallw(vec2(u.x,H+d*1.5),e)*.42*(1.-d*.7);float p=1./(d+.12);c+=vec3(1.,.7,.3)*.006/(abs(fract(u.x*p*.9+.5)-.5)+.02)*.25*smoothstep(0.,.3,d);float w=.34+d*.55;c=mix(c,vec3(.62,.03,.15)*(.55+.5*no(vec2(u.x*20.,d*26.))),smoothstep(w,w-.02,abs(u.x))*.8);c+=vec3(1.,.75,.3)*smoothstep(.02,.0,abs(abs(u.x)-w))*.6;}
 for(int i=0;i<4;i++){float k=float(i),x=(k-1.5)*.95;c+=vec3(1.,.85,.55)*beam(u,vec2(x,1.25),-x*.55+sin(t*.35+k*1.7)*.2,.11)*.2;}for(int i=0;i<3;i++){float k=float(i);vec2 q=u*(4.+k*3.);q.y+=t*(.16+k*.09);q.x+=sin(q.y*.7+k)*.5;vec2 id=floor(q),z=fract(q)-.5-(vec2(h2(id),h2(id+9.))-.5)*.6;c+=vec3(1.,.8,.4)*.005/(dot(z,z)*3.+.003)*step(.72,h2(id+k))*max(0.,.4+.6*sin(t*1.3+h2(id)*30.));}return max(c,0.);}
vec3 at(int s,vec2 u){return s==0?stadium(u,heat):s==1?city(u,heat)*1.55:s==2?volcano(u,heat):hall(u,heat);}
void main(){vec2 q=gl_FragCoord.xy/R;vec2 u=(gl_FragCoord.xy-.5*R)/R.y*2.;if(R.x<R.y)u*=.8;u.x+=sin(t*.07)*.05;u*=1.-.03*heat*(.5+.5*sin(t*2.6));
 vec3 c;if(mixr<1.){float ed=q.x*.8+q.y*.35-mixr*1.35+.1;c=at(ed<0.?S:P,u);c+=vec3(1.,.85,.6)*.012/(abs(ed)+.02);}else c=at(S,u);
 c*=1.-smoothstep(.75,2.3,length(u*vec2(.8,1.)))*.6;c*=mix(1.,.5,dim);c=c/(1.+c*.35)*1.15;gl_FragColor=vec4(pow(max(c,0.),vec3(.88)),1.);}`;
  let gl, U = {}, raf = 0, last = 0, was = 0, slow = 0, n = 0, scale = 1, still = false, lite = false, scene = 0, prev = 0, swap = -9, heat = 0, want = 0, dim = 0, dimTo = 0, t0 = performance.now();
  const cv = document.createElement('canvas'); cv.className = 'arena'; cv.setAttribute('aria-hidden', 'true');
  function boot() {
    try {
      gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!gl) throw 0; const P = gl.createProgram();
      for (const [k, s] of [[gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'], [gl.FRAGMENT_SHADER, FS]]) { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); gl.attachShader(P, o); }
      gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(P)); gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      for (const k of ['R', 't', 'heat', 'mixr', 'dim', 'S', 'P']) U[k] = gl.getUniformLocation(P, k);
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; cancelAnimationFrame(raf); cv.remove(); document.body.classList.remove('has-arena'); });
      document.body.prepend(cv); document.body.classList.add('has-arena'); size(); wake();
    } catch (e) { if (e) console.warn('The arena uses its simple version.', e.message ?? ''); gl = null; }
  }
  function size() { if (!gl) return; const w = Math.min(phone ? 300 : 960, innerWidth) * scale; cv.width = Math.max(150, Math.round(w)); cv.height = Math.max(100, Math.round(w * innerHeight / innerWidth)); if (cv.height > cv.width * 2.2) cv.height = cv.width * 2.2; gl.viewport(0, 0, cv.width, cv.height); paint(performance.now()); }
  function paint(now) {
    if (!gl) return; const t = calm.matches ? 12 : (now - t0) / 1000; gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.t, t % 3600); gl.uniform1f(U.heat, heat); gl.uniform1f(U.dim, dim); gl.uniform1f(U.mixr, calm.matches || still ? 1 : Math.min(1, (now - swap) / 1100)); gl.uniform1i(U.S, scene); gl.uniform1i(U.P, prev); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  // Two steps down: fewer dots first, then plain glass instead of frosted, then a still picture.
  function easier() { if (scale > .55) { scale *= .72; size(); } else if (!lite) { lite = true; document.documentElement.classList.add('lite'); } else { still = true; heat = want; dim = dimTo; paint(performance.now()); } slow = n = 0; }
  function frame(now) {
    raf = 0; if (!gl || still || calm.matches || document.hidden) return; raf = requestAnimationFrame(frame);
    const gap = now - was; was = now; if (gap < 400) { slow += gap; n++; } if (n >= 60) { if (slow / n > 42) easier(); slow = n = 0; }
    if (now - last < (phone ? 62 : 30)) return; const d = Math.min(.2, (now - last) / 1000); last = now; heat += (want - heat) * Math.min(1, d * 1.6); dim += (dimTo - dim) * Math.min(1, d * 3);
    if (document.body.classList.contains('opening')) return; // the opening covers it
    paint(now);
  }
  function wake() { if (gl && !raf && !still && !calm.matches) { was = performance.now(); raf = requestAnimationFrame(frame); } }
  addEventListener('resize', size); document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); }); calm.addEventListener?.('change', () => { wake(); size(); });
  // which world, and how much it steps back so the words in front are easy to read
  function set(name, { quiet = 0 } = {}) { const i = NAMES.indexOf(name); dimTo = quiet; document.body.dataset.arena = name; if (i !== scene && i >= 0) { prev = scene; scene = i; swap = document.body.classList.contains('opening') ? -9e9 : performance.now(); } if (still || calm.matches) { dim = dimTo; heat = want; paint(performance.now()); } }
  if (document.documentElement.dataset.role !== 'key') boot(); // the teacher's answer window stays plain
  // a still picture of the world as it looks right now
  function snap() { if (!gl || document.body.classList.contains('opening')) return null; paint(performance.now()); const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; c.getContext('2d').drawImage(cv, 0, 0); return c; }
  return { set, snap, heat: v => { want = v; if (still || calm.matches) return; }, level: l => NAMES[Math.max(0, Math.min(2, l - 1))], state: () => ({ gl: !!gl, scene: NAMES[scene], scale, lite, still, heat }) };
})();
