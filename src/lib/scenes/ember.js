// The signature moment: silk ribbons of ember light that settle into a Himalayan ridgeline.
// progress 0 = ribbons, 1 = ridgeline.
const FS = `precision highp float;
uniform vec2 R; uniform float T, P; uniform vec2 M;
float h1(float n){ return fract(sin(n*127.1)*43758.5453); }
float jag(float x){ float i=floor(x), f=fract(x); return mix(h1(i),h1(i+1.),f)-.5; }
float tent(float x,float c,float h,float s){ return h-abs(x-c)*s; }
float ridge(float x){
  float y=-.05;
  y=max(y,tent(x,-1.10,.12,.30)); y=max(y,tent(x,-.80,.085,.34));
  y=max(y,tent(x,-.52,.15,.36));  y=max(y,tent(x,-.27,.165,.44));
  y=max(y,tent(x,-.06,.215,.52)); y=max(y,tent(x,.08,.285,.60));
  y=max(y,tent(x,.24,.225,.54));  y=max(y,tent(x,.50,.145,.38));
  y=max(y,tent(x,.80,.115,.32));  y=max(y,tent(x,1.14,.09,.30));
  y=max(y,-.02+.05*sin(x*3.7+1.)+.03*sin(x*8.3));
  return y+jag(x*11.)*.026+jag(x*27.+7.)*.013+jag(x*71.+3.)*.006;
}
float silk(float x,float i){
  float t=T*(.16+.03*i);
  float dir=mod(i,2.)<.5?1.:-1.;
  return .69+.02*i
    +(.15+.02*i)*sin(x*(1.55+.28*i)+i*1.9+t)
    +.055*sin(x*3.1-i*2.3-t*1.4)
    +dir*.15*x + (M.y-.5)*.03*(i+1.);
}
float settle(float i){ return smoothstep(.05+.06*i,.72+.05*i,P); }
float curve(float x,float i){
  float s=settle(i);
  if(s<=0.) return silk(x,i);
  float far=i<.5?0.:ridge(x*(.86-.07*i)+.37*i)*(.92-.13*i)+.37+.055*i;
  float main=i<.5?ridge(x)+.37:0.;
  float m=i<.5?main:far;
  return s>=1.?m:mix(silk(x,i),m,s);
}
void main(){
  vec2 uv=gl_FragCoord.xy/R;
  float asp=R.x/R.y;
  float x=(uv.x-.5)*2.*clamp(asp/1.7,.42,1.25);
  vec3 bg=vec3(.086,.075,.086), ember=vec3(1.,.427,.161), deep=vec3(.66,.10,.01), hot=vec3(1.,.66,.36);
  vec3 col=vec3(0.);
  // light behind the main peak, only once the mountain exists
  float sun=smoothstep(.45,1.,P);
  col+=ember*sun*.50*exp(-length(vec2((x-.10)*.8,(uv.y-.58)*1.7))*3.6);
  for(int k=4;k>=0;k--){
    float i=float(k), s=settle(i);
    float c=curve(x,i);
    float g=(curve(x+.03,i)-curve(x-.03,i))/.06;
    float dy=uv.y-c, d=dy/sqrt(1.+g*g*.35);
    float body=smoothstep(.002,-.002,dy);
    col*=1.-s*body*(i<.5?.97:.80);                       // mountains hide what is behind them
    float len=.10+.90*pow(.5+.5*sin(x*(1.5+.3*i)+i*2.4-T*.12),2.);
    // silk: a hot crest with light falling away on one side
    float w=.0042+.0008*i;
    float silkL=pow(w/(abs(d)+w),1.5);
    float sheet=d<0.?exp(d*(10.-.7*i)):exp(-d*46.);
    vec3 cloth=len*(deep*sheet*.95+ember*sheet*sheet*.95+hot*silkL*1.25);
    // rock: thin rim of light, faces catching the glow, haze between the ranges
    float dep=max(-dy,0.);
    float sx=x-(x-.08)*dep*1.9+dep*.9*jag(x*6.+i*3.);
    float slope=0., face=0.;
    if(s>0.&&dep>0.&&dep<.42){ slope=(ridge(sx+.012+i*.37)-ridge(sx-.012+i*.37))/.024;
      face=smoothstep(-.35,.75,slope)*(.45+.55*(jag(sx*46.+dep*22.)+.5)+.5*jag(sx*19.-dep*31.)); }
    float rimW=.0016;
    float rim=pow(rimW/(abs(d)+rimW),1.35)*(.35+.9*(jag(x*9.+i*5.)+.5));
    vec3 rock=i<.5
      ? hot*rim*1.15+ember*face*body*exp(-dep*12.)*.66+deep*body*exp(-dep*5.)*.16+ember*(1.-body)*exp(-dy*26.)*.20
      : ember*rim*(.62-.10*i)+deep*body*(.34-.055*i)*exp(-dep*4.)+ember*face*body*exp(-dep*12.)*.16;
    col+=mix(cloth,rock,s);
  }
  col=1.-exp(-col*1.35);
  col=vec3(col.r,pow(col.g,1.22),pow(col.b,1.7));
  float floorFade=mix(smoothstep(.0,.42,uv.y),smoothstep(-.15,.45,uv.y),P);
  col=bg*(1.-.35*(1.-P)*smoothstep(.2,.9,uv.y))+col*(1.-bg)*floorFade;
  col+=(h1(dot(gl_FragCoord.xy,vec2(.0129,.0782))+fract(T))-.5)/200.;
  gl_FragColor=vec4(col,1.);
}`;
/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ still?: boolean }} [options] still: draw the finished ridgeline once, without motion
 */
export function Ember(canvas, { still = false } = {}) {
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: still });
    if (!gl) { canvas.classList.add('no-gl'); return { set() {}, stop() {} }; }
    const off = new AbortController();
    const mk = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, mk(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(pr, n), uR = U('R'), uT = U('T'), uP = U('P'), uM = U('M');
    let target = still ? 1 : 0, p = target, my = .5, m = .5, on = true, raf = 0, q = 1, lt = 0, slow = 0, seen = 0;
    const size = () => { const d = Math.min(devicePixelRatio || 1, 1.5) * (innerWidth > 1600 ? .8 : 1);
      canvas.width = Math.round(canvas.clientWidth * d * q); canvas.height = Math.round(canvas.clientHeight * d * q);
      gl.viewport(0, 0, canvas.width, canvas.height); draw(performance.now()); };
    const draw = t => { gl.uniform2f(uR, canvas.width, canvas.height); gl.uniform1f(uT, still ? 4 : 4 + t / 1000);
      gl.uniform1f(uP, p); gl.uniform2f(uM, .5, m); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    // if frames run long, draw fewer pixels rather than stutter
    const pace = t => { const dt = t - lt; lt = t; if (dt > 100) return; seen++; slow += dt > 21 ? 1 : 0; if (seen === 40) { if (slow > 20 && q > .64) { q = Math.max(.64, q * .82); size(); } seen = slow = 0; } };
    const loop = t => { pace(t);  p += (target - p) * .12; m += (my - m) * .04; draw(t); raf = on ? requestAnimationFrame(loop) : 0; };
    const ro = new ResizeObserver(size); ro.observe(canvas); size();
    let io;
    if (!still) {
      if (matchMedia('(hover:hover) and (pointer:fine)').matches) addEventListener('pointermove', e => { my = 1 - e.clientY / innerHeight; }, { passive: true, signal: off.signal });
      io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop); if (!on) { cancelAnimationFrame(raf); raf = 0; } }); io.observe(canvas);
    }
    return {
      /** @param {number} v */
      set(v) { if (!still) target = Math.max(0, Math.min(1, v)); },
      stop() { on = false; cancelAnimationFrame(raf); ro.disconnect(); io?.disconnect(); off.abort(); },
    };
}
