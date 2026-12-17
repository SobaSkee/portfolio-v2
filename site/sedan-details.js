import * as T from './vendor/three.module.js';
// Keep all moving parts and lamps in the model's coordinate system.
export function rigSedan(model){
 model.updateWorldMatrix(true,true);
 const meshes=[];model.traverse(o=>{if(o.isMesh)meshes.push(o);});
 const tires=meshes.filter(o=>o.name.startsWith('Road_tire'));
 const wheels=tires.map((tire,i)=>{
  const pivot=new T.Group();pivot.name=`Spinning wheel ${i+1}`;
  pivot.position.copy(model.worldToLocal(tire.getWorldPosition(new T.Vector3())));
  model.add(pivot);pivot.updateWorldMatrix(true,false);
  return {pivot,radius:.255*model.scale.x};
 });
 for(const mesh of meshes.filter(o=>/^(Road_tire|Silver_five.spoke_wheel_base|Alloy_spoke|Small_alloy_center)/.test(o.name))){
  const local=model.worldToLocal(mesh.getWorldPosition(new T.Vector3()));
  const wheel=wheels.reduce((best,w)=>!best||local.distanceToSquared(w.pivot.position)<local.distanceToSquared(best.pivot.position)?w:best,null);
  wheel?.pivot.attach(mesh);
 }
 const lamps=meshes.filter(o=>o.name.startsWith('Headlight_Lens')).map(lens=>{
  lens.geometry.computeBoundingBox();
  const box=lens.geometry.boundingBox,front=new T.Vector3(box.max.x,(box.min.y+box.max.y)/2,(box.min.z+box.max.z)/2);
  lens.localToWorld(front);model.worldToLocal(front);
  const lamp=new T.SpotLight(0xffe3a4,14,2.5,.48,.85,1.2);lamp.name=`Aligned ${lens.name}`;lamp.position.copy(front);lamp.position.x+=.006;
  lamp.target.position.set(lamp.position.x+.72,-.08/model.scale.x,lamp.position.z);
  model.add(lamp,lamp.target);return lamp;
 });
 return {wheels,lamps};
}
export function rollWheels(wheels,distance){for(const wheel of wheels)wheel.pivot.rotateZ(-distance/wheel.radius);}
