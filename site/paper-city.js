import * as T from './vendor/three.module.js';
import {buildCar,positionCar,cameraFrame} from './city.js';
export {positionCar,cameraFrame};
const ink=0x383838,paper=0xf4f3f0;
const materials=new Map(),geometries=new Map();
function mat(color){if(!materials.has(color)){const c=new T.Color(color);const l=.2126*c.r+.7152*c.g+.0722*c.b;c.setRGB(l,l,l);const m=new T.MeshStandardMaterial({color:c,roughness:1,metalness:0,flatShading:true});m.userData.sourceHex=color;materials.set(color,m);}return materials.get(color);}
function mesh(parent,geo,color,x=0,y=0,z=0,edge=false){const m=new T.Mesh(geo,mat(color));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);if(edge){const e=new T.LineSegments(new T.EdgesGeometry(geo,28),new T.LineBasicMaterial({color:0x858580,transparent:true,opacity:.42}));m.add(e);}return m;}
function box(p,w,h,d,x,y,z,c=paper,edge=false){const key=[w,h,d].join();if(!geometries.has(key))geometries.set(key,new T.BoxGeometry(w,h,d));return mesh(p,geometries.get(key),c,x,y,z,edge);}
function group(p,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g;}
function cylinder(p,rt,rb,h,x,y,z,c=paper,n=48){return mesh(p,new T.CylinderGeometry(rt,rb,h,n),c,x,y,z);}
function ring(p,inner,outer,y,c){const m=mesh(p,new T.RingGeometry(inner,outer,128),c,0,y,0);m.rotation.x=-Math.PI/2;m.receiveShadow=true;return m;}
function window(p,x,y,z,w=.23,h=.4,side=false){
 const frame=box(p,side?.025:w+.08,h+.08,side?w+.08:.025,x,y,z,0xfaf9f5);
 const win=box(p,side?.035:w,h,side?w:.035,x+(side?.012:0),y,z+(side?0:.012),0x50514f);
 box(p,side?.045:w,.025,side?w:.045,x+(side?.023:0),y,z+(side?0:.023),0xc3c2bc);
 return frame;
}
function facade(p,w,h,d,rows=3,cols=3){
 for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
 const x=(col-(cols-1)/2)*(w*.76/cols),y=.85+row*(h-1)/rows;
 window(p,x,y,d/2+.02,.23,.38);window(p,w/2+.02,y,(col-(cols-1)/2)*(d*.76/cols),.23,.38,true);
 }
}
function house(root,x,z,w,h,d,color){const g=group(root,x,.31,z);g.userData.isBuilding=true;box(g,w,h,d,0,h/2,0,color,true);facade(g,w,h,d,Math.max(2,Math.floor(h)),w<1.5?2:3);
 box(g,w+.14,.12,d+.14,0,h+.02,0,0xf9f8f5,true);box(g,w+.1,.09,d+.1,0,.08,0,0x8c8c87,true);
 // Layered parapet and a roof scored with a central fold.
 box(g,w-.15,.035,d-.15,0,h+.1,0,0xc7c7c1);box(g,w-.14,.18,.065,0,h+.17,-d/2+.08,0xe7e6e0,true);
 box(g,.065,.18,d-.1,-w/2+.06,h+.17,0,0xd5d4ce,true);box(g,.065,.18,d-.1,w/2-.06,h+.17,0,0xf9f8f4,true);
 return g;}
function tree(root,x,z,s=1){const g=group(root,x,.31,z);const shape=new T.Shape();shape.moveTo(0,2*s);shape.lineTo(.5*s,1.22*s);shape.lineTo(.29*s,1.22*s);shape.lineTo(.68*s,.5*s);shape.lineTo(.08*s,.5*s);shape.lineTo(.08*s,0);shape.lineTo(-.08*s,0);shape.lineTo(-.08*s,.5*s);shape.lineTo(-.68*s,.5*s);shape.lineTo(-.29*s,1.22*s);shape.lineTo(-.5*s,1.22*s);shape.closePath();
 const geo=new T.ExtrudeGeometry(shape,{depth:.035,bevelEnabled:false});
 const a=mesh(g,geo,0x83a17d,0,0,0,true);const b=mesh(g,geo,0xb8c8a0,0,0,0,true);b.rotation.y=Math.PI/2;
 return g;}
function bench(root,x,z,rot=0){const g=group(root,x,.31,z);g.rotation.y=rot;box(g,.9,.06,.36,0,.35,0,0xa1a19a,true);box(g,.9,.29,.04,0,.52,-.18,0xb4b4ae,true);for(const a of[-.32,.32])box(g,.04,.33,.29,a,.16,0,ink);}
function lamp(root,x,z){const g=group(root,x,.31,z);box(g,.04,1.6,.04,0,.8,0,ink);box(g,.4,.04,.04,.18,1.6,0,ink);const lens=box(g,.27,.045,.22,.27,1.56,0,0xf0ca80,true);lens.userData.lampLens=true;}
export function createPaperCity(){
 const root=new T.Group(),hitTargets=[],anchors={},districts={},revealMaterials=[];
 // Thin stacked cardstock, each layer with a visible cut edge and flat underside.
 cylinder(root,8.85,8.85,.10,0,-.11,0,0xc9c9c3,128);
 cylinder(root,8.89,8.89,.06,.025,-.02,.025,0xf8f7f2,128);
 cylinder(root,8.82,8.82,.055,0,.05,0,0xd9d9d2,128);
 cylinder(root,8.74,8.74,.035,0,.1,0,0xf8f7f3,128);
 ring(root,6.55,8.27,.13,0x536276);ring(root,6.48,6.58,.14,0xe9e9e3);ring(root,8.27,8.36,.14,0xe9e9e3);
 for(let i=0;i<56;i++){const a=i/56*Math.PI*2;const dash=box(root,.3,.007,.035,Math.cos(a)*7.42,.145,Math.sin(a)*7.42,0xf8f8f2);dash.rotation.y=-a-Math.PI/2;}
 for(const a of[.15,2.1,3.65,5.1])for(let j=-3;j<=3;j++){const rad=7.4+j*.2;const m=box(root,.48,.008,.09,Math.cos(a)*rad,.151,Math.sin(a)*rad,0xf9f9f5);m.rotation.y=-a;}
 cylinder(root,6.28,6.28,.10,0,.2,0,0xe4e4dd,96);box(root,.9,.015,10.9,0,.26,0,0xf9f8f3);box(root,10.8,.015,.8,0,.27,.8,0xf8f7f3);
 const studio=house(root,-3,1,2.4,3.2,2.1,0xe5e5de);
 box(studio,1.9,.55,.04,0,.48,1.1,0x555653);for(let i=0;i<8;i++){const a=box(studio,.245,.035,.65,(i-3.5)*.245,.96,1.24,i%2?0x777873:0xf7f7f2,true);a.rotation.x=.26;}
 box(studio,1.1,.26,.035,0,1.28,1.08,0xf7f7f1,true);
 // A neighborhood Chinese restaurant: curved tile eaves, lanterns, lattice windows, and a welcoming double door.
 const home=group(root,2.1,.31,2.4);home.name='Family restaurant';home.userData.isBuilding=true;
 box(home,2.2,2.05,1.85,0,1.025,0,0xf0e8d9,true);
 box(home,2.3,.13,1.95,0,.08,0,0xd3c8b4,true);
 // Two simple latticed upper windows.
 for(const x of[-.64,.64]){box(home,.55,.58,.035,x,1.56,.95,0x69665e);for(const dx of[-.18,0,.18])box(home,.025,.58,.045,x+dx,1.56,.98,0xddd1bb);for(const y of[1.4,1.7])box(home,.55,.025,.045,x,y,.98,0xddd1bb);}
 for(const x of[-.24,.24]){box(home,.44,.92,.04,x,.58,.96,0x675c4f);box(home,.31,.55,.045,x,.73,.99,0xe0d4bd);box(home,.025,.62,.055,x,.73,1.02,0x6e5b43);box(home,.31,.025,.055,x,.73,1.02,0x6e5b43);}
 const restaurantSign=box(home,1.6,.3,.08,0,1.16,1.16,0xf7f4eb,true);restaurantSign.name='Xin Da restaurant sign';
 if(typeof document!=='undefined'){
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
  function drawSign(){const ctx=canvas.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,512,128);ctx.fillStyle='#242424';ctx.font='600 116px PublicSans, Arial, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.save();ctx.translate(256,64);ctx.scale(460/ctx.measureText('Xin Da').width,1);ctx.fillText('Xin Da',0,2);ctx.restore();texture.needsUpdate=true;}
  drawSign();document.fonts?.load('600 116px PublicSans').then(drawSign);
  const lettering=new T.Mesh(new T.PlaneGeometry(1.55,.28),new T.MeshBasicMaterial({map:texture,side:T.DoubleSide,toneMapped:false}));lettering.position.set(0,1.16,1.205);lettering.name='Xin Da lettering';home.add(lettering);
 }
 for(const x of[-1,1]){box(home,.06,1.15,.06,x,.7,1.08,0x89513e);box(home,.15,.05,.15,x,.13,1.08,0xded2bd);}
 function eave(y,w,d){
  const positions=[],indices=[],nx=16,nz=12;
  for(let iz=0;iz<=nz;iz++)for(let ix=0;ix<=nx;ix++){const u=ix/nx*2-1,v=iz/nz*2-1,t=Math.max(Math.abs(u),Math.abs(v));positions.push(u*w/2,y+.6*(1-t)+.22*(Math.pow(u,8)+Math.pow(v,8)),v*d/2);}
  for(let iz=0;iz<nz;iz++)for(let ix=0;ix<nx;ix++){const a=iz*(nx+1)+ix,b=a+1,c=a+nx+1;indices.push(a,c,b,b,c,c+1);}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setIndex(indices);geo.computeVertexNormals();const roof=mesh(home,geo,0x9b5545);roof.material=roof.material.clone();roof.material.side=T.DoubleSide;
  for(const z of[-d/2,d/2]){const points=[];for(let i=0;i<=24;i++){const u=i/12-1;points.push(new T.Vector3(u*w/2,y+.22*(1+Math.pow(u,8)),z));}const trim=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),24,.035,4,false),mat(0xd4b08b));home.add(trim);}
  // Tile seams follow the pitched roof surface.
  for(let ix=1;ix<12;ix++){const u=ix/6-1,points=[];for(let i=0;i<=16;i++){const v=i/8-1,t=Math.max(Math.abs(u),Math.abs(v));points.push(new T.Vector3(u*w/2,y+.6*(1-t)+.22*(Math.pow(u,8)+Math.pow(v,8))+.012,v*d/2));}mesh(home,new T.TubeGeometry(new T.CatmullRomCurve3(points),16,.012,3,false),0xc08768);}
 }
 eave(1.15,2.65,2.22);eave(2.13,2.72,2.3);
 for(const x of[-.88,.88]){box(home,.018,.28,.018,x,1.11,1.2,0x6f5746);const lantern=mesh(home,new T.SphereGeometry(.15,12,8),0xbc644b,x,.9,1.2);lantern.scale.set(.82,1.12,.82);for(const y of[.74,1.06])cylinder(home,.075,.075,.035,x,y,1.2,0xd4af70,10);box(home,.025,.14,.025,x,.64,1.2,0xbb9860);}
 for(let i=0;i<2;i++)box(home,.85+i*.18,.08,.2+i*.2,0,.16-i*.06,1.05+i*.09,0xe8dfce,true);
 const tower=house(root,-.4,-2.5,2.0,4.8,1.9,0xf0f0e8);box(tower,1.65,.62,1.6,0,5.15,0,0xe2e3db,true);box(tower,1.15,.55,1.1,0,5.7,0,0xf5f4ed,true);box(tower,.68,.42,.65,0,6.18,0,0xd0d1ca,true);box(tower,.04,.9,.04,0,6.82,0,0x777a74);
 // A real miniature block: attached brownstones, narrow lots, and roof equipment.
 const row=[];
 for(const [x,h,c]of[[-4.55,2.5,0xbdbfb9],[-3.4,3.1,0xd5d4cd],[-2.25,2.65,0xe4e3db]]){
  const hse=house(root,x,-3.15,1.1,h,1.55,c);row.push(hse);
  box(hse,.42,.7,.035,0,.4,.8,0x555650);
  for(let i=0;i<3;i++)box(hse,.54+i*.1,.075,.17+i*.1,0,.17-i*.055,.9+i*.04,0xe7e7df,true);
  for(let y=1;y<h;y+=.72){box(hse,1.13,.06,1.58,0,y,0,0xc5c6bf);}
  box(hse,.26,.48,.26,.3,h+.3,-.3,0x888b85,true);
 }
 const west=house(root,-4.8,-.7,1.2,2.2,1.4,0xcdcfc6);
 box(west,.8,.42,.03,0,.5,.73,0x6a6d65);const wAwning=box(west,1.12,.035,.4,0,.9,.83,0xf7f6ee,true);wAwning.rotation.x=.24;
 const rear=house(root,.9,-4.4,1.5,3.35,1.25,0xd4d6cc);box(rear,.55,.3,.5,.2,3.7,0,0x9ca096,true);
 const uptown=house(root,3,-4,1.35,2.4,1.3,0xd8d9d0);
 const loft=house(root,4.65,-.1,1.2,2.35,1.4,0xbfc3b8);box(loft,1.04,.38,.035,0,.45,.73,0x656b60);

 const east=house(root,2.6,-1.7,2,3.5,1.9,0xc9cbc4);
 const water=group(east,.1,3.65,0);for(const x of[-.38,.38])for(const z of[-.38,.38])box(water,.04,.55,.04,x,.27,z,ink);
 cylinder(water,.52,.52,.7,0,.88,0,0xe4e4dc,12);cylinder(water,0,.59,.32,0,1.39,0,0x9e9f99,12);
 for(let i=0;i<3;i++){box(studio,.43,.035,.87,-1.4,1+i*.73,0,0x8e9089,true);const stair=box(studio,.035,.85,.035,-1.59,1.4+i*.73,0,ink);stair.rotation.x=.45;}
 // The corner post office is the Hello landmark, with an envelope above the door.
 const mail=house(root,4.0,1.6,1.35,1.5,1.45,0xe6e7dd);
 box(mail,.52,.72,.04,0,.4,.76,0x565f56);box(mail,1.15,.12,1.6,0,1.55,0,0xf5f4ed,true);
 const roof=box(mail,1.48,.055,1.66,0,1.76,0,0xb9c0b0,true);roof.rotation.z=.08;
 const envelope=box(mail,.48,.27,.04,0,1.15,.77,0xf9f7ec,true);
 for(const x of[-.12,.12]){const flap=box(mail,.25,.018,.016,x,1.16,.8,0x60685d);flap.rotation.z=x<0?-.5:.5;}
 const mailbox=group(root,4.85,.3,2.5);box(mailbox,.28,.55,.26,0,.3,0,0x6b7767,true);box(mailbox,.31,.07,.29,0,.61,0,0xe5e9dd,true);
 for(const[x,z,s]of[[-4.6,-.5,.85],[-4.5,2.9,.75],[-3.2,4.1,.63],[.6,4.8,.8],[.1,-4.9,.7],[4,-3.8,.55],[5.0,-.3,.6],[-3.2,-4.8,.6]])tree(root,x,z,s);
 bench(root,.55,2.1,Math.PI/2);bench(root,3.8,.3,Math.PI/2);
 for(const[x,z]of[[-5.4,.1],[5.5,1],[.3,-5.55],[-.7,5.65]])lamp(root,x,z);
 // A clearly marked 20 × 44 proportion pickleball court, with kitchen lines and a real mesh net.
 const court=group(root,-1.4,.28,3.85);
 box(court,2.2,.03,3.8,0,0,0,0xd1d4c8,true);
 box(court,1.85,.015,3.65,0,.025,0,0xaeb4a4);
 const courtSurface=box(court,1.6,.012,3.52,0,.039,0,0x6c9eaa);
 for(const z of[-1.75,1.75,-.56,.56])box(court,1.6,.008,.024,0,.05,z,0xfafaf4);
 for(const x of[-.79,.79])box(court,.024,.008,3.52,x,.05,0,0xfafaf4);
 for(const z of[-1.155,1.155])box(court,.024,.008,1.19,0,.05,z,0xfafaf4);
 for(const x of[-.92,.92])box(court,.035,.43,.035,x,.23,0,0x555d50);
 box(court,1.88,.025,.035,0,.45,0,0xeef1e6);
 for(let i=0;i<15;i++)box(court,.009,.31,.009,-.875+i*.125,.27,0,0x7a8370);
 for(let i=0;i<5;i++)box(court,1.84,.009,.009,0,.12+i*.06,0,0x7a8370);
 // Benches and a low fence make it a pocket recreation park, not a roof detail.
 for(const x of[-1.06,1.06]){box(court,.025,.16,3.7,x,.23,0,0x909887);for(const z of[-1.8,0,1.8])box(court,.035,.6,.035,x,.3,z,0x707a66);}
 const data={projects:[-3,2,1,2.5,3.8,2.3],about:[2.1,1.8,2.4,2.2,3.2,2],experience:[-.4,3.8,-2.5,2.1,7.8,2],contact:[4.0,1.3,1.6,1.5,2.0,1.6],play:[-1.4,.55,3.85,2.6,1,3.6]};
 for(const[key,[x,y,z,w,h,d]]of Object.entries(data)){const hit=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({visible:false}));hit.position.set(x,y,z);hit.userData.section=key;root.add(hit);hitTargets.push(hit);anchors[key]=new T.Vector3(x,y+h/2+.3,z);}

 anchors.play.set(-1.4,.55,3.85);anchors.contact.set(5.1,2.4,2.1);
 // Clone only per district, so hover color never leaks into a different building's shared material.
 function district(key,objects,accent){const byMaterial=new Map();for(const obj of objects){obj.updateWorldMatrix(true,true);const bounds=new T.Box3().setFromObject(obj),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());const target=new T.Mesh(new T.BoxGeometry(size.x+.04,size.y+.04,size.z+.04),new T.MeshBasicMaterial({visible:false}));target.position.copy(center);target.userData.section=key;root.add(target);hitTargets.push(target);obj.traverse(o=>{if(!o.isMesh||!o.material.visible)return;const original=o.material;if(!byMaterial.has(original.uuid)){const m=original.clone(),neutral=m.color.clone();const color=neutral.clone();if(neutral.r>.25)color.lerp(new T.Color(accent),.9);m.userData.reveal={neutral,color};byMaterial.set(original.uuid,m);revealMaterials.push(m);}o.material=byMaterial.get(original.uuid);});}districts[key]=[...byMaterial.values()];}
 district('projects',[studio,west,east,loft],0xc58b77);
 district('experience',[tower,rear,uptown],0x7296ae);
 district('about',[home,...row],0xc49a6f);
 district('contact',[mail,mailbox],0x94aa82);
 district('play',[court],0x73aa8b);
 courtSurface.userData.courtDimensions=[20,44];
 // Blue playing surface appears beneath the monochrome veil.
 courtSurface.material.userData.reveal.color.set(0x6c9eaa);
 function updateReveal(active,amount=1){for(const [key,list]of Object.entries(districts))for(const m of list){const r=m.userData.reveal;m.color.lerp(key===active?r.color:r.neutral,amount);}}
 const car=buildCar();car.traverse(o=>{if(!o.isMesh)return;const c=o.material.color;const l=.2126*c.r+.7152*c.g+.0722*c.b;const body=o.material.metalness===.3&&l>.2;const color=body?0xf7f7f0:l<.13?0x292c29:l<.38?0x656b64:0xd4d7cc;o.material=new T.MeshStandardMaterial({color,roughness:1,metalness:0,flatShading:true});const gray=o.material.color;const value=.2126*gray.r+.7152*gray.g+.0722*gray.b;gray.setRGB(value,value,value);});
 // Fine fold seams and pale body make the original 911 read as cardstock.
 for(const z of[-.44,.44]){const seam=box(car,.62,.008,.008,.45,.57,z,0x777c73);seam.rotation.z=-.08;}
 root.add(car);const hit=new T.Mesh(new T.BoxGeometry(2.5,1.4,1.3),new T.MeshBasicMaterial({visible:false}));hit.position.y=.5;hit.userData.section='car';car.add(hit);hitTargets.push(hit);positionCar(car,1.4);
 // The street stays colorful; the buildings keep their monochrome veil.
 const sceneryCache=new Map(),sceneryMaterials=[];root.traverse(o=>{if(!o.isMesh||!o.material.visible)return;let parent=o,isBuilding=false;while(parent){if(parent.userData.isBuilding){isBuilding=true;break;}parent=parent.parent;}if(isBuilding)return;const original=o.material,key=original.uuid;if(!sceneryCache.has(key)){const m=original.clone();if(m.userData.sourceHex!==undefined)m.color.setHex(m.userData.sourceHex);delete m.userData.reveal;m.userData.scenery=true;sceneryCache.set(key,m);sceneryMaterials.push(m);}o.material=sceneryCache.get(key);});
 const lampMaterials=[];root.traverse(o=>{if(o.userData.lampLens){o.material=o.material.clone();o.material.emissive.set(0xf2ba62);o.material.emissiveIntensity=.15;lampMaterials.push(o.material);}});
 // A tiny cut-paper sun or crescent moon marks the time of day above the neighborhood.
 const sky=group(root,6.5,7.4,-2.4),sun=group(sky),moon=group(sky);
 function skyMesh(parent,geometry,color,x=0,y=0){const m=new T.Mesh(geometry,new T.MeshStandardMaterial({color,roughness:1,side:T.DoubleSide,emissive:color,emissiveIntensity:.18}));m.position.set(x,y,0);parent.add(m);return m;}
 skyMesh(sun,new T.CircleGeometry(.43,32),0xe7b554);
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const ray=skyMesh(sun,new T.PlaneGeometry(.045,.17),0xe7b554,Math.cos(a)*.65,Math.sin(a)*.65);ray.rotation.z=a-Math.PI/2;}
 const skyHit=new T.Mesh(new T.PlaneGeometry(1.65,1.65),new T.MeshBasicMaterial({visible:false,side:T.DoubleSide}));skyHit.userData.section='theme';sky.add(skyHit);hitTargets.push(skyHit);
 const clouds=group(root,0,8.2,-2.4);clouds.name='Daytime paper clouds';
 for(const [x,y,scale]of[[-6.1,.15,.82],[-2.9,1.25,.65]]){const shape=new T.Shape();shape.moveTo(-.9,-.18);shape.bezierCurveTo(-1.35,-.18,-1.35,.4,-.84,.4);shape.bezierCurveTo(-.82,.96,.08,1.02,.25,.48);shape.bezierCurveTo(.88,.72,1.15,-.12,.6,-.18);shape.closePath();const cloud=skyMesh(clouds,new T.ShapeGeometry(shape),0xdde3e8,x,y);cloud.scale.setScalar(scale);}
 const stars=group(root,0,7.1,-1.5);stars.name='Night sky stars';
 const starShape=new T.Shape();for(let i=0;i<8;i++){const angle=i*Math.PI/4,r=i%2?.024:.11;const x=Math.cos(angle)*r,y=Math.sin(angle)*r;if(i===0)starShape.moveTo(x,y);else starShape.lineTo(x,y);}starShape.closePath();
 for(const[x,y,s]of[[-7.3,.1,.75],[-5.9,.9,.6],[-4.2,1.7,.8],[-2.5,.7,.6],[-.8,1.9,.7],[1.2,1.2,.55],[2.9,1.9,.65],[4.9,.8,.6],[6.5,1.5,.7],[7.8,.2,.5]]){const star=skyMesh(stars,new T.ShapeGeometry(starShape),0xdfe7f4,x,y);star.scale.setScalar(s);}
 const crescent=new T.Shape();const angle=Math.acos(.2/.52);crescent.moveTo(.2,.48);crescent.absarc(0,0,.52,angle,-angle,false);crescent.quadraticCurveTo(-.4,0,.2,.48);crescent.closePath();skyMesh(moon,new T.ShapeGeometry(crescent),0xe6e2f1);
 for(const [x,y,r]of[[.62,.38,.035],[-.7,.55,.022],[.5,-.55,.025]])skyMesh(moon,new T.CircleGeometry(r,5),0xe7dec4,x,y);
 function setMode(dark){sun.visible=!dark;moon.visible=dark;stars.visible=dark;clouds.visible=!dark;for(const m of lampMaterials)m.emissiveIntensity=dark?1.4:.15;}
 setMode(false);
 // Repeated windows and road marks share a draw call; folded paper outlines stay separate.
 root.updateMatrixWorld(true);
 const outlines=[];root.traverse(o=>{if(o.isLineSegments)outlines.push(o);});
 const linePoints=[];for(const o of outlines){const a=o.geometry.attributes.position;for(let i=0;i<a.count;i++){const v=new T.Vector3().fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld);linePoints.push(v.x,v.y,v.z);}o.removeFromParent();}
 const lineGeometry=new T.BufferGeometry();lineGeometry.setAttribute('position',new T.Float32BufferAttribute(linePoints,3));root.add(new T.LineSegments(lineGeometry,new T.LineBasicMaterial({color:0x858585,transparent:true,opacity:.42})));
 const batches=new Map();
 root.traverse(o=>{if(!o.isMesh||!o.material.visible)return;let p=o;while(p){if(p===car)return;p=p.parent;}if(o.children.length)return;const key=o.geometry.uuid+o.material.uuid;if(!batches.has(key))batches.set(key,[]);batches.get(key).push(o);});
 for(const list of batches.values()){if(list.length<3)continue;const inst=new T.InstancedMesh(list[0].geometry,list[0].material,list.length);inst.castShadow=true;inst.receiveShadow=true;list.forEach((o,i)=>{inst.setMatrixAt(i,o.matrixWorld);o.removeFromParent();});inst.computeBoundingSphere();root.add(inst);}
 return {root,car,anchors,hitTargets,districts,updateReveal,revealMaterials,sceneryMaterials,sky,stars,clouds,setMode};
}
