/* =====================================================================
   Hồ sen tỉnh thức. · scene.js
   Hồ sen vẽ trực tiếp bằng WebGL2, không cần thư viện ngoài.
   HoSen.create(canvas, {palette, flowers, pads, ...}) trả về một cảnh có
   thể chỉnh độ nở (bloom), mực nước dâng (dive) và gợn nước (ripple).
   Trình duyệt không hỗ trợ WebGL2 thì trả về null, trang dùng ảnh tĩnh.
   ===================================================================== */
window.HoSen = (function () {
  "use strict";

  var COMMON = `#version 300 es
  precision highp float;
  uniform vec3 uSky0,uSky1,uSunCol,uSunDir,uFog,uEye; uniform float uTime,uNight,uFogD;
  float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
  float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
  vec3 sky(vec3 d){
    float y=max(d.y,0.);
    vec3 c=mix(uSky0,uSky1,smoothstep(0.,.55,y));
    float s=max(dot(d,uSunDir),0.);
    c+=uSunCol*(pow(s,6.)*.12+pow(s,60.)*.35+smoothstep(.9988,.9995,s)*.6)*mix(1.,.6,uNight);
    float az=atan(d.x,-d.z);
    float h1=.035+.10*fbm(vec2(az*2.6+3.,1.)), h2=.012+.07*fbm(vec2(az*4.2+9.,4.));
    vec3 far=mix(uFog,uSky1,.38)*mix(vec3(.93,.96,.97),vec3(.72,.86,.92),uNight), near=mix(uFog,uSky1,.45)*mix(vec3(.84,.91,.90),vec3(.5,.7,.76),uNight);
    c=mix(c,mix(far,uFog,smoothstep(h1,0.,y)*.8),smoothstep(h1+.012,h1-.004,y)*.75);
    c=mix(c,mix(near,uFog,smoothstep(h2,0.,y)),smoothstep(h2+.008,h2-.003,y)*.8);
    if(uNight>.5){vec2 g=vec2(az*60.,d.y*70.);float st=h21(floor(g));vec2 f=fract(g)-.5;
      c+=step(.965,st)*smoothstep(.12,0.,length(f))*smoothstep(.12,.4,y)*(.35+.4*sin(uTime*1.3+st*90.));}
    return c;
  }
  vec3 soft(vec3 c){vec3 k=max(c-.84,0.);return min(c,vec3(.84))+.155*(1.-exp(-k/.155));}
  vec3 mist(vec3 c,float d){return soft(mix(c,uFog,1.-exp(-pow(d*uFogD,1.6))));}
  `;

  /* ---- cánh hoa, nhị ---- */
  var PETAL_V = COMMON.replace("precision highp float;", "precision highp float;precision highp int;") + `
  in vec2 aQ; in vec4 iA,iB,iC,iP,iT; in vec2 iS;
  uniform mat4 uVP; uniform float uBloom,uMirror;
  out vec2 vQ; out vec3 vN,vP,vTint; out vec4 vM; out float vPhi;
  float prof(float v){return (.30+.70*smoothstep(0.,.52,v))*pow(max(1.-pow(v,2.7),0.),.8);}
  vec3 surf(vec2 q,float b){
    float len=iA.y*(iA.w>.5?mix(.6,1.,b):1.),w=iA.z,th=mix(iB.x,iB.y,b)+sin(uTime*.7+iC.y*20.)*.012*b,c=mix(iB.z,iB.w,b);
    float a=th+c*q.y;
    float r=(cos(th)-cos(a))/c*len+iC.z*(iA.w>.5?mix(.25,1.,b):1.), y=(sin(a)-sin(th))/c*len;
    float ww=w*(iA.w>.5?1.:prof(q.y));
    float k=iA.w>.5?.2:mix(1.25,.72,b)*(1.-.35*q.y);
    float al=q.x*k, R=ww/k;
    float lat=R*sin(al), inn=R*(1.-cos(al))+(iA.w>.5?0.:q.x*q.x*sin(q.y*8.+iC.y*31.)*.012*b);
    r-=cos(a)*inn; y+=sin(a)*inn;
    float cs=cos(iA.x),sn=sin(iA.x);
    return vec3(r*cs-lat*sn,y,r*sn+lat*cs);
  }
  void main(){
    float B=clamp(uBloom*iS.x,0.,1.);
    float b=smoothstep(iC.x,iC.x+.62,B); if(iA.w>.5) b=smoothstep(.35,1.,B);
    vec2 q=aQ; float e=.03;
    vec2 qc=vec2(q.x*.98,clamp(q.y,.02,.96));
    vec3 p=surf(q,b),px=surf(qc+vec2(e,0),b)-surf(qc-vec2(e,0),b),py=surf(qc+vec2(0,e),b)-surf(qc-vec2(0,e),b);
    vec3 n=normalize(cross(py,px));
    float bob=sin(uTime*.55+iP.x*3.+iP.z)*.012;
    p=p*iP.w+iP.xyz+vec3(0,bob,0);
    vQ=q;vN=n;vP=p;vTint=iT.rgb;vM=vec4(iC.w,iT.w,iA.w,iC.y);vPhi=length(p.xz-iP.xz)/iP.w;
    if(uMirror>.5)p.y=-p.y;
    gl_Position=uVP*vec4(p,1.);
  }`;
  var PETAL_F = COMMON + `
  in vec2 vQ; in vec3 vN,vP,vTint; in vec4 vM; in float vPhi; uniform float uMirror; out vec4 o;
  void main(){
    if(uMirror>.5&&vP.y<0.)discard;
    vec3 V=normalize(uEye-vP),N=normalize(vN); if(dot(N,V)<0.)N=-N;
    float v=vQ.y,u=vQ.x; vec3 col; float sss=.8;
    if(vM.z>.5){ col=mix(vec3(.95,.80,.42),vec3(1.,.90,.55),smoothstep(.7,.8,v)); sss=.4; }
    else{
      vec3 base=vec3(1.,.955,.86),mid=mix(vec3(1.,.925,.925),vTint,.10),tip=vTint;
      float t=v+.16*u*u*v;
      col=mix(base,mid,smoothstep(.06,.50,t));
      col=mix(col,tip,pow(smoothstep(.34,1.12,t),1.25)*.95);
      float ln=abs(fract(u*(6.5)+.5)-.5)*2.;
      col=mix(col,col*mix(vec3(1.),tip,.55),smoothstep(.72,1.,ln)*.34*smoothstep(1.,.35,v)*smoothstep(0.,.2,v));
      col*=.97+.06*vn(vec2(u*9.,v*26.)+vM.w*40.);
    }
    vec3 L=uSunDir; float nl=dot(N,L);
    float dif=clamp(nl*.6+.4,0.,1.); float tr=pow(clamp(-nl*.75+.35,0.,1.),1.3);
    float ao=vM.z>.5?.85:mix(mix(.50,.72,vM.x),1.,smoothstep(.02,.5,v));
    vec3 amb=mix(uFog,uSky1,.35)*(.62+.2*N.y);
    vec3 c=col*(amb+uSunCol*dif*.62)*ao;
    c+=mix(col*col,col,.45)*uSunCol*tr*sss*.62*mix(.6,1.,ao);
    float fr=pow(1.-max(dot(N,V),0.),3.); c+=uSky0*fr*.12*mix(1.,.3,uNight);
    vec3 H=normalize(L+V); c+=uSunCol*pow(max(dot(N,H),0.),38.)*.10;
    if(vM.y>0.){ float g=exp(-vPhi*1.55)*vM.y; c+=(col*vec3(1.,.60,.30)*1.75+vec3(.32,.13,.03))*g; }
    c=mist(c,length(uEye-vP));
    o=vec4(c,1.);
  }`;

  /* ---- lá sen, đài sen ---- */
  var SOLID_V = COMMON + `
  in vec3 aP; in vec4 iP; in vec4 iR; uniform mat4 uVP; uniform float uMirror; out vec3 vP,vO; out float vK,vR;
  void main(){ vec3 p=aP; float cs=cos(iR.x),sn=sin(iR.x);
    if(iR.y<.5){float r=length(p.xz),a=atan(p.z,p.x); p.y+=.012+.05*pow(r,7.)+.012*r*sin(a*7.+iR.x*5.)+.006*sin(uTime*.8+a*2.+iP.x);}
    vO=aP; p.xz=mat2(cs,sn,-sn,cs)*p.xz; p=p*iP.w+iP.xyz; if(iR.y>.5)p.y+=sin(uTime*.55+iP.x*3.+iP.z)*.012;
    vP=p;vK=iR.y;vR=iR.z; if(uMirror>.5)p.y=-p.y; gl_Position=uVP*vec4(p,1.); }`;
  var SOLID_F = COMMON + `
  in vec3 vP,vO; in float vK,vR; uniform float uMirror; out vec4 o;
  void main(){
    if(uMirror>.5&&vP.y<0.)discard;
    vec3 V=normalize(uEye-vP),L=uSunDir,c; float r=length(vO.xz),a=atan(vO.z,vO.x);
    if(vK<.5){
      vec3 g=mix(vec3(.22,.41,.33),vec3(.42,.59,.38),smoothstep(0.,1.,r+.25*vn(vO.xz*3.+vR*9.)));
      g=mix(g,vec3(.24,.42,.36),vR*.4);
      float k=abs(fract(a/6.2832*19.)-.5)*2.; float vein=smoothstep(1.-.10/(r+.12),1.,k)*smoothstep(1.,.5,r);
      g=mix(g,vec3(.70,.78,.52),vein*.42); g=mix(g,vec3(.62,.40,.36),smoothstep(.955,1.,r)*.6);
      vec3 N=normalize(vec3(sin(a*7.)*.06,1.,cos(a*7.)*.06)+.10*vec3(vn(vO.xz*6.)-.5,0.,vn(vO.zx*6.+4.)-.5));
      vec3 H=normalize(L+V);
      c=g*(mix(uFog,uSky1,.3)*.62+uSunCol*(max(dot(N,L),0.)*.62+.12)); c+=uSunCol*pow(max(dot(N,H),0.),26.)*.30+mix(uSky0,uSky1,.4)*pow(1.-max(V.y,0.),3.)*.28;
      c*=mix(1.,.62,uNight*.6);
    }else{
      vec3 g=mix(vec3(.72,.66,.28),vec3(.93,.80,.42),smoothstep(.1,.24,vO.y));
      if(vO.y>.235){vec2 q=vO.xz*15.;q.x+=mod(floor(q.y),2.)*.5;float d=length(fract(q)-.5);g=mix(vec3(.52,.44,.16),g,smoothstep(.2,.32,d));}
      c=g*(uFog*.55+uSunCol*.55); c+=vec3(1.,.55,.2)*vR*.8;
    }
    o=vec4(mist(c,length(uEye-vP)),1.);
  }`;

  /* ---- mặt nước ---- */
  var WATER_V = COMMON + `in vec2 aQ; uniform mat4 uVP; out vec3 vP; void main(){vP=vec3(aQ.x*60.,0.,uEye.z+4.-(aQ.y*.5+.5)*70.);gl_Position=uVP*vec4(vP,1.);}`;
  var WATER_F = COMMON + `
  in vec3 vP; uniform sampler2D uRef; uniform vec2 uRes; uniform vec3 uDeep; uniform vec4 uRip[10]; uniform vec4 uLamp[12]; uniform vec3 uLampC[12]; uniform int uLamps; out vec4 o;
  void main(){
    vec2 p=vP.xz; float d=length(uEye-vP); vec2 g=vec2(0.); float t=uTime;
    float lod=1./(1.+d*.10);
    vec2 q=p*vec2(.9,1.8);
    g+=vec2(cos(q.x*2.1+t*.6+sin(q.y*1.3)),cos(q.y*2.4-t*.5+q.x))*.020;
    float e=.05,n0=vn(q*2.6+t*.22),nx=vn(q*2.6+vec2(e,0)+t*.22),ny=vn(q*2.6+vec2(0,e)+t*.22);
    g+=vec2(nx-n0,ny-n0)/e*.040;
    for(int i=0;i<10;i++){vec4 r=uRip[i]; if(r.w<=0.)continue; vec2 dv=p-r.xy; float l=length(dv)+1e-4,rad=r.z*.62; float x=(l-rad)*9.; g+=dv/l*cos(x)*exp(-x*x*.10)*r.w*exp(-r.z*.55)*.34;}
    g*=lod;
    vec3 N=normalize(vec3(-g.x,1.,-g.y)),V=normalize(uEye-vP); vec3 R=reflect(-V,N); R.y=abs(R.y);
    float F=mix(.30,1.,pow(1.-max(dot(V,N),0.),3.2));
    vec2 uv=gl_FragCoord.xy/uRes+vec2(g.x*.55,-abs(g.y)*.9-g.y*.4)*.55;
    vec4 rf=vec4(0.); for(int i=0;i<5;i++)rf+=texture(uRef,uv+vec2(0.,-float(i)*.0035)); rf/=5.;
    vec3 sk=sky(R); vec3 body=mix(uDeep,mix(uDeep,uSky1,.35),fbm(p*.5+t*.03)*.6);
    vec3 c=mix(body,sk,F*.86); float rk=mix(.50,.84,F); c=c*(1.-rf.a*rk)+rf.rgb*rk;
    c+=uSunCol*pow(max(dot(R,uSunDir),0.),240.)*.7;
    for(int i=0;i<12;i++){ if(i>=uLamps)break; vec4 l=uLamp[i]; vec2 dv=p-l.xy; dv.y*=dv.y>0.?.42:1.1; float s=exp(-dot(dv,dv)*2.1/(l.z*l.z)); c+=uLampC[i]*s*l.w*(.34+1.5*max(g.y*4.,0.)); }
    c=mist(c,d); o=vec4(c,1.);
  }`;

  var FULL_V = `#version 300 es
  in vec2 aQ; out vec2 vUv; void main(){vUv=aQ*.5+.5;gl_Position=vec4(aQ,.9999,1.);}`;
  var SKY_F = COMMON + `in vec2 vUv; uniform mat4 uIVP; out vec4 o; void main(){vec4 a=uIVP*vec4(vUv*2.-1.,1.,1.);o=vec4(soft(sky(normalize(a.xyz/a.w-uEye))),1.);}`;

  /* ---- quầng sáng đèn ---- */
  var HALO_V = COMMON + `in vec2 aQ; in vec4 iP; in vec4 iT; uniform mat4 uVP; uniform float uMirror,uAsp; out vec2 vQ; out vec4 vT;
  void main(){vec3 p=iP.xyz+vec3(0.,.28*iP.w,0.);if(uMirror>.5)p.y=-p.y;vec4 c=uVP*vec4(p,1.);c.xy+=aQ*vec2(1./uAsp,1.)*iP.w*3.4;gl_Position=c;vQ=aQ;vT=iT;}`;
  var HALO_F = COMMON + `in vec2 vQ; in vec4 vT; out vec4 o; void main(){float d=length(vQ);float a=pow(max(1.-d,0.),2.6)*.42+pow(max(1.-d*2.4,0.),2.)*.30;vec3 c=mix(vec3(1.,.66,.36),vT.rgb,.35)*a*vT.w;o=vec4(c*(.94+.06*sin(uTime*3.+vT.r*40.)),0.);}`;

  /* ---- mực nước dâng lên ống kính ---- */
  var DIVE_F = COMMON + `
  in vec2 vUv; uniform float uDive,uAsp,uStemX; uniform vec3 uD0,uD1,uD2; out vec4 o;
  void main(){
    float x=vUv.x*uAsp, t=uTime;
    float line=uDive*1.16-.08+(.016*sin(x*3.1+t*.9)+.009*sin(x*7.3-t*1.4)+.006*vn(vec2(x*6.,t*.6)))*(1.-smoothstep(.92,1.,uDive));
    float d=line-vUv.y; if(d<-.004){o=vec4(0.);return;}
    float dep=clamp(d/1.05,0.,1.);
    vec3 c=mix(uD0,uD1,smoothstep(0.,.55,dep)); c=mix(c,uD2,smoothstep(.45,1.,dep));
    float ray=0.; for(int i=0;i<3;i++){float f=float(i);ray+=pow(vn(vec2((x-(line-vUv.y)*(.22-.16*f))*(3.4+f*2.2)+f*7.,t*.16+f*3.)),2.4);}
    c+=vec3(.55,.80,.74)*ray*.15*exp(-dep*2.1);
    float sx=(vUv.x-uStemX)*uAsp-(.035*sin(d*4.2+t*.35)+.02*d); float sw=.0046+.002*d;
    c=mix(c,mix(vec3(.46,.60,.38),uD1,dep*.8),smoothstep(sw,sw*.35,abs(sx))*.75);
    float sx2=(vUv.x-uStemX-.13/uAsp*1.4)*uAsp+(.05*sin(d*3.1+t*.3+1.)); c=mix(c,mix(vec3(.36,.52,.38),uD1,.4+dep*.6),smoothstep(.0034,.0012,abs(sx2))*.55);
    float men=exp(-pow(abs(d-.004)/.0052,1.4)); c+=vec3(.80,.86,.80)*men*.34;
    float a=mix(.80,1.,smoothstep(0.,.30,d+uDive*.35)); a=max(a,men*.8)*smoothstep(-.004,.0015,d);
    o=vec4(c*a,a);
  }`;

  /* ---- toán ---- */
  function persp(f, a, n, r) { var t = 1 / Math.tan(f / 2); return [t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (r + n) / (n - r), -1, 0, 0, 2 * r * n / (n - r), 0]; }
  function mul(a, b) { var o = []; for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) { var s = 0; for (var k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; }
  function nrm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function crs(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dot3(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function look(e, t) { var z = nrm([e[0] - t[0], e[1] - t[1], e[2] - t[2]]), x = nrm(crs([0, 1, 0], z)), y = crs(z, x); return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot3(x, e), -dot3(y, e), -dot3(z, e), 1]; }
  function inv(m) {
    var a = [], i, j, k; for (i = 0; i < 4; i++) { a[i] = []; for (j = 0; j < 8; j++) a[i][j] = j < 4 ? m[j * 4 + i] : (j - 4 === i ? 1 : 0); }
    for (i = 0; i < 4; i++) { var p = i; for (j = i + 1; j < 4; j++) if (Math.abs(a[j][i]) > Math.abs(a[p][i])) p = j; var t = a[i]; a[i] = a[p]; a[p] = t; var d = a[i][i]; for (k = 0; k < 8; k++) a[i][k] /= d; for (j = 0; j < 4; j++) if (j !== i) { var f = a[j][i]; for (k = 0; k < 8; k++) a[j][k] -= f * a[i][k]; } }
    var o = []; for (j = 0; j < 4; j++) for (i = 0; i < 4; i++) o[j * 4 + i] = a[i][j + 4]; return o;
  }
  function rng(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

  var PAL = {
    dawn:  { sky0: [.985, .905, .880], sky1: [.800, .885, .880], sun: [1.00, .86, .74], dir: [-.62, .66, -.55], fog: [.965, .925, .905], deep: [.36, .56, .54], fogD: .062, night: 0 },
    sun:   { sky0: [1.00, .855, .745], sky1: [.760, .860, .905], sun: [.98, .72, .50], dir: [.10, .20, -.97],  fog: [.985, .890, .825], deep: [.42, .56, .58], fogD: .058, night: 0 },
    night: { sky0: [.105, .235, .275], sky1: [.045, .125, .165], sun: [.42, .52, .56],  dir: [.35, .55, -.75],  fog: [.068, .184, .222], deep: [.030, .100, .130], fogD: .050, night: 1 }
  };
  var PINK = [.88, .37, .55];
  /* n, dài, rộng, góc khép/nở, độ cong khép/nở, trễ, bán kính gốc */
  var LAYERS = [
    [5, .80, .27, .36, .66, -.74, -.92, .38, .05],
    [8, .97, .33, .40, .98, -.82, -.94, .28, .07],
    [9, 1.10, .37, .44, 1.18, -.88, -.86, .17, .08],
    [9, 1.15, .38, .47, 1.48, -.93, -.74, .07, .09],
    [7, 1.08, .36, .50, 1.74, -.98, -.44, 0, .10]
  ];

  function create(canvas, opt) {
    opt = opt || {};
    var gl = canvas.getContext("webgl2", { alpha: !!opt.transparent, premultipliedAlpha: true, antialias: true, preserveDrawingBuffer: !!opt.keep, powerPreference: "high-performance" });
    if (!gl) return null;
    var bad = false;
    function prog(v, f, attrs) {
      var p = gl.createProgram();
      [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(function (x) {
        var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) { bad = true; console.warn("HoSen shader:", gl.getShaderInfoLog(s)); }
        gl.attachShader(p, s);
      });
      attrs.forEach(function (a, i) { gl.bindAttribLocation(p, i, a); });
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { bad = true; return null; }
      var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (var i = 0; i < n; i++) { var nm = gl.getActiveUniform(p, i).name; u[nm.replace("[0]", "")] = gl.getUniformLocation(p, nm); }
      return { p: p, u: u };
    }
    var P = {
      petal: prog(PETAL_V, PETAL_F, ["aQ", "iA", "iB", "iC", "iP", "iT", "iS"]),
      solid: prog(SOLID_V, SOLID_F, ["aP", "iP", "iR"]),
      water: prog(WATER_V, WATER_F, ["aQ"]), sky: prog(FULL_V, SKY_F, ["aQ"]),
      halo: prog(HALO_V, HALO_F, ["aQ", "iP", "iT"]), dive: prog(FULL_V, DIVE_F, ["aQ"])
    };
    if (bad) return null;

    function buf(t, d) { var b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, gl.STATIC_DRAW); return b; }
    function vao(verts, size, idx, inst, sizes) {
      var v = gl.createVertexArray(); gl.bindVertexArray(v);
      buf(gl.ARRAY_BUFFER, new Float32Array(verts)); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, size, gl.FLOAT, false, 0, 0);
      var o = { v: v, n: idx.length };
      buf(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx));
      if (inst) {
        var st = sizes.reduce(function (a, b) { return a + b; }, 0), off = 0;
        o.buf = buf(gl.ARRAY_BUFFER, new Float32Array(inst)); o.count = inst.length / st; o.stride = st; o.data = inst;
        sizes.forEach(function (s, i) { gl.enableVertexAttribArray(i + 1); gl.vertexAttribPointer(i + 1, s, gl.FLOAT, false, st * 4, off * 4); gl.vertexAttribDivisor(i + 1, 1); off += s; });
      }
      gl.bindVertexArray(null); return o;
    }
    function gridIdx(a, b) { var o = []; for (var j = 0; j < b; j++) for (var i = 0; i < a; i++) { var k = j * (a + 1) + i; o.push(k, k + 1, k + a + 1, k + 1, k + a + 2, k + a + 1); } return o; }

    /* hình học */
    var flowers = opt.flowers || [{ x: 0, y: .05, z: 0, s: 1 }];
    var quad = [], NX = 10, NY = 20; for (var j = 0; j <= NY; j++) for (var i = 0; i <= NX; i++) quad.push(i / NX * 2 - 1, j / NY);
    var inst = [], podI = [], haloI = [];
    flowers.forEach(function (f, fi) {
      var r = rng(97 + fi * 131), tint = f.tint || PINK, g = f.glow || 0, by = f.y == null ? .05 : f.y, bl = f.bloom == null ? 1 : f.bloom;
      LAYERS.forEach(function (L, li) {
        for (var i = 0; i < L[0]; i++) {
          var ph = (i + (li % 2 ? .5 : 0) + (r() - .5) * .18) / L[0] * 6.2832 + li * .37 + (f.rot || 0), jt = (r() - .5);
          inst.push(ph, L[1] * (1 + jt * .07), L[2] * (1 + (r() - .5) * .1), 0, L[3], L[4] + jt * .13, L[5], L[6] + (r() - .5) * .14, L[7] + r() * .05, r(), L[8], li / 4, f.x, by, f.z, f.s, tint[0], tint[1], tint[2], g, bl, 0);
        }
      });
      if (!f.lite) for (var k = 0; k < 70; k++) { var q = r(); inst.push(k * 2.399, .30 + r() * .12, .011, 1, .08, .22 + q * .75, -.2, -.5 + r() * .4, 0, r(), .15, 0, f.x, by + .04 * f.s, f.z, f.s, 1, .85, .5, g, bl, 0); }
      if (bl > .5) podI.push(f.x, by + .02 * f.s, f.z, f.s, r() * 6, 1, g, 0);
      if (g) haloI.push(f.x, by, f.z, f.s, tint[0], tint[1], tint[2], g);
    });
    var M = { petal: vao(quad, 2, gridIdx(NX, NY), inst, [4, 4, 4, 4, 4, 2]) };
    if (podI.length) {
      var pv = [], seg = 28, prf = [[.06, 0], [.10, .10], [.17, .21], [.185, .235], [.17, .245], [0, .25]];
      prf.forEach(function (q) { for (var i = 0; i <= seg; i++) { var a = i / seg * 6.2832; pv.push(Math.cos(a) * q[0], q[1], Math.sin(a) * q[0]); } });
      M.pod = vao(pv, 3, gridIdx(seg, prf.length - 1), podI, [4, 4]);
    }
    if (opt.pads && opt.pads.length) {
      var dv = [], sg = 72, rg = 9; for (j = 0; j <= rg; j++) for (i = 0; i <= sg; i++) { var rr = Math.pow(j / rg, .7), nt = .16 * (1 - rr * .25) , a2 = nt + i / sg * (6.2832 - 2 * nt); dv.push(Math.cos(a2) * rr, 0, Math.sin(a2) * rr); }
      var pi = []; opt.pads.forEach(function (p, i) { pi.push(p[0], .004 + i * .0015, p[1], p[2], p[3] || i * 1.7, 0, (i * .37) % 1, 0); });
      M.pads = vao(dv, 3, gridIdx(sg, rg), pi, [4, 4]);
    }
    if (haloI.length) M.halo = vao([-1, -1, 1, -1, -1, 1, 1, 1], 2, [0, 1, 2, 1, 3, 2], haloI, [4, 4]);
    M.quad = vao([-1, -1, 1, -1, -1, 1, 1, 1], 2, [0, 1, 2, 1, 3, 2]);

    /* phản chiếu */
    var fbo = gl.createFramebuffer(), tex = gl.createTexture(), dep = gl.createRenderbuffer(), RW = 0, RH = 0;
    function sizeRef(w, h) {
      RW = Math.max(2, w >> 1); RH = Math.max(2, h >> 1);
      gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, RW, RH, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (x) { gl.texParameteri(gl.TEXTURE_2D, x[0], x[1]); });
      gl.bindRenderbuffer(gl.RENDERBUFFER, dep); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, RW, RH);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, dep);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }

    var pal = PAL[opt.palette || "dawn"], sd = nrm(pal.dir);
    var S = { bloom: opt.bloom == null ? 1 : opt.bloom, dive: 0, eye: opt.eye || [0, 1.15, 4.4], at: opt.at || [0, .42, 0], fov: opt.fov || .56, shift: opt.shift || [0, 0], px: 0, py: 0, time: opt.time || 0 };
    var rip = [], VP = null, IVP = null, eye = S.eye, W = 0, H = 0, lost = false;
    canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); lost = true; if (opt.onlost) opt.onlost(); });

    function resize() {
      var r = canvas.getBoundingClientRect(), dpr = opt.dpr || Math.min(window.devicePixelRatio || 1, r.width > 1500 ? 1.5 : 1.8);
      var w = Math.max(2, Math.round(r.width * dpr)), h = Math.max(2, Math.round(r.height * dpr));
      if (w === W && h === H) return; W = canvas.width = w; H = canvas.height = h; if (!opt.transparent) sizeRef(w, h);
    }
    function camera() {
      eye = [S.eye[0] + S.px * .16, S.eye[1] + S.py * .07, S.eye[2]];
      var p = persp(S.fov, W / H, .1, 90); p[8] = -S.shift[0]; p[9] = -S.shift[1];
      VP = mul(p, look(eye, S.at)); IVP = inv(VP);
    }
    function use(k) {
      var q = P[k]; gl.useProgram(q.p); var u = q.u;
      gl.uniform3fv(u.uSky0, pal.sky0); gl.uniform3fv(u.uSky1, pal.sky1); gl.uniform3fv(u.uSunCol, pal.sun); gl.uniform3fv(u.uSunDir, sd); gl.uniform3fv(u.uFog, pal.fog); gl.uniform3fv(u.uEye, eye);
      gl.uniform1f(u.uTime, S.time); gl.uniform1f(u.uNight, pal.night); gl.uniform1f(u.uFogD, opt.transparent ? 0 : pal.fogD); gl.uniformMatrix4fv(u.uVP, false, VP);
      return u;
    }
    function draw(m) { gl.bindVertexArray(m.v); if (m.count) gl.drawElementsInstanced(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0, m.count); else gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); }
    function plants(mirror) {
      var u = use("petal"); gl.uniform1f(u.uBloom, S.bloom); gl.uniform1f(u.uMirror, mirror); draw(M.petal);
      if (M.pod && S.bloom > .3) { u = use("solid"); gl.uniform1f(u.uMirror, mirror); draw(M.pod); }
    }
    function halos(mirror) {
      if (!M.halo) return; var u = use("halo"); gl.uniform1f(u.uMirror, mirror); gl.uniform1f(u.uAsp, W / H);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); gl.disable(gl.DEPTH_TEST); draw(M.halo); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND);
    }
    function render() {
      if (lost) return; resize(); camera(); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
      if (!opt.transparent) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, RW, RH); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        plants(1); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
      gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (opt.transparent) { if (M.pads) { var u0 = use("solid"); gl.uniform1f(u0.uMirror, 0); draw(M.pads); } plants(0); halos(0); return; }
      var u = use("sky"); gl.uniformMatrix4fv(u.uIVP, false, IVP); gl.depthMask(false); draw(M.quad); gl.depthMask(true);
      u = use("water"); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u.uRef, 0); gl.uniform2f(u.uRes, W, H); gl.uniform3fv(u.uDeep, pal.deep);
      var ra = new Float32Array(40); for (var i = 0; i < rip.length && i < 10; i++) { ra[i * 4] = rip[i].x; ra[i * 4 + 1] = rip[i].z; ra[i * 4 + 2] = S.time - rip[i].t; ra[i * 4 + 3] = rip[i].a; } gl.uniform4fv(u.uRip, ra);
      var la = new Float32Array(48), lc = new Float32Array(36), nl = 0;
      flowers.forEach(function (f) { if (!f.glow || nl > 11) return; la.set([f.x, f.z, f.s * 1.5, f.glow], nl * 4); var t = f.tint || PINK; lc.set([.45 + t[0] * .25, .22 + t[1] * .22, .10 + t[2] * .2], nl * 3); nl++; });
      gl.uniform4fv(u.uLamp, la); gl.uniform3fv(u.uLampC, lc); gl.uniform1i(u.uLamps, nl); draw(M.quad);
      if (M.pads) { u = use("solid"); gl.uniform1f(u.uMirror, 0); draw(M.pads); }
      plants(0); halos(0);
      if (S.dive > .001) {
        u = use("dive"); gl.uniform1f(u.uDive, S.dive); gl.uniform1f(u.uAsp, W / H); gl.uniform1f(u.uStemX, project([0, 0, 0])[0]);
        gl.uniform3f(u.uD0, .42, .66, .63); gl.uniform3f(u.uD1, .165, .42, .43); gl.uniform3f(u.uD2, .098, .294, .318);
        gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); draw(M.quad); gl.disable(gl.BLEND);
      }
    }
    /* điểm 3D sang toạ độ 0..1 trên canvas (gốc trên bên trái) */
    function project(p) { if (!VP) { resize(); camera(); } var v = [p[0], p[1], p[2], 1], o = [0, 0, 0, 0]; for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) o[r] += VP[c * 4 + r] * v[c]; return [o[0] / o[3] * .5 + .5, .5 - o[1] / o[3] * .5, o[3]]; }
    function ripple(cx, cy, a) {   /* cx, cy: 0..1 trên canvas */
      if (!IVP) return; var q = [cx * 2 - 1, 1 - cy * 2, 1, 1], o = [0, 0, 0, 0]; for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) o[r] += IVP[c * 4 + r] * q[c];
      var d = nrm([o[0] / o[3] - eye[0], o[1] / o[3] - eye[1], o[2] / o[3] - eye[2]]); if (d[1] > -.03) return; var k = -eye[1] / d[1];
      rip.unshift({ x: eye[0] + d[0] * k, z: eye[2] + d[2] * k, t: S.time, a: a || 1 }); rip.length = Math.min(rip.length, 10);
    }
    function setGlow(i, g) {
      flowers[i].glow = g; var m = M.petal, st = m.stride, f = flowers[i], h = -1;
      for (var k = 0; k < m.count; k++) if (m.data[k * st + 12] === f.x && m.data[k * st + 14] === f.z) m.data[k * st + 19] = g;
      gl.bindBuffer(gl.ARRAY_BUFFER, m.buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m.data), gl.STATIC_DRAW);
      for (k = 0; k <= i; k++) if (flowers[k].glow != null) h++;
      if (M.halo && h >= 0) { M.halo.data[h * 8 + 7] = g; gl.bindBuffer(gl.ARRAY_BUFFER, M.halo.buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(M.halo.data), gl.STATIC_DRAW); }
    }

    var raf = 0, last = 0, tick = null;
    function loop(t) { raf = requestAnimationFrame(loop); if (document.hidden) return; var dt = Math.min(.05, (t - (last || t)) / 1000); last = t; S.time += dt; if (tick) tick(dt, S); render(); }
    return {
      state: S, render: render, project: project, ripple: ripple, setGlow: setGlow, resize: resize,
      onTick: function (f) { tick = f; },
      start: function () { if (!raf && !lost) { last = 0; raf = requestAnimationFrame(loop); } },
      stop: function () { cancelAnimationFrame(raf); raf = 0; }
    };
  }
  return { create: create, PINK: PINK };
})();
