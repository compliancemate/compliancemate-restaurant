// Original, procedural architectural model. No external models, textures, or dependencies.
const C={ivory:'#E7D9BC',cream:'#F5E9D1',navy:'#082B45',green:'#245B43',dark:'#194332',gold:'#C5A46D',wood:'#A9774E',walnut:'#70482F',tile:'#D6C7AA',white:'#FFFFFF',steel:'#9CA7A6',black:'#29343B',leaf:'#42714D',olive:'#72915A',glass:'#90B1A9',coffee:'#6B412C'};
const vec=(x,y,z)=>[x,y,z];
const sub=(a,b)=>a.map((v,i)=>v-b[i]); const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)}; const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
function model(){
 const vertices=[]; 
 const tri=(a,b,c,col,normal)=>{const n=normal||norm(cross(sub(b,a),sub(c,a)));const color=typeof col==='string'?rgb(col):col;for(const p of [a,b,c])vertices.push(...p,...n,...color)};
 const quad=(a,b,c,d,col,normal)=>{tri(a,b,c,col,normal);tri(a,c,d,col,normal)};
 function box(x,y,z,w,h,d,col,rot=0){
  const s=Math.sin(rot),c=Math.cos(rot),p=(a,b,e)=>[x+a*c+e*s,y+b,z-a*s+e*c];
  const a=p(-w/2,-h/2,-d/2),b=p(w/2,-h/2,-d/2),c1=p(w/2,h/2,-d/2),d1=p(-w/2,h/2,-d/2),e=p(-w/2,-h/2,d/2),f=p(w/2,-h/2,d/2),g=p(w/2,h/2,d/2),j=p(-w/2,h/2,d/2);
  quad(b,a,d1,c1,col);quad(e,f,g,j,col);quad(a,e,j,d1,col);quad(f,b,c1,g,col);quad(d1,j,g,c1,col);quad(a,b,f,e,col);
 }
 function cylinder(x,y,z,r,h,col,top=r,segments=20){
  const a=y-h/2,b=y+h/2;
  for(let i=0;i<segments;i++){const t=i*Math.PI*2/segments,u=(i+1)*Math.PI*2/segments;const p=[x+r*Math.cos(t),a,z+r*Math.sin(t)],q=[x+r*Math.cos(u),a,z+r*Math.sin(u)],s=[x+top*Math.cos(t),b,z+top*Math.sin(t)],v=[x+top*Math.cos(u),b,z+top*Math.sin(u)];quad(q,p,s,v,col);tri([x,b,z],v,s,col,[0,1,0]);tri([x,a,z],p,q,col,[0,-1,0]);}
 }
 function sphere(x,y,z,rx,ry,rz,col,rot=0){const n=12,m=8,cs=Math.cos(rot),sn=Math.sin(rot);const p=(a,b)=>{let X=rx*Math.sin(a)*Math.cos(b),Z=rz*Math.sin(a)*Math.sin(b);return [x+X*cs+Z*sn,y+ry*Math.cos(a),z-X*sn+Z*cs]};for(let i=0;i<m;i++)for(let j=0;j<n;j++){const a=i*Math.PI/m,b=(i+1)*Math.PI/m,c=j*2*Math.PI/n,d=(j+1)*2*Math.PI/n;const v=[p(a,c),p(a,d),p(b,d),p(b,c)];const outward=norm(sub(v[0],[x,y,z])); if(dot(cross(sub(v[1],v[0]),sub(v[2],v[0])),outward)<0)quad(v[3],v[2],v[1],v[0],col);else quad(...v,col);}}
 function plant(x,z,scale=1,y=0){cylinder(x,y+.23*scale,z,.27*scale,.46*scale,C.walnut,.36*scale);cylinder(x,y+.45*scale,z,.35*scale,.04*scale,C.gold);cylinder(x,y+.48*scale,z,.30*scale,.02*scale,C.coffee);cylinder(x,y+.85*scale,z,.035*scale,.8*scale,C.walnut,.02*scale,8);for(let i=0;i<9;i++){const a=i*2.399;const r=(.28+.07*(i%3))*scale; sphere(x+Math.cos(a)*r,y+(1.05+.19*(i%4))*scale,z+Math.sin(a)*r,.23*scale,.13*scale,.32*scale,i%2?C.leaf:C.olive,a);}}
 function chair(x,z,a=0){const p=(u,v)=>[x+u*Math.cos(a)+v*Math.sin(a),z-u*Math.sin(a)+v*Math.cos(a)];for(const u of [-.21,.21])for(const v of [-.21,.21]){let [X,Z]=p(u,v);box(X,.25,Z,.055,.5,.055,C.walnut,a)}box(x,.51,z,.58,.16,.58,C.green,a);let [X,Z]=p(0,.245);box(X,.83,Z,.59,.52,.13,C.green,a);let [P,Q]=p(0,.29);box(P,.83,Q,.60,.045,.06,C.gold,a);}
 function setting(x,z,y=.87){cylinder(x,y,z,.15,.025,C.cream);cylinder(x,y+.018,z,.11,.012,C.white);cylinder(x+.18,y+.055,z-.08,.04,.11,C.gold,.043,10);box(x-.20,y+.01,z,.025,.016,.20,C.gold);}
 function table(x,z,round=false){if(round){cylinder(x,.77,z,.64,.10,C.walnut);cylinder(x,.40,z,.09,.70,C.black);cylinder(x,.065,z,.31,.08,C.gold);setting(x-.27,z);setting(x+.27,z);chair(x,z+1.02);chair(x,z-1.02,Math.PI);}else{box(x,.76,z,1.35,.12,1.05,C.walnut);box(x,.40,z,.13,.68,.13,C.black);box(x,.075,z,.70,.08,.55,C.gold);setting(x-.32,z-.16);setting(x+.32,z+.16);chair(x+.98,z,Math.PI/2);chair(x-.98,z,-Math.PI/2);}cylinder(x,.94,z,.10,.22,C.cream,.07);sphere(x,1.10,z,.12,.13,.12,C.olive);}
 function pendant(x,z){cylinder(x,3.44,z,.038,.58,C.gold);cylinder(x,3.06,z,.37,.22,C.gold,.12,28);cylinder(x,2.94,z,.29,.035,C.cream,.29);sphere(x,2.92,z,.10,.06,.10,C.white);}
 // Layered architectural presentation plinth.
 box(0,-.39,0,12.55,.28,9.55,C.navy);box(0,-.215,0,12.37,.09,9.37,C.gold);box(0,-.115,0,12.2,.15,9.2,C.cream);
 // Dining wood floor and kitchen tiling, with fine seams.
 for(let i=0;i<21;i++)for(let j=0;j<4;j++){const x=-5.83+i*.55,z=-.85+j*1.32;box(x,-.018,z,.537,.035,1.305,[C.wood,'#B4855B','#C09368','#B98C61'][(i*7+j*3)%4]);}
 for(let i=0;i<15;i++)for(let j=0;j<5;j++)box(-5.6+i*.8,-.017,-4.05+j*.63,.786,.035,.616,(i+j)%2?C.tile:C.ivory);
 // Back wall and left wall are open-sided for a dollhouse view.
 box(0,1.83,-4.38,12.1,3.66,.23,C.cream);box(-5.92,1.83,0,.23,3.66,8.65,C.cream);box(0,3.69,-4.38,12.15,.13,.30,C.gold);box(-5.92,3.69,0,.30,.13,8.7,C.gold);
 box(0,.14,-4.22,11.9,.28,.10,C.walnut);box(-5.76,.14,0,.10,.28,8.5,C.walnut);
 // Forest green wainscoting and brass fluting along the left wall.
 box(-5.76,.75,1.28,.12,1.38,5.72,C.dark);for(let i=0;i<25;i++)box(-5.67,.76,-1.45+i*.225,.075,1.38,.037,C.green);
 box(-5.62,1.49,1.28,.23,.055,5.75,C.gold);
 // Three tall inset window-like panels, with mullions and warm framing.
 for(let i=0;i<3;i++){let z=-2.7+i*2.12;box(-5.77,2.37,z,.10,1.74,1.55,C.gold);box(-5.69,2.37,z,.075,1.57,1.38,C.glass);box(-5.62,2.37,z,.07,1.60,.055,C.navy);box(-5.62,2.37,z,.07,.05,1.40,C.navy);box(-5.60,1.53,z,.28,.07,1.60,C.cream);}
 // Back lounge: timber feature wall and floating brass shelves.
 box(-3.55,1.95,-4.22,4.45,3.15,.13,C.green);for(let i=0;i<22;i++)box(-5.55+i*.185,1.95,-4.12,.035,3.12,.045,C.dark);
 for(let y of [1.82,2.63]){box(-3.52,y,-3.99,3.68,.08,.36,C.gold);for(let i=0;i<9;i++){let x=-5.1+i*.39; if(i%3===0){cylinder(x,y+.19,-3.98,.095,.30,C.cream,.07);sphere(x,y+.42,-3.98,.16,.16,.14,C.olive)}else {cylinder(x,y+.16,-3.98,.085,.24,i%2?C.coffee:C.glass,.07);cylinder(x,y+.30,-3.98,.055,.08,C.gold);}}}
 // Banquette, cushions, and dining tables.
 box(-5.05,.27,.98,1.19,.54,4.6,C.walnut);box(-5.05,.57,.98,1.2,.20,4.6,C.green);box(-5.53,1.04,.98,.28,.86,4.6,C.dark);for(let i=0;i<14;i++)box(-5.34,1.05,-1.15+i*.32,.14,.80,.27,C.green);
 for(const z of [-.55,1.15,2.85]){box(-3.98,.77,z,1.12,.10,.92,C.walnut);box(-3.98,.40,z,.11,.70,.11,C.black);box(-3.98,.06,z,.58,.07,.46,C.gold);setting(-4.17,z);setting(-3.78,z);chair(-2.99,z,Math.PI/2);cylinder(-3.98,.94,z-.25,.08,.22,C.cream);pendant(-3.98,z);}
 table(-.75,2.35,true);table(2.65,2.35,true);pendant(-.75,2.35);pendant(2.65,2.35);
 table(.10,.03,false);pendant(.10,.03);
 // Cafe bar island with slatted counter, espresso machine and stools.
 box(-2.65,.52,-2.50,3.75,1.04,1.05,C.green);for(let i=0;i<25;i++)box(-4.42+i*.146,.53,-1.94,.075,.94,.06,C.walnut);box(-2.65,1.085,-2.50,3.93,.14,1.20,C.cream);box(-3.4,1.42,-2.58,1.20,.56,.62,C.steel);box(-3.4,1.54,-2.24,1.16,.23,.055,C.black);for(let i=0;i<3;i++){cylinder(-3.75+i*.35,1.71,-2.56,.12,.12,C.cream);box(-3.75+i*.35,1.40,-2.15,.09,.08,.17,C.gold);}cylinder(-2.38,1.40,-2.58,.19,.52,C.black,.16);cylinder(-2.38,1.75,-2.58,.15,.17,C.coffee,.19);for(let i=0;i<3;i++){cylinder(-1.7+i*.22,1.24,-2.52,.085,.16,C.cream);}
 for(let i=0;i<3;i++){let x=-3.95+i*1.22;cylinder(x,.41,-1.12,.07,.75,C.black);cylinder(x,.07,-1.12,.27,.07,C.gold);cylinder(x,.82,-1.12,.29,.12,C.green);}pendant(-2.9,-2.45);pendant(-1.2,-2.45);
 // Kitchen: tiled back wall, hood, range, prep counter and island.
 box(2.7,1.9,-4.20,5.55,2.95,.13,C.white);for(let i=0;i<12;i++)box(.2+i*.45,1.95,-4.12,.024,2.80,.025,C.tile);for(let i=0;i<7;i++)box(2.7,.62+i*.43,-4.12,5.52,.024,.024,C.tile);
 box(2.42,.52,-3.57,4.0,1.04,1.02,C.steel);box(2.42,1.10,-3.57,4.12,.10,1.10,C.black);for(let i=0;i<6;i++){let x=.78+i*.63;box(x,.54,-3.02,.54,.72,.035,C.steel);box(x,.83,-2.99,.30,.06,.06,C.black);cylinder(x,1.17,-3.56,.19,.035,C.black);cylinder(x,1.19,-3.56,.08,.025,C.steel);}box(2.42,2.86,-3.68,4.25,.52,1.26,C.steel);box(2.42,2.56,-3.68,4.40,.10,1.36,C.black);box(2.42,3.36,-4.02,1.15,.52,.60,C.steel);
 box(5.03,1.16,-3.63,1.1,2.32,1.05,C.steel);box(5.03,1.16,-3.08,1.0,.035,.05,C.black);box(4.65,1.54,-3.05,.065,.39,.07,C.black);
 box(3.35,.47,-1.77,2.55,.94,.91,C.steel);box(3.35,1.01,-1.77,2.68,.12,1.06,C.cream);box(2.85,1.09,-1.77,.65,.05,.55,C.wood);for(let i=0;i<5;i++)sphere(2.65+i*.10,1.16,-1.77,.075,.065,.075,i%2?C.olive:'#B76548');cylinder(4.17,1.18,-1.65,.16,.27,C.steel,.19);box(4.19,1.14,-2.02,.4,.04,.30,C.black);
 // Half-height partition with an open pass and brass uprights.
 box(5.55,.50,-.68,.68,1.0,2.95,C.green);box(5.55,1.05,-.68,.82,.10,3.08,C.wood);for(let i=0;i<3;i++)box(5.58,1.74,-1.94+i*1.28,.075,1.35,.075,C.gold);box(5.58,2.42,-.66,.075,.08,2.75,C.gold);
 plant(-5.18,3.65,.83);plant(5.10,3.48,1.0);plant(4.9,.52,.75);plant(-.35,-3.76,.6);plant(-5.2,-3.58,.64);
 // Front threshold and edge detail.
 box(0,.03,4.40,4.2,.06,.28,C.gold);box(0,-.12,4.65,3.4,.12,.40,C.cream);
 return new Float32Array(vertices);
}
const vertex=`attribute vec3 aPos;attribute vec3 aNormal;attribute vec3 aColor;uniform mat4 uVP;varying vec3 vNormal;varying vec3 vColor;varying vec3 vPos;void main(){vNormal=aNormal;vColor=aColor;vPos=aPos;gl_Position=uVP*vec4(aPos,1.0);}`;
const fragment=`precision mediump float;varying vec3 vNormal;varying vec3 vColor;varying vec3 vPos;void main(){vec3 n=normalize(vNormal);float key=max(dot(n,normalize(vec3(-0.45,0.90,0.55))),0.0);float fill=max(dot(n,normalize(vec3(0.8,0.5,-0.4))),0.0);float ao=mix(0.84,1.0,clamp((vPos.y+0.05)*1.6,0.0,1.0));vec3 lit=vColor*(0.69+0.36*key+0.13*fill)*ao;lit+=vec3(0.025,0.014,0.0)*key;gl_FragColor=vec4(clamp(lit,0.0,1.0),1.0);}`;
function matrixMul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o;}
function view(eye,target){const z=norm(sub(eye,target)),x=norm(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]);}
function ortho(w,h,n=.1,f=100){return new Float32Array([2/w,0,0,0,0,2/h,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1]);}
export const VIEWS={overview:{angle:.62,pitch:.57,span:12.9,target:[0,1.18,0]},dining:{angle:.83,pitch:.40,span:8.5,target:[-2.5,1.05,1.25]},kitchen:{angle:.94,pitch:.56,span:8.1,target:[2.4,1.18,-2.05]},plan:{angle:.002,pitch:1.49,span:10.8,target:[0,0,0]}};
export function createRestaurantRenderer(canvas){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,powerPreference:'low-power'});if(!gl)throw Error('WebGL unavailable');
 function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){const e=gl.getShaderInfoLog(s);gl.deleteShader(s);throw Error(e)}return s;}
 const vs=shader(gl.VERTEX_SHADER,vertex),fs=shader(gl.FRAGMENT_SHADER,fragment),program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
 const data=model(),buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);for(const [name,offset] of [['aPos',0],['aNormal',12],['aColor',24]]){const i=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,offset)}
 const vp=gl.getUniformLocation(program,'uVP');gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
 return {draw({angle,pitch,span,target}){const {width,height}=canvas.getBoundingClientRect();if(!width||!height)return;const dpr=Math.min(window.devicePixelRatio||1,1.65,Math.sqrt(1050000/(width*height)));const w=Math.max(1,Math.round(width*dpr)),h=Math.max(1,Math.round(height*dpr));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const distance=25,eye=[target[0]+Math.sin(angle)*Math.cos(pitch)*distance,target[1]+Math.sin(pitch)*distance,target[2]+Math.cos(angle)*Math.cos(pitch)*distance];const aspect=w/h;const heightSpan=span*Math.max(1,1.25/aspect);gl.uniformMatrix4fv(vp,false,matrixMul(ortho(heightSpan*aspect,heightSpan),view(eye,target)));gl.drawArrays(gl.TRIANGLES,0,data.length/9);},dispose(){gl.deleteBuffer(buf);gl.deleteProgram(program);}};
}
