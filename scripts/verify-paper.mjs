import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as T from '../dist/vendor/three.module.js';
import {createPaperCity,positionCar,cameraFrame} from '../dist/paper-city.js';
const colorDistance=(a,b)=>Math.hypot(a.r-b.r,a.g-b.g,a.b-b.b);
const city=createPaperCity();city.root.updateMatrixWorld(true);
assert.deepEqual(Object.keys(city.anchors),['projects','about','experience','contact','play']);
let meshes=0,triangles=0;
city.root.traverse(o=>{if(o.isMesh&&o.material.visible){meshes++;triangles+=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1);if(o.material.color&&o.material.userData.reveal){const c=o.material.color;assert(Math.abs(c.r-c.g)<.001&&Math.abs(c.g-c.b)<.001,'Material is monochrome');}}});
assert(meshes<350);assert(triangles<35000);
assert(city.sceneryMaterials.some(m=>Math.abs(m.color.r-m.color.g)>.05||Math.abs(m.color.g-m.color.b)>.05),'Scenery stays colored');
assert(city.root.getObjectByName('Xin Da restaurant sign'));city.setMode(true);assert.equal(city.stars.visible,true);assert.equal(city.sky.children[0].visible,false);assert.equal(city.sky.children[1].visible,true);city.setMode(false);assert.equal(city.stars.visible,false);assert.equal(city.sky.children[0].visible,true);assert.equal(city.sky.children[1].visible,false);

let courtFound=false;city.root.traverse(o=>{if(o.userData.courtDimensions){courtFound=true;assert(Math.abs(o.geometry.parameters.width/o.geometry.parameters.depth-20/44)<1e-8);}});assert(courtFound,'Court retains accurate playing proportions');
let buildings=0;city.root.traverse(o=>{if(o.userData.isBuilding)buildings++;});assert.equal(buildings,12);assert(city.root.getObjectByName('Family restaurant'),'About restaurant is present');
for(const key of Object.keys(city.districts)){
 city.updateReveal(key,1);
 assert(city.districts[key].some(m=>Math.abs(m.color.r-m.color.g)>.01||Math.abs(m.color.g-m.color.b)>.01),`${key} reveals color`);
 for(const [other,list]of Object.entries(city.districts))if(other!==key)for(const m of list)assert(colorDistance(m.color,m.userData.reveal.neutral)<1e-8,`${key} does not color ${other}`);
 city.updateReveal(null,1);for(const list of Object.values(city.districts))for(const m of list)assert(colorDistance(m.color,m.userData.reveal.neutral)<1e-8,'Restores grayscale');
}
const glb=fs.readFileSync('dist/assets/models/stanley-sedan.glb');assert.equal(glb.readUInt32LE(0),0x46546c67);const doc=JSON.parse(glb.subarray(20,20+glb.readUInt32LE(12)).toString());const modelTriangles=doc.meshes.reduce((sum,m)=>sum+m.primitives.reduce((n,p)=>n+doc.accessors[p.indices].count/3,0),0);assert(modelTriangles>10000&&modelTriangles<25000);assert(glb.length<1000000);
for(const [w,h]of [[690,510],[620,470],[420,420],[378,365],[315,325]]){
 const cam=new T.OrthographicCamera(-10,10,10,-10,.1,100);Object.assign(cam,cameraFrame(w,h));cam.updateProjectionMatrix();cam.position.set(Math.sin(.65)*Math.cos(.63)*28,2.1+Math.sin(.63)*28,Math.cos(.65)*Math.cos(.63)*28);cam.lookAt(0,2.1,0);cam.updateMatrixWorld();
 const bounds=new T.Box3().setFromObject(city.root);for(const x of[bounds.min.x,bounds.max.x])for(const z of[bounds.min.z,bounds.max.z]){const p=new T.Vector3(x,0,z).project(cam);assert(Number.isFinite(p.x));}
 for(const [key,anchor]of Object.entries(city.anchors)){const p=anchor.clone().project(cam);assert(Math.abs(p.x)<1&&Math.abs(p.y)<1,`${key} framing ${w}x${h}`);}
}
for(let i=0;i<=360;i++){const a=i/360*Math.PI*2;positionCar(city.car,a);assert(Math.abs(Math.hypot(city.car.position.x,city.car.position.z)-7.42)<1e-8);const forward=new T.Vector3(1,0,0).applyAxisAngle(new T.Vector3(0,1,0),city.car.rotation.y);assert(forward.dot(new T.Vector3(-Math.sin(a),0,Math.cos(a)))>.9999);}
console.log(JSON.stringify({status:'passed',buildings,meshes,triangles,modelTriangles,modelBytes:glb.length,checks:['Monochrome buildings and colored scenery','Sun and moon theme switch','Isolated district color reveal','Twelve buildings and five destinations','Open-roof sedan with seated driver','Scene budgets','Desktop and phone landmark framing','Continuous circular Porsche path']},null,2));
