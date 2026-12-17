import * as T from './vendor/three.module.js';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';

export const palette = {navy:0x39445b, navyDark:0x283347, rose:0xa56c7c, roseLight:0xc38d98, cream:0xcfc0a6, green:0x658371, leaf:0x7f9d7b, pavement:0x7f7b7c, road:0x3b4354, curb:0xb5b0a4, pink:0x977384};
const materialCache=new Map(), geometryCache=new Map();
function mat(color,extra={}){const key=JSON.stringify([color,extra]);if(!materialCache.has(key))materialCache.set(key,new T.MeshStandardMaterial({color,roughness:.8,...extra}));return materialCache.get(key);}
function geom(w,h,d,r=0){const k=[w,h,d,r].join();if(!geometryCache.has(k))geometryCache.set(k,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d));return geometryCache.get(k);}
function box(parent,w,h,d,x,y,z,color,r=.06,extra={}){const m=new T.Mesh(geom(w,h,d,Math.min(r,w/4,h/4,d/4)),mat(color,extra));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function cylinder(parent,rt,rb,h,x,y,z,color,n=32){const key=['cylinder',rt,rb,h,n].join();if(!geometryCache.has(key))geometryCache.set(key,new T.CylinderGeometry(rt,rb,h,n));const m=new T.Mesh(geometryCache.get(key),mat(color));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function sphere(parent,r,x,y,z,color,sx=1,sy=1,sz=1){const key='sphere'+r;if(!geometryCache.has(key))geometryCache.set(key,new T.SphereGeometry(r,16,12));const m=new T.Mesh(geometryCache.get(key),mat(color));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;parent.add(m);return m;}
function group(parent,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;}
function ring(parent,inner,outer,y,color){const m=new T.Mesh(new T.RingGeometry(inner,outer,128),mat(color));m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;parent.add(m);return m;}
function windows(parent,w,h,d,rows,cols,glow){for(let side=0;side<4;side++){const count=side%2?Math.max(2,Math.round(cols*d/w)):cols;for(let r=0;r<rows;r++)for(let c=0;c<count;c++){
const u=((c+.5)/count-.5)*(side%2?d:w)*.82,y=.65+(h-.9)*(r+.35)/rows;
const lit=(r*7+c*3+side)%5!==0;const color=lit?0xe0c89d:0x4a5363;
const win=box(parent,side%2?.025:.20,.31,side%2?.20:.025,side===1?w/2+.014:side===3?-w/2-.014:u,y,side===0?d/2+.014:side===2?-d/2-.014:u,color,0,{emissive:lit?0xcba175:0x000000,emissiveIntensity:lit?.22:0});if(lit)glow.push(win.material);
}}}
function building(parent,x,z,w,h,d,color,glow){const g=group(parent,x,0,z);box(g,w,h,d,0,h/2,0,color,.24);box(g,w+.16,.16,d+.16,0,h+.02,0,palette.cream,.045);box(g,w+.15,.16,d+.15,0,.13,0,palette.navyDark,.04);windows(g,w,h,d,Math.round(h*1.3),Math.max(2,Math.round(w*1.6)),glow);return g;}
function tree(parent,x,z,s=1){const g=group(parent,x,.1,z);cylinder(g,.12,.15,1.1*s,0,.5*s,0,0x6a5651,8);sphere(g,.63*s,0,1.42*s,0,palette.leaf,1,.95,1);sphere(g,.48*s,.27*s,1.17*s,.06,0x63856c);sphere(g,.38*s,-.28*s,1.1*s,.08,0x739271);return g;}
function bench(parent,x,z,rot=0){const g=group(parent,x,0,z);g.rotation.y=rot;for(let i=0;i<3;i++)box(g,1.0,.07,.12,0,.42,(i-1)*.15,0x9c7d68,.025);box(g,1,.36,.09,0,.65,-.23,0x9c7d68,.025);for(const a of[-.37,.37]){box(g,.06,.4,.38,a,.2,0,0x303947,.02);box(g,.06,.55,.06,a,.37,-.23,0x303947,.02);}return g;}
function lamp(parent,x,z,glow){const g=group(parent,x,0,z);cylinder(g,.04,.06,1.7,0,.85,0,0x394250,8);box(g,.4,.06,.08,.17,1.7,0,0x394250,.02);const l=box(g,.26,.09,.2,.28,1.66,0,0xefe2bc,.035,{emissive:0xfbe1a7,emissiveIntensity:.6});glow.push(l.material);}
export function buildCar(){
const car=new T.Group();car.name='Porsche 911';const body=group(car,0,.08,0);
// Original stylized 911 silhouette: low nose, rounded fenders and a sloping fastback.
const shape=new T.Shape();shape.moveTo(-1.12,.22);shape.bezierCurveTo(-1.27,.28,-1.26,.52,-1.08,.58);shape.lineTo(-.7,.6);shape.bezierCurveTo(-.46,1.17,.08,1.21,.48,.77);shape.bezierCurveTo(.66,.58,1.08,.66,1.18,.48);shape.lineTo(1.22,.26);shape.quadraticCurveTo(1.0,.16,.8,.18);shape.lineTo(-.9,.18);shape.closePath();
const bodyGeo=new T.ExtrudeGeometry(shape,{depth:.85,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:3,steps:1,curveSegments:12});bodyGeo.translate(0,0,-.425);const shell=new T.Mesh(bodyGeo,mat(0xc58e9c,{metalness:.3,roughness:.34}));shell.castShadow=true;body.add(shell);
// The glass canopy follows the fastback, leaving a painted roof strip.
const glassShape=new T.Shape();glassShape.moveTo(-.59,.64);glassShape.quadraticCurveTo(-.44,1.03,-.08,1.045);glassShape.quadraticCurveTo(.18,1.03,.45,.69);glassShape.lineTo(-.59,.64);
for(const side of[-1,1]){const gl=new T.Mesh(new T.ShapeGeometry(glassShape),mat(0x263c4e,{metalness:.3,roughness:.25,side:T.DoubleSide}));gl.position.z=side*.489;body.add(gl);box(body,.06,.35,.035,-.09,.83,side*.5,0xc58e9c,.01);box(body,.18,.10,.10,.33,.68,side*.56,0xc58e9c,.035);}
const wind=box(body,.41,.025,.72,.38,.83,0,0x314d5f,.025,{metalness:.3,roughness:.25});wind.rotation.z=-.83;
const rear=box(body,.43,.025,.69,-.58,.8,0,0x314d5f,.02);rear.rotation.z=.86;
box(body,.29,.065,.77,-.07,1.08,0,0xc58e9c,.04);
for(const side of[-1,1])for(const x of[-.77,.78]){const tire=new T.Mesh(new T.CylinderGeometry(.255,.255,.15,20),mat(0x20242d));tire.rotation.x=Math.PI/2;tire.position.set(x,.28,side*.49);tire.castShadow=true;car.add(tire);const hub=new T.Mesh(new T.CylinderGeometry(.158,.158,.163,12),mat(0xc2bbae,{metalness:.65,roughness:.35}));hub.rotation.x=Math.PI/2;hub.position.copy(tire.position);car.add(hub);}
for(const side of[-1,1]){const head=sphere(body,.13,1.105,.48,side*.3,0xf3dfaf,.28,1,1);head.material=mat(0xf4dba3,{emissive:0xf1cf8a,emissiveIntensity:.75});box(body,.04,.07,.26,-1.17,.43,side*.26,0xe6817c,.015,{emissive:0xb93d42,emissiveIntensity:.6});box(body,.06,.09,.14,-1.13,.18,side*.27,0x707581,.01);}
box(body,.055,.075,.73,1.22,.27,0,0x353c47,.02);box(body,.06,.07,.8,-1.2,.31,0,0x353c47,.02);box(body,.24,.06,.92,-.88,.7,0,0xbf8997,.025);for(const z of[-.31,.31])box(body,.05,.14,.04,-.87,.63,z,0xa77386,.01);
car.scale.setScalar(.9);return car;
}
export function createCity(){
const root=new T.Group();const glow=[],hitTargets=[],anchors={};
// A thin slab with a perfectly flat underside, rather than a rocky island.
cylinder(root,8.85,8.85,.46,0,-.27,0,palette.pink,128);cylinder(root,8.88,8.88,.12,0,.02,0,palette.curb,128);cylinder(root,8.69,8.69,.08,0,.12,0,palette.pavement,128);
ring(root,6.55,8.28,.17,palette.road);ring(root,6.40,6.57,.18,palette.curb);ring(root,8.28,8.4,.18,palette.curb);
for(let i=0;i<52;i++){const a=i/52*Math.PI*2;const dash=box(root,.35,.008,.055,Math.cos(a)*7.42,.184,Math.sin(a)*7.42,0xc3bda7,.005);dash.rotation.y=-a-Math.PI/2;}
// Tiny zebra crossings lead to the four useful corners of the portfolio.
for(const a of[.15,2.1,3.65,5.1])for(let j=-3;j<=3;j++){const rad=6.62+j*.22+.8;const stripe=box(root,.58,.012,.12,Math.cos(a)*rad,.19,Math.sin(a)*rad,0xd1c9b6,.005);stripe.rotation.y=-a;}
cylinder(root,6.25,6.25,.13,0,.22,0,0x9b9791,96);
// Two quiet pedestrian streets cut across the block.
box(root,1.0,.025,11,0,.3,0,0xaaa59a,.015);box(root,10,.025,.8,0,.305,.55,0xaaa59a,.015);
const central=group(root,-.4,.3,-2.5);box(central,2.05,4.8,1.95,0,2.4,0,palette.navy,.24);windows(central,2.05,4.8,1.95,6,3,glow);box(central,1.65,.85,1.6,0,5.18,0,palette.navy,.1);windows(central,1.65,1.1,1.6,2,3,glow);box(central,1.12,.65,1.1,0,5.89,0,palette.navy,.09);box(central,.67,.55,.65,0,6.47,0,palette.cream,.07);cylinder(central,.07,.14,1.18,0,7.1,0,0xbfb5a4,12);
const studio=building(root,-3.05,.9,2.4,3.45,2.05,palette.rose,glow);studio.position.y=.3;
for(let y=1.05;y<3.4;y+=.75)box(studio,2.5,.09,2.15,0,y,0,0x935e70,.025);
// Shopfront, striped awning, arched door and roof garden.
box(studio,1.95,.45,.12,0,.57,1.09,0x313f45,.04);for(let i=0;i<9;i++){const awn=box(studio,.23,.08,.58,(i-4)*.23,.96,1.23,i%2?0xd7bbac:0x799481,.015);awn.rotation.x=.2;}
box(studio,.5,.7,.09,0,.39,1.1,0x33434c,.06);box(studio,.07,.05,.04,.16,.42,1.17,0xe9caa0,.01);
box(studio,1.55,.1,1.35,0,3.6,0,0x67816d,.05);for(let i=0;i<3;i++)sphere(studio,.25,(i-1)*.4,3.86,0,0x8a9f7c,1,.8,1);
const home=building(root,2.15,2.3,2.05,2.6,1.85,0xb78e82,glow);home.position.y=.3;box(home,2.15,.15,1.95,0,1.0,0,0xbda596,.03);box(home,.65,.85,.1,0,.45,1.0,0x47545b,.08);box(home,.8,.15,.4,0,.13,1.11,0xd0b9a4,.04);box(home,.95,.13,.6,0,.07,1.18,0xb3a393,.025);
for(const x of[-.68,.68]){box(home,.51,.19,.28,x,1.7,1.0,0x714b58,.035);sphere(home,.22,x,1.87,1.04,0x8a9b72,1,.5,.6);}
const back=building(root,-3.0,-2.45,1.7,2.9,1.65,0x687c7d,glow);back.position.y=.3;
const east=building(root,2.5,-1.9,2,3.7,1.9,0x7b738d,glow);east.position.y=.3;box(east,2.05,.2,1.98,0,3.5,0,0x9a8e9f,.05);
const water=group(east,.1,3.8,0);for(const x of[-.4,.4])for(const z of[-.4,.4])box(water,.06,.5,.06,x,.25,z,0x414953,.01);cylinder(water,.54,.54,.72,0,.87,0,0x9a796d,20);cylinder(water,.57,.57,.06,0,1.24,0,0xc3a99b,24);cylinder(water,0,.61,.38,0,1.44,0,0x5e6570,24);
// Compact fire escapes on the studio's west facade.
for(let i=0;i<3;i++){box(studio,.48,.06,.95,-1.41,1.0+i*.75,0,0x4b4855,.01);for(const z of[-.43,.43])box(studio,.025,.32,.025,-1.6,1.15+i*.75,z,0x514855,0);const stair=box(studio,.05,.9,.05,-1.6,1.4+i*.75,.05,0x514855,0);stair.rotation.x=.4;}
// A tiny corner park, mailbox and a pickleball court.
box(root,2.1,.08,2.8,3.7,.34,-.1,0x6c826f,.3);tree(root,4.3,-.8,.8);tree(root,4.1,1.0,.65);bench(root,3.25,-.2,Math.PI/2);
const mail=group(root,4.7,.33,-2.5);box(mail,.55,.8,.5,0,.45,0,0x627b88,.14);box(mail,.4,.08,.06,0,.68,.27,0x263b4b,.02);box(mail,.2,.3,.04,0,.32,.27,0xb7c4bd,.02);
box(root,2.45,.025,1.65,-1.4,.35,3.95,0x5e7c75,.1);box(root,2.1,.01,1.4,-1.4,.37,3.95,0x7d9398,.015);for(const z of[3.27,4.63])box(root,2.08,.012,.025,-1.4,.38,z,0xd2d0bd,0);for(const x of[-2.43,-.37])box(root,.025,.012,1.4,x,.38,3.95,0xd2d0bd,0);box(root,.025,.012,1.4,-1.4,.38,3.95,0xd2d0bd,0);box(root,2.2,.3,.025,-1.4,.54,3.95,0x454e56,.01);
for(const[x,z,s]of[[-4.6,-.9,.95],[-4.5,2.9,.8],[-3.3,4.0,.65],[.6,4.8,.75],[.9,-4.7,.85],[3.9,-3.8,.8],[-2.4,-4.7,.6]])tree(root,x,z,s);
bench(root,.7,2.3,Math.PI/2);bench(root,-4.2,-3.8,.5);for(const[x,z]of[[-5.4,.2],[5.5,1.0],[.4,-5.55],[-.7,5.65]])lamp(root,x,z,glow);
// Soft shrubs, roof equipment and a few familiar city details.
for(const x of[-4.2,-3.55,-2.9])sphere(root,.26,x,.6,-4.0,0x7e9176,1.2,.7,1);
box(back,.8,.27,.65,.2,3.1,.1,0x929498,.06);box(home,.4,.6,.4,.62,2.85,-.3,0x876b6b,.05);
const anchorsData={projects:[-3.1,4.45,1.15],about:[2.15,3.65,2.3],experience:[-.4,8.0,-2.5],contact:[4.7,1.9,-2.5]};
const hitData={projects:[-3.05,2.1,.9,2.5,3.9,2.2],about:[2.15,1.7,2.3,2.2,3.0,2],experience:[-.4,3.7,-2.5,2.1,7.6,2],contact:[4.7,.9,-2.5,1.1,1.8,1.1]};
for(const[key,pos]of Object.entries(anchorsData))anchors[key]=new T.Vector3(...pos);
for(const[key,[x,y,z,w,h,d]]of Object.entries(hitData)){const hit=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({visible:false}));hit.position.set(x,y,z);hit.userData.section=key;root.add(hit);hitTargets.push(hit);}
const car=buildCar();root.add(car);const carHit=new T.Mesh(new T.BoxGeometry(2.1,1.3,1.15),new T.MeshBasicMaterial({visible:false}));carHit.position.y=.5;carHit.userData.section='car';car.add(carHit);hitTargets.push(carHit);
batchStaticMeshes(root,car);
return {root,car,glow:[...new Set(glow)],anchors,hitTargets};
}
export function positionCar(car,angle){car.position.set(Math.cos(angle)*7.42,.21,Math.sin(angle)*7.42);car.rotation.y=-angle-Math.PI/2;}
export function cameraFrame(width,height,zoom=1){const aspect=width/Math.max(height,1);const vertical=Math.max(18.5,20.5/aspect)/zoom;return {left:-vertical*aspect/2,right:vertical*aspect/2,top:vertical/2,bottom:-vertical/2};}

// Batch repeated windows, foliage and street details to keep mobile draw calls low.
function batchStaticMeshes(root,car){
root.updateMatrixWorld(true);const batches=new Map();root.traverse(o=>{if(!o.isMesh||!o.material.visible)return;let p=o;while(p){if(p===car)return;p=p.parent;}const key=o.geometry.uuid+o.material.uuid;if(!batches.has(key))batches.set(key,[]);batches.get(key).push(o);});
for(const meshes of batches.values()){if(meshes.length<3)continue;const inst=new T.InstancedMesh(meshes[0].geometry,meshes[0].material,meshes.length);inst.castShadow=true;inst.receiveShadow=true;meshes.forEach((m,i)=>{inst.setMatrixAt(i,m.matrixWorld);m.removeFromParent();});inst.computeBoundingSphere();root.add(inst);}
}
