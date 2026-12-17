import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as T from '../dist/vendor/three.module.js';
import {GLTFLoader} from '../dist/vendor/GLTFLoader.js';
import {rigSedan,rollWheels} from '../dist/sedan-details.js';
const bytes=fs.readFileSync('dist/assets/models/stanley-sedan.glb');
const gltf=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const model=gltf.scene,car=new T.Group();car.position.set(3,.21,5);car.rotation.y=1.4;car.add(model);model.scale.setScalar(.86);car.updateMatrixWorld(true);
const rig=rigSedan(model);assert.equal(rig.wheels.length,4);assert.equal(rig.lamps.length,2);
for(const w of rig.wheels){assert.equal(w.pivot.children.length,8,'Tire, hub, base and five spokes rotate together');}
const before=rig.wheels.map(w=>w.pivot.quaternion.clone());rollWheels(rig.wheels,.25);
rig.wheels.forEach((w,i)=>assert(w.pivot.quaternion.angleTo(before[i])>.1));
for(const lamp of rig.lamps){const lens=model.getObjectByName(lamp.name.slice('Aligned '.length));const bounds=lens.geometry.boundingBox;const front=lens.localToWorld(new T.Vector3(bounds.max.x,(bounds.min.y+bounds.max.y)/2,(bounds.min.z+bounds.max.z)/2));model.worldToLocal(front);assert(lamp.position.distanceTo(front)<.01,'Lamp sits on actual front lens');assert(lamp.target.position.x-lamp.position.x<.8,'Beam lands close to the bumper');}
console.log('Sedan checks passed: four complete spinning wheels and two lens-aligned headlights.');
