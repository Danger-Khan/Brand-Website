// =====================================================================================
//  BOOK DRAGON — the DANGER KHAN dragon exactly as it appears in
//  "The Legend of DANGER KHAN" paper-storybook Story (assets/brand/story/).
//  Saved 2026-11-26. Self-contained: no imports, no network, plain <canvas> 2D.
//
//  USAGE
//    <script src="book-dragon.js"></script>
//    const P    = DK.makePath([[x,y], [x,y], ...]);          // the flight path (Catmull-Rom)
//    const segs = DK.chain(P, headS, len, R, t, visible);   // body, tail -> head
//    DK.draw(ctx, segs, {R, t, flip, shadow});              // draw one frame
//
//    headS    how far along the path the head is (pixels of arc length); animate this
//    len      body length in px          (book: 820-880)
//    R        body radius in px          (book: 36-44)
//    t        seconds - drives wingbeat, whiskers, flames, mane
//    visible  optional (s)=>bool - hide parts of the body (diving into water, going behind a mountain)
//    flip     optional (k)=>0..1 - per-segment gold transformation, k = 0 tail .. 1 head
//             book ending: k => clamp((t - (13.1 + (1-k)*.6)) / .22)   // head first, 0.8 s wave
//
//  PALETTES   DK.NOCT  dark blue / black (resting colour - never gold at rest)
//             DK.GOLD  the summit transformation only
//
//  Stateless: the same arguments always draw the same frame.
//  Source of truth stays tools/mascot/dragon.js; this is the saved, versioned copy.
// =====================================================================================
// DANGER KHAN mascot v3 - painted Eastern dragon, Nocturne palette.
// Shared by the mascot sheet and the storybook.
// Thick serpentine body, dense rounded scales shaded edge-light, a wide ribbed belly ribbon,
// flame fins along the spine and at the elbows, 4 clawed limbs, two wing pairs, tail plume,
// a big head with open jaw and fangs, flame mane and beard, markhor corkscrew horns, long
// whiskers. Dark navy/black; every part can flip to gold (o.flip(k) -> 0..1) at the summit.
// Stateless: draw(g, segs, o) depends only on its arguments.
(function(){
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,k)=>a+(b-a)*k;

const NOCT={outline:'#02040a',base:'#061230',plate:'#0e2552',plateHi:'#2f63c4',scaleEdge:'#071634',rim:'#7CC4FF',
  belly:'#34507f',bellyHi:'#9db4dc',bellyLine:'#101f40',mane:'#050d24',maneMid:'#14347a',maneTip:'#6cb4ff',
  hornA:'#070e22',hornB:'#24447f',eye:'#62c0ff',claw:'#cfdcf2',wing:'rgba(6,13,32,.96)',wingHi:'rgba(40,80,160,.55)',
  vein:'#3d86ff',fang:'#eef3ff',mouth:'#2a0a24',tongue:'#6a1838'};
const GOLD={outline:'#2a1a05',base:'#6e440f',plate:'#b97a22',plateHi:'#ffd27a',scaleEdge:'#5a370c',rim:'#fff3cf',
  belly:'#e8cd8c',bellyHi:'#fff6dc',bellyLine:'#9a6420',mane:'#4a2e08',maneMid:'#b07a22',maneTip:'#ffe6a0',
  hornA:'#5e3a12',hornB:'#e0a84e',eye:'#ffb35a',claw:'#fff3cf',wing:'rgba(110,70,20,.96)',wingHi:'rgba(255,214,140,.5)',
  vein:'#ffe2a0',fang:'#fff8e8',mouth:'#3a1a10',tongue:'#8a2a28'};

// ---------- arc-length paths ----------
function makePath(P){
  const pts=[];
  for(let i=0;i<P.length-1;i++){
    const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];
    for(let k=0;k<40;k++){ const t=k/40,t2=t*t,t3=t2*t;
      pts.push([.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),
                .5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)]); }
  }
  pts.push(P[P.length-1]);
  const cum=[0]; for(let i=1;i<pts.length;i++) cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  return {pts,cum,len:cum[cum.length-1]};
}
function at(P,s){
  const {pts,cum}=P;
  if(s<=0){ const a=Math.atan2(pts[1][1]-pts[0][1],pts[1][0]-pts[0][0]); return [pts[0][0]+Math.cos(a)*s,pts[0][1]+Math.sin(a)*s,a]; }
  if(s>=P.len){ const n=pts.length,a=Math.atan2(pts[n-1][1]-pts[n-2][1],pts[n-1][0]-pts[n-2][0]),e=s-P.len;
    return [pts[n-1][0]+Math.cos(a)*e,pts[n-1][1]+Math.sin(a)*e,a]; }
  let lo=0,hi=cum.length-1; while(hi-lo>1){ const m=(lo+hi)>>1; if(cum[m]<s) lo=m; else hi=m; }
  const k=(s-cum[lo])/Math.max(1e-6,cum[hi]-cum[lo]);
  return [lerp(pts[lo][0],pts[hi][0],k),lerp(pts[lo][1],pts[hi][1],k),Math.atan2(pts[hi][1]-pts[lo][1],pts[hi][0]-pts[lo][0])];
}

// body chain, tail -> head. Thick through the body, tapering over the last quarter to the tail.
function chain(P, headS, len, R, t, visible){
  const step=R*.34, n=Math.max(2,Math.floor(len/step)), out=[];
  for(let i=0;i<=n;i++){
    const s=headS-len+i*step, k=i/n;
    if(visible && !visible(s)) continue;
    const [x,y,a]=at(P,s);
    const w=Math.sin(t*3.0-k*7)*R*.18*(1-k);
    const r=R*(k<.28? .2+Math.pow(k/.28,.8)*.78 : k>.93? .88 : .96+.04*Math.sin((k-.28)/.65*Math.PI));
    out.push({x:x-Math.sin(a)*w, y:y+Math.cos(a)*w, a, r, k, nx:Math.cos(a-1.5708), ny:Math.sin(a-1.5708)});
  }
  return out;
}

// a flame: base on the body, tip trailing back, dark at the root and lit at the tip
function flame(g, bx, by, ux, uy, tx, ty, h, w, wv, C){
  const tipx=bx+ux*h-tx*h*(.75+wv), tipy=by+uy*h-ty*h*(.75+wv);
  const sh=(k,col)=>{ g.fillStyle=col; g.beginPath();
    g.moveTo(bx+tx*w*k,by+ty*w*k);
    g.bezierCurveTo(bx+ux*h*.45+tx*w*.6*k, by+uy*h*.45+ty*w*.6*k, tipx+tx*h*.35, tipy+ty*h*.35, tipx, tipy);
    g.bezierCurveTo(bx+ux*h*.35-tx*h*.25, by+uy*h*.35-ty*h*.25, bx+ux*h*.1-tx*w*.6*k, by+uy*h*.1-ty*w*.6*k, bx-tx*w*k, by-ty*w*k);
    g.closePath(); g.fill(); };
  sh(1, C.mane);
  const gr=g.createLinearGradient(bx,by,tipx,tipy); gr.addColorStop(0,'rgba(0,0,0,0)'); gr.addColorStop(.45,C.maneMid); gr.addColorStop(1,C.maneTip);
  sh(.62, gr);
}

function draw(g, segs, o){
  if(!segs || segs.length<3) return;
  const t=o.t||0, R=o.R, flipF=o.flip||(()=>0);
  const pal=k=>{ const f=flipF(k); return {C: f<.5?NOCT:GOLD, sq: Math.max(.1,Math.abs(Math.cos(f*Math.PI)))}; };
  const near=k=>segs.reduce((b,q)=>Math.abs(q.k-k)<Math.abs(b.k-k)?q:b, segs[0]);
  const has=k=>Math.abs(near(k).k-k)<.02;
  const head=segs[segs.length-1], showHead=head.k>.98;
  g.save(); g.lineCap='round'; g.lineJoin='round';
  if(o.alpha!==undefined) g.globalAlpha*=o.alpha;
  const shadow = o.shadow===undefined ? 'rgba(0,0,0,.4)' : o.shadow;
  const SHX=o.shadowOff?o.shadowOff[0]:8, SHY=o.shadowOff?o.shadowOff[1]:10;

  // ---------- wings: big pair at the shoulders, smaller pair at the hips ----------
  for(const [kp,span,ph] of [[.78,3.4,0],[.5,2.4,1.3]]){
    if(!has(kp)) continue; const q=near(kp), {C}=pal(kp);
    const flap=.5+.5*Math.sin(t*4.4-ph), open=.62+.38*flap, tx=Math.cos(q.a), ty=Math.sin(q.a);
    for(const f of [-1,1]){
      const nx=q.nx*f, ny=q.ny*f, S=R*span;
      const Q=(b,u)=>[q.x-tx*b*S+nx*u*S, q.y-ty*b*S+ny*u*S];
      const sh=Q(-.02,.15), el=Q(-.12,.52*open), wr=Q(.05,.95*open);
      const tips=[Q(.25,1.3*open),Q(.5,1.2*open),Q(.75,.9*open),Q(.92,.5*open)], tl=Q(.78,.12);
      const mem=(fill)=>{ g.beginPath(); g.moveTo(sh[0],sh[1]); g.lineTo(el[0],el[1]); g.lineTo(wr[0],wr[1]); g.lineTo(tips[0][0],tips[0][1]);
        let pv=tips[0]; for(let j=1;j<tips.length;j++){ const tp=tips[j];
          g.quadraticCurveTo(lerp((pv[0]+tp[0])/2,wr[0],.32),lerp((pv[1]+tp[1])/2,wr[1],.32),tp[0],tp[1]); pv=tp; }
        g.quadraticCurveTo(lerp((pv[0]+tl[0])/2,wr[0],.28),lerp((pv[1]+tl[1])/2,wr[1],.28),tl[0],tl[1]); g.closePath(); g.fillStyle=fill; g.fill(); };
      if(shadow){ g.save(); g.translate(SHX,SHY); mem(shadow); g.restore(); }
      mem(C.wing);
      g.save(); g.clip(); const gr=g.createLinearGradient(wr[0],wr[1],tips[1][0],tips[1][1]);
      gr.addColorStop(0,'rgba(0,0,0,0)'); gr.addColorStop(1,C.wingHi); g.fillStyle=gr; g.fillRect(-5000,-5000,10000,10000); g.restore();
      g.strokeStyle=C.outline; g.lineWidth=R*.18; g.beginPath(); g.moveTo(sh[0],sh[1]); g.lineTo(el[0],el[1]); g.lineTo(wr[0],wr[1]); g.stroke();
      g.strokeStyle=C.vein; g.lineWidth=Math.max(1,R*.06);
      for(const tp of tips){ g.beginPath(); g.moveTo(wr[0],wr[1]); g.quadraticCurveTo(lerp(wr[0],tp[0],.5)+nx*R*.2,lerp(wr[1],tp[1],.5)+ny*R*.2,tp[0],tp[1]); g.stroke(); }
      g.strokeStyle=C.rim; g.lineWidth=Math.max(1,R*.05); g.beginPath(); g.moveTo(el[0],el[1]); g.lineTo(wr[0],wr[1]); g.lineTo(tips[0][0],tips[0][1]); g.stroke();
      g.fillStyle=C.claw; g.beginPath(); g.moveTo(wr[0],wr[1]); g.lineTo(wr[0]+nx*R*.35-tx*R*.1,wr[1]+ny*R*.35-ty*R*.1); g.lineTo(wr[0]+tx*R*.12,wr[1]+ty*R*.12); g.fill();
    }
  }

  // ---------- legs ----------
  const legs=[];
  for(const [kp,sz,ph] of [[.84,1.5,0],[.52,1.65,1.7]]){
    if(!has(kp)) continue; const q=near(kp), {C}=pal(kp);
    for(const f of [-1,1]){
      const sw=Math.sin(t*4+ph+(f>0?0:Math.PI)), T=[Math.cos(q.a),Math.sin(q.a)], N=[q.nx*f,q.ny*f], L=R*sz;
      const Q=(fw,u)=>[q.x+T[0]*fw*L+N[0]*u*L, q.y+T[1]*fw*L+N[1]*u*L];
      legs.push({f,C,L,T,N,hip:Q(0,.45),knee:Q(.5+.25*sw,1.15),ank:Q(-.15+.25*sw,1.6),paw:Q(.2+.3*sw,1.85)});
    }
  }
  const drawLeg=(Lg)=>{
    const {C,L}=Lg;
    const limb=(a,b,w0,w1)=>{ const dx=b[0]-a[0], dy=b[1]-a[1], d=Math.hypot(dx,dy)||1, nx=-dy/d, ny=dx/d;
      const shape=(k)=>{ g.beginPath(); g.moveTo(a[0]+nx*w0*k,a[1]+ny*w0*k);
        g.quadraticCurveTo((a[0]+b[0])/2+nx*(w0+w1)*.62*k,(a[1]+b[1])/2+ny*(w0+w1)*.62*k,b[0]+nx*w1*k,b[1]+ny*w1*k);
        g.arc(b[0],b[1],w1*k,Math.atan2(ny,nx),Math.atan2(ny,nx)+Math.PI);
        g.quadraticCurveTo((a[0]+b[0])/2-nx*(w0+w1)*.5*k,(a[1]+b[1])/2-ny*(w0+w1)*.5*k,a[0]-nx*w0*k,a[1]-ny*w0*k);
        g.arc(a[0],a[1],w0*k,Math.atan2(-ny,-nx),Math.atan2(-ny,-nx)+Math.PI); g.closePath(); };
      g.fillStyle=C.outline; shape(1.16); g.fill();
      const gr=g.createLinearGradient(a[0]+nx*w0,a[1]+ny*w0,a[0]-nx*w0,a[1]-ny*w0); gr.addColorStop(0,C.plateHi); gr.addColorStop(.6,C.plate); gr.addColorStop(1,C.base);
      g.fillStyle=gr; shape(1); g.fill();
      g.save(); shape(1); g.clip(); g.strokeStyle=C.scaleEdge; g.lineWidth=Math.max(1,L*.04);
      for(let j=0;j<7;j++){ const u=j/6, cx=lerp(a[0],b[0],u), cy=lerp(a[1],b[1],u), ww=lerp(w0,w1,u);
        for(const v of [-.5,0,.5]){ g.beginPath(); g.arc(cx+nx*ww*v,cy+ny*ww*v,ww*.42,Math.atan2(dy,dx)+Math.PI*.5,Math.atan2(dy,dx)+Math.PI*1.5); g.stroke(); } }
      g.restore(); };
    limb(Lg.hip,Lg.knee,L*.4,L*.25); limb(Lg.knee,Lg.ank,L*.25,L*.17); limb(Lg.ank,Lg.paw,L*.17,L*.14);
    // elbow flames
    for(let j=0;j<3;j++){ const bx=Lg.knee[0], by=Lg.knee[1];
      flame(g,bx,by,-Lg.T[0]*.3+Lg.N[0]*.7,-Lg.T[1]*.3+Lg.N[1]*.7,Lg.T[0],Lg.T[1],L*(.7+.25*j),L*.12,Math.sin(t*3+j)*.2,C); }
    // four talons
    const fa=Math.atan2(Lg.paw[1]-Lg.ank[1],Lg.paw[0]-Lg.ank[0]);
    // four scaled toes, each ending in a hooked talon
    for(const d of [-.75,-.25,.25,.75]){ const a=fa+d, l=L*.36, tx=Lg.paw[0]+Math.cos(a)*l, ty=Lg.paw[1]+Math.sin(a)*l;
      g.strokeStyle=C.outline; g.lineWidth=Math.max(3,L*.14); g.beginPath(); g.moveTo(Lg.paw[0],Lg.paw[1]); g.lineTo(tx,ty); g.stroke();
      g.strokeStyle=C.plate; g.lineWidth=Math.max(2,L*.09); g.beginPath(); g.moveTo(Lg.paw[0],Lg.paw[1]); g.lineTo(tx,ty); g.stroke();
      const ca=a+.9*Lg.f, cl=L*.22;
      g.fillStyle=C.claw; g.beginPath(); g.moveTo(tx-Math.sin(a)*L*.05,ty+Math.cos(a)*L*.05);
      g.quadraticCurveTo(tx+Math.cos(a)*cl,ty+Math.sin(a)*cl,tx+Math.cos(ca)*cl*1.1,ty+Math.sin(ca)*cl*1.1);
      g.quadraticCurveTo(tx+Math.cos(a)*cl*.4,ty+Math.sin(a)*cl*.4,tx+Math.sin(a)*L*.05,ty-Math.cos(a)*L*.05); g.closePath(); g.fill(); }
    g.fillStyle=C.plate; g.strokeStyle=C.outline; g.lineWidth=2; g.beginPath(); g.arc(Lg.paw[0],Lg.paw[1],L*.13,0,6.283); g.fill(); g.stroke();
  };
  legs.filter(L=>L.f<0).forEach(drawLeg);

  // ---------- tail plume: flames fanning out of the tip ----------
  { const q=segs[0], q2=segs[Math.min(segs.length-1,8)], {C}=pal(0);
    const a=Math.atan2(q.y-q2.y,q.x-q2.x), ux=Math.cos(a), uy=Math.sin(a);
    for(let j=0;j<7;j++){ const sp=(j-3)*.28, wv=Math.sin(t*3.4+j*.8)*.2, h=R*(1.9+.5*Math.cos(j*1.3));
      const dx=Math.cos(a+sp), dy=Math.sin(a+sp);
      flame(g,q.x,q.y,dx,dy,-dy,dx,h,R*.24,-.55+wv,C); }
  }

  // ---------- body ----------
  if(shadow){ g.fillStyle=shadow; for(const q of segs){ g.beginPath(); g.arc(q.x+SHX,q.y+SHY,q.r*1.05,0,6.283); g.fill(); } }
  // dorsal flames sit behind the body, so the body's edge cuts them cleanly
  for(let i=4;i<segs.length-3;i+=3){ const q=segs[i], {C,sq}=pal(q.k);
    const tx=Math.cos(q.a), ty=Math.sin(q.a), h=q.r*(1.25+.45*Math.sin(i*1.7))*sq;
    flame(g, q.x+q.nx*q.r*.6*sq, q.y+q.ny*q.r*.6*sq, q.nx, q.ny, tx, ty, h, q.r*.3, Math.sin(t*2.6+i*.35)*.22, C); }
  for(const q of segs){ const {C,sq}=pal(q.k); g.fillStyle=C.outline; g.beginPath(); g.ellipse(q.x,q.y,q.r*1.08,q.r*1.08*sq,q.a,0,6.283); g.fill(); }
  for(const q of segs){ const {C,sq}=pal(q.k); g.fillStyle=C.base; g.beginPath(); g.ellipse(q.x,q.y,q.r,q.r*sq,q.a,0,6.283); g.fill(); }
  // scales: rows across the back, each rounded scale lit at its free edge, laid tail -> head
  for(let i=0;i<segs.length;i++){ const q=segs[i], {C,sq}=pal(q.k);
    const off=(i%2)? .17 : 0;
    for(const u0 of [-.2,.14,.48,.8]){ const u=Math.min(.86,u0+off);
      const cx=q.x+q.nx*q.r*u*sq, cy=q.y+q.ny*q.r*u*sq, sr=q.r*.3*(1-.18*Math.abs(u-.3));
      const fx=cx-Math.cos(q.a)*sr*.55, fy=cy-Math.sin(q.a)*sr*.55;   // the free edge faces the tail
      const gr=g.createRadialGradient(fx,fy,sr*.05,cx,cy,sr*1.15);
      gr.addColorStop(0,C.plateHi); gr.addColorStop(.55,C.plate); gr.addColorStop(1,C.scaleEdge);
      g.fillStyle=gr; g.beginPath(); g.ellipse(cx,cy,sr*1.05,sr*sq,q.a,Math.PI*.4,Math.PI*1.6); g.closePath(); g.fill();
      g.strokeStyle=C.scaleEdge; g.lineWidth=Math.max(1,q.r*.045); g.beginPath(); g.ellipse(cx,cy,sr*1.05,sr*sq,q.a,Math.PI*.4,Math.PI*1.6); g.stroke(); } }
  // the belly ribbon: wide, ribbed, pale - the strongest line in the drawing
  for(let i=1;i<segs.length;i++){ const q0=segs[i-1], q=segs[i], {C,sq}=pal(q.k);
    const o0=-1.0, o1=-.32;
    const A=[q0.x+q0.nx*q0.r*o0*sq,q0.y+q0.ny*q0.r*o0*sq], B=[q.x+q.nx*q.r*o0*sq,q.y+q.ny*q.r*o0*sq];
    const Cc=[q.x+q.nx*q.r*o1*sq,q.y+q.ny*q.r*o1*sq], D=[q0.x+q0.nx*q0.r*o1*sq,q0.y+q0.ny*q0.r*o1*sq];
    const gr=g.createLinearGradient((A[0]+B[0])/2,(A[1]+B[1])/2,(Cc[0]+D[0])/2,(Cc[1]+D[1])/2);
    gr.addColorStop(0,C.bellyLine); gr.addColorStop(.18,C.belly); gr.addColorStop(.55,C.bellyHi); gr.addColorStop(1,C.belly);
    g.fillStyle=gr; g.beginPath(); g.moveTo(A[0],A[1]); g.lineTo(B[0],B[1]); g.lineTo(Cc[0],Cc[1]); g.lineTo(D[0],D[1]); g.closePath(); g.fill();
    g.strokeStyle=gr; g.lineWidth=1.5; g.stroke(); }
  for(let i=2;i<segs.length;i+=3){ const q=segs[i], {C,sq}=pal(q.k);
    const A=[q.x-q.nx*q.r*.99*sq,q.y-q.ny*q.r*.99*sq], B=[q.x-q.nx*q.r*.33*sq,q.y-q.ny*q.r*.33*sq];
    const mx=(A[0]+B[0])/2-Math.cos(q.a)*q.r*.18, my=(A[1]+B[1])/2-Math.sin(q.a)*q.r*.18;
    g.strokeStyle=C.bellyLine; g.lineWidth=Math.max(1.2,q.r*.07); g.beginPath(); g.moveTo(A[0],A[1]); g.quadraticCurveTo(mx,my,B[0],B[1]); g.stroke();
    g.strokeStyle=C.bellyHi; g.globalAlpha*=.5; g.lineWidth=Math.max(1,q.r*.035);
    g.beginPath(); g.moveTo(A[0]+Math.cos(q.a)*q.r*.08,A[1]+Math.sin(q.a)*q.r*.08); g.quadraticCurveTo(mx+Math.cos(q.a)*q.r*.08,my+Math.sin(q.a)*q.r*.08,B[0]+Math.cos(q.a)*q.r*.08,B[1]+Math.sin(q.a)*q.r*.08); g.stroke(); g.globalAlpha/=.5; }
  // rim light: one cold line along the spine
  g.strokeStyle=pal(.5).C.rim; g.globalAlpha*=.55; g.lineWidth=Math.max(1.2,R*.06);
  g.beginPath(); segs.forEach((q,i)=>{ const {sq}=pal(q.k); const px=q.x+q.nx*q.r*.98*sq, py=q.y+q.ny*q.r*.98*sq; i?g.lineTo(px,py):g.moveTo(px,py); }); g.stroke();
  g.globalAlpha/=.55;
  legs.filter(L=>L.f>0).forEach(drawLeg);

  // ---------- head ----------
  if(showHead){
    const {C,sq}=pal(1), S=R*1.55;
    g.save(); g.translate(head.x,head.y); g.rotate(head.a); if(Math.cos(head.a)<0) g.scale(1,-1); g.scale(1,sq);
    // flame mane sweeping back, two layers
    for(let layer=0;layer<2;layer++) for(let j=0;j<9;j++){
      const y0=(-1.05+j*.26)*S, wv=Math.sin(t*2.6+j*.7+layer)*.25, h=S*(1.5+.45*Math.sin(j*1.9)+layer*.35);
      const ang=Math.PI+(j-4)*.16;
      flame(g, -S*.15, y0, Math.cos(ang), Math.sin(ang), 0, 1, h, S*.2, wv-.4, C); }
    // corkscrew markhor horns, far one first
    const horn=(bx,by,dir,far)=>{ for(let k=0;k<44;k++){ const f=k/43, ang=dir+f*.55;
        const ax=bx+Math.cos(ang)*S*2.0*f, ay=by+Math.sin(ang)*S*2.0*f, tw=Math.sin(f*Math.PI*3.6)*S*.16*(1-f*.3);
        const px=ax+Math.cos(ang+1.57)*tw, py=ay+Math.sin(ang+1.57)*tw, rr=S*.23*(1-f*.62);
        g.fillStyle = far ? (k%2?C.outline:C.hornA) : (k%2?C.hornA:C.hornB);
        g.beginPath(); g.ellipse(px,py,rr,rr*.72,ang,0,6.283); g.fill();
        if(!far && k%3===0){ g.strokeStyle=C.rim; g.globalAlpha*=.4; g.lineWidth=1; g.beginPath(); g.ellipse(px,py,rr,rr*.72,ang,Math.PI,Math.PI*1.6); g.stroke(); g.globalAlpha/=.4; } } };
    horn(S*.0,-S*.62,-2.4,true);
    // beard flames under the jaw
    for(let j=0;j<5;j++) flame(g, S*(1.55-j*.32), S*.6, -.25, 1, 1, 0, S*(.65+.2*j), S*.13, Math.sin(t*3+j)*.2, C);
    // lower jaw, open
    const jaw=()=>{ g.beginPath(); g.moveTo(-S*.35,S*.28); g.quadraticCurveTo(S*.8,S*.32,S*1.5,S*.38); g.quadraticCurveTo(S*2.05,S*.42,S*2.2,S*.58);
      g.quadraticCurveTo(S*1.6,S*.78,S*.8,S*.72); g.quadraticCurveTo(S*.1,S*.68,-S*.4,S*.5); g.closePath(); };
    g.fillStyle=C.outline; g.save(); g.translate(0,S*.02); g.scale(1.03,1.06); jaw(); g.fill(); g.restore();
    const jg=g.createLinearGradient(0,S*.3,0,S*.75); jg.addColorStop(0,C.plate); jg.addColorStop(1,C.base); g.fillStyle=jg; jaw(); g.fill();
    // mouth: dark throat, tongue, fangs
    g.fillStyle=C.mouth; g.beginPath(); g.moveTo(S*.45,S*.18); g.quadraticCurveTo(S*1.4,S*.12,S*2.25,S*.12); g.quadraticCurveTo(S*2.15,S*.42,S*1.5,S*.4); g.quadraticCurveTo(S*.9,S*.36,S*.45,S*.3); g.closePath(); g.fill();
    g.fillStyle=C.tongue; g.beginPath(); g.ellipse(S*1.3,S*.33,S*.5,S*.07,-.05,0,6.283); g.fill();
    g.fillStyle=C.fang;
    for(const [x,y,l,dn] of [[2.05,.14,.3,1],[1.62,.15,.2,1],[1.25,.16,.14,1],[1.9,.42,.22,-1],[1.45,.4,.14,-1]]){
      g.beginPath(); g.moveTo((x-.07)*S,y*S); g.lineTo(x*S,(y+l*dn)*S); g.lineTo((x+.06)*S,y*S); g.closePath(); g.fill(); }
    // skull: heavy brow, dipped bridge, upturned nose
    const skull=()=>{ g.beginPath(); g.moveTo(-S*.65,-S*.72); g.quadraticCurveTo(S*.2,-S*1.15,S*.78,-S*.9); g.quadraticCurveTo(S*1.15,-S*.6,S*1.55,-S*.56);
      g.quadraticCurveTo(S*2.3,-S*.8,S*2.6,-S*.35); g.quadraticCurveTo(S*2.75,-S*.02,S*2.35,S*.16); g.quadraticCurveTo(S*1.4,S*.1,S*.45,S*.2);
      g.quadraticCurveTo(-S*.3,S*.42,-S*.65,S*.28); g.closePath(); };
    g.fillStyle=C.outline; g.save(); g.scale(1.03,1.05); skull(); g.fill(); g.restore();
    const hg=g.createLinearGradient(0,-S*1.1,0,S*.25); hg.addColorStop(0,C.plateHi); hg.addColorStop(.45,C.plate); hg.addColorStop(1,C.base);
    g.fillStyle=hg; skull(); g.fill();
    // snout scales + brow plates
    g.save(); skull(); g.clip(); g.strokeStyle=C.scaleEdge; g.lineWidth=Math.max(1,S*.03);
    for(let r=0;r<3;r++) for(let j=0;j<9;j++){ const x=S*(-.3+j*.3+(r%2)*.15), y=-S*(.55-r*.28);
      g.beginPath(); g.arc(x,y,S*.14,Math.PI*.2,Math.PI*.8); g.stroke(); }
    g.restore();
    g.strokeStyle=C.outline; g.lineWidth=Math.max(2,S*.09); g.beginPath(); g.moveTo(S*.3,-S*.75); g.quadraticCurveTo(S*.9,-S*1.0,S*1.38,-S*.62); g.stroke();
    // cheek frill
    for(let j=0;j<3;j++) flame(g, S*.15, S*(.05+j*.12), -1, .25+j*.2, 0, 1, S*(.9+.15*j), S*.14, Math.sin(t*3+j)*.2, C);
    // nostril
    g.fillStyle=C.outline; g.beginPath(); g.ellipse(S*2.38,-S*.3,S*.11,S*.07,.4,0,6.283); g.fill();
    // eye: fierce but calm, lit from within
    g.fillStyle=C.outline; g.beginPath(); g.ellipse(S*1.0,-S*.44,S*.26,S*.13,-.22,0,6.283); g.fill();
    g.fillStyle=C.eye; g.shadowColor=C.eye; g.shadowBlur=S*.55; g.beginPath(); g.ellipse(S*1.0,-S*.44,S*.21,S*.095,-.22,0,6.283); g.fill(); g.shadowBlur=0;
    g.fillStyle='#02040a'; g.beginPath(); g.ellipse(S*1.02,-S*.44,S*.035,S*.09,0,0,6.283); g.fill();
    g.fillStyle='rgba(255,255,255,.85)'; g.beginPath(); g.arc(S*.94,-S*.47,S*.025,0,6.283); g.fill();
    // head rim light
    g.strokeStyle=C.rim; g.globalAlpha*=.7; g.lineWidth=Math.max(1.2,S*.045); g.beginPath(); g.moveTo(-S*.5,-S*.82); g.quadraticCurveTo(S*.2,-S*1.15,S*.78,-S*.9);
    g.moveTo(S*1.6,-S*.58); g.quadraticCurveTo(S*2.3,-S*.8,S*2.58,-S*.37); g.stroke(); g.globalAlpha/=.7;
    horn(S*.2,-S*.68,-2.15,false);
    // whiskers
    g.strokeStyle=C.rim; g.lineWidth=Math.max(1,S*.035);
    for(const sd of [-1,1]){ g.globalAlpha*=.85; g.beginPath(); g.moveTo(S*2.35,-S*.18+sd*S*.05);
      for(let k=1;k<=24;k++){ const u=k/24; g.lineTo(S*2.35-u*S*4.2+u*u*S*1.2, -S*.18+sd*S*(.1+u*1.1)+Math.sin(t*2.4+u*7+sd)*S*.3*u); } g.stroke(); g.globalAlpha/=.85; }
    g.restore();
  }
  g.restore();
}

window.DK = {makePath, at, chain, draw, flame, NOCT, GOLD};
})();
