import * as T from './vendor/three.module.js';
import {GLTFLoader} from './vendor/GLTFLoader.js';
import {rigSedan,rollWheels} from './sedan-details.js';
import {createPaperCity,positionCar,cameraFrame} from './paper-city.js';
const canvas=document.querySelector('#paper-canvas'),world=document.querySelector('#paper-world');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let renderer,scene,camera,city,frame,last=0,angle=.65,paused=reduced.matches,dragging=false,moved=false,lastPoint;
const state={azimuth:.65,elevation:.63,zoom:1,az:.65,el:.63,z:1};
const pointer=new T.Vector2(),ray=new T.Raycaster(),target=new T.Vector3(0,2.1,0);
const destinations={projects:'work',experience:'experience',about:'about',contact:'contact',play:'about'};
let hovered=null,focused=null;const headlights=[],headlightMaterials=[];let wheels=[];let ambientLight,keyLight;
function highlight(){const key=focused||hovered;document.querySelectorAll('[data-place]').forEach(b=>b.classList.toggle('is-hovered',b.dataset.place===key));return key;}
function announce(text){document.querySelector('#scene-status').textContent=text;}
function setPause(value){paused=value;canvas.setAttribute('aria-label',`Paper New York City neighborhood. Drag or use arrow keys to rotate, plus or minus to zoom. Space to ${value?'resume':'pause'} the car. Select a landmark to explore the portfolio.`);announce(value?'City animation paused.':'City animation resumed.');}
function reset(){state.az=.65;state.el=.63;state.z=1;announce('City view reset.');}
function go(section){if(section==='theme'){document.dispatchEvent(new CustomEvent('portfolio-theme-toggle'));return;}if(section==='contact'){document.dispatchEvent(new CustomEvent('portfolio-contact-open'));return;}if(section==='car')return;const id=destinations[section];const el=document.getElementById(id);if(!el)return;el.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});const heading=el.querySelector('h2');heading?.focus({preventScroll:true});announce(`Opened ${id==='work'?'selected work':id}.`);}
function hit(e){const r=canvas.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);return ray.intersectObjects(city.hitTargets,false)[0]?.object.userData.section;}
function resize(){if(!renderer)return;const r=world.getBoundingClientRect();renderer.setSize(r.width,r.height,false);Object.assign(camera,cameraFrame(r.width,r.height,state.zoom));camera.updateProjectionMatrix();}
function labels(){const r=world.getBoundingClientRect(),placed=[];for(const b of document.querySelectorAll('[data-place]')){const p=city.anchors[b.dataset.place].clone().project(camera),anchorX=(p.x*.5+.5)*r.width,anchorY=(-p.y*.5+.5)*r.height;let x=Math.max(45,Math.min(r.width-45,anchorX)),y=Math.max(34,Math.min(r.height-24,anchorY));const w=b.offsetWidth;for(const prev of placed)if(Math.abs(x-prev.x)<(w+prev.w)/2+8&&Math.abs(y-prev.y)<37){const proposed=prev.x+(x>=prev.x?1:-1)*((w+prev.w)/2+10);if(proposed>w/2+8&&proposed<r.width-w/2-8)x=proposed;else y=prev.y-38;}b.style.left=`${x}px`;b.style.top=`${Math.max(34,y)}px`;placed.push({x,y,w});}const sky=city.sky.getWorldPosition(new T.Vector3()).project(camera),button=document.querySelector('#paper-theme-toggle');button.style.left=`${(sky.x*.5+.5)*r.width}px`;button.style.top=`${(-sky.y*.5+.5)*r.height}px`;}
function tick(time,force=false){if(document.hidden&&!force){frame=null;return;}const dt=Math.min((time-last)/1000,.05)||0;last=time;const ease=reduced.matches?1:1-Math.exp(-dt*8);state.azimuth+=(state.az-state.azimuth)*ease;state.elevation+=(state.el-state.elevation)*ease;state.zoom+=(state.z-state.zoom)*ease;
 if(!paused&&!document.hidden){angle+=dt*.16;positionCar(city.car,angle);rollWheels(wheels,dt*.16*7.42);if(wheels.length)canvas.dataset.wheelAngle=String(wheels[0].pivot.rotation.z);}
 target.lerp(new T.Vector3(0,2.1,0),ease);
 const active=highlight();city.updateReveal(active,reduced.matches?1:ease);
 const radius=28;camera.position.set(target.x+Math.sin(state.azimuth)*Math.cos(state.elevation)*radius,target.y+Math.sin(state.elevation)*radius,target.z+Math.cos(state.azimuth)*Math.cos(state.elevation)*radius);camera.lookAt(target);resize();camera.updateMatrixWorld();city.root.updateMatrixWorld();city.sky.lookAt(camera.position);city.stars.lookAt(camera.position);city.clouds.lookAt(camera.position);labels();renderer.render(scene,camera);canvas.dataset.sceneReady='true';frame=document.hidden?null:requestAnimationFrame(tick);}
function requestSceneRender(){if(frame)cancelAnimationFrame(frame);last=performance.now();tick(last,true);}
function fallback(){document.querySelector('#paper-fallback').hidden=false;canvas.hidden=true;document.querySelector('#paper-theme-toggle').hidden=true;document.querySelector('.scene-labels').hidden=true;document.querySelectorAll('.scene-controls button').forEach(b=>b.disabled=true);}
try{
 renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
 scene=new T.Scene();camera=new T.OrthographicCamera(-10,10,10,-10,.1,100);
 ambientLight=new T.HemisphereLight(0xffffff,0xaaaaaa,2.5);scene.add(ambientLight);const sun=new T.DirectionalLight(0xffffff,3);keyLight=sun;sun.position.set(-7,14,9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:.5,far:50});sun.shadow.normalBias=.035;sun.shadow.bias=-.0002;sun.shadow.radius=4;scene.add(sun);
 city=createPaperCity();positionCar(city.car,angle);scene.add(city.root);applyTheme();
 new GLTFLoader().load('./assets/models/stanley-sedan.glb',gltf=>{
  const model=gltf.scene;model.updateMatrixWorld(true);const bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3()),scale=2.8/size.x;
  model.scale.setScalar(scale);model.position.set(-center.x*scale,-bounds.min.y*scale,-center.z*scale);
  for(const child of [...city.car.children])if(child.userData.section!=='car')city.car.remove(child);
  city.car.scale.setScalar(1);city.car.add(model);city.car.name='Stanley’s sedan';
  model.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;o.receiveShadow=true;if(Array.isArray(o.material)){o.material=o.material.map(m=>m.clone());}else{o.material=o.material.clone();o.material.roughness=.65;o.material.metalness=.02;if(/headlamp|headlight/i.test(o.material.name)){o.material.emissive.set(0xffdf99);headlightMaterials.push(o.material);}}});
  const rig=rigSedan(model);wheels=rig.wheels;headlights.push(...rig.lamps);canvas.dataset.wheelCount=String(wheels.length);applyTheme();
  canvas.dataset.carModel='loaded';canvas.dataset.headlightCount=String(headlights.length);requestSceneRender();
 },undefined,error=>{console.warn('Sedan could not load; using the lightweight silhouette.',error);canvas.dataset.carModel='fallback';});
 // Fine grayscale fibers give the flat geometry a dry cardstock surface.
 const paperCanvas=document.createElement('canvas');paperCanvas.width=paperCanvas.height=128;const ctx=paperCanvas.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,128,128);let seed=183;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};for(let i=0;i<2800;i++){ctx.strokeStyle=`rgba(55,55,55,${.025+random()*.055})`;const x=random()*128,y=random()*128;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+random()*2.5,y+random());ctx.stroke();}const paperTexture=new T.CanvasTexture(paperCanvas);paperTexture.wrapS=paperTexture.wrapT=T.RepeatWrapping;paperTexture.repeat.set(3,3);paperTexture.colorSpace=T.SRGBColorSpace;
 city.root.traverse(o=>{if(o.isMesh&&o.material.visible&&o.material.roughness===1&&!o.material.map&&o.material.color?.r>.45){o.material.map=paperTexture;o.material.needsUpdate=true;}});
 const ground=new T.Mesh(new T.PlaneGeometry(200,200),new T.ShadowMaterial({opacity:.1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.28;ground.receiveShadow=true;scene.add(ground);
 new ResizeObserver(()=>{resize();if(document.hidden)requestSceneRender();}).observe(world);setPause(paused);tick(0,true);
}catch(error){console.error('Paper city unavailable',error);fallback();}
const pointers=new Map();let pinch=0;
function distance(){const p=[...pointers.values()];return p.length===2?Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y):0;}
canvas.addEventListener('pointerdown',e=>{if(!city)return;canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});lastPoint={x:e.clientX,y:e.clientY};dragging=true;moved=false;pinch=distance();});
canvas.addEventListener('pointermove',e=>{if(!city)return;if(pointers.has(e.pointerId)){const prev=pointers.get(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2){const next=distance();if(pinch)state.z=T.MathUtils.clamp(state.z*next/pinch,.8,1.8);pinch=next;moved=true;}else{const dx=e.clientX-prev.x,dy=e.clientY-prev.y;if(Math.hypot(e.clientX-lastPoint.x,e.clientY-lastPoint.y)>5)moved=true;if(moved){state.az-=dx*.006;state.el=T.MathUtils.clamp(state.el+dy*.004,.3,.95);}}}else{const key=hit(e);canvas.style.cursor=key?'pointer':'grab';hovered=key||null;}});
canvas.addEventListener('pointerup',e=>{if(city&&!moved&&pointers.size===1){const key=hit(e);if(key)go(key);}pointers.delete(e.pointerId);dragging=false;pinch=0;});canvas.addEventListener('pointercancel',e=>{pointers.delete(e.pointerId);moved=true;dragging=false;});
canvas.addEventListener('wheel',e=>{if(document.activeElement!==canvas&&!e.ctrlKey)return;e.preventDefault();state.z=T.MathUtils.clamp(state.z-e.deltaY*.001,.8,1.8);},{passive:false});
canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','r','R',' '].includes(e.key))return;e.preventDefault();if(e.key==='ArrowLeft')state.az-=.15;if(e.key==='ArrowRight')state.az+=.15;if(e.key==='ArrowUp')state.el=Math.min(.95,state.el+.1);if(e.key==='ArrowDown')state.el=Math.max(.3,state.el-.1);if(e.key==='+'||e.key==='=')state.z=Math.min(1.8,state.z+.15);if(e.key==='-')state.z=Math.max(.8,state.z-.15);if(e.key.toLowerCase()==='r')reset();if(e.key===' ')setPause(!paused);});
document.querySelectorAll('[data-place]').forEach(b=>{b.addEventListener('click',()=>go(b.dataset.place));b.addEventListener('pointerenter',()=>{hovered=b.dataset.place;});b.addEventListener('pointerleave',()=>{hovered=null;});b.addEventListener('focus',()=>{focused=b.dataset.place;});b.addEventListener('blur',()=>{focused=null;});});
canvas.addEventListener('pointerleave',()=>{hovered=null;});
document.querySelector('#paper-theme-toggle').addEventListener('click',()=>go('theme'));
document.querySelector('#paper-zoom-in').addEventListener('click',()=>{state.z=Math.min(1.8,state.z+.15);});document.querySelector('#paper-zoom-out').addEventListener('click',()=>{state.z=Math.max(.8,state.z-.15);});
reduced.addEventListener('change',e=>setPause(e.matches));document.addEventListener('visibilitychange',()=>{if(!document.hidden&&city&&!frame){last=performance.now();frame=requestAnimationFrame(tick);}});canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(frame);fallback();});

function applyTheme(){if(!city||!ambientLight)return;const dark=document.documentElement.dataset.theme==='dark';const themeTarget=document.querySelector('#paper-theme-toggle');themeTarget.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');themeTarget.title=themeTarget.getAttribute('aria-label');city.setMode(dark);for(const lamp of headlights){lamp.visible=dark;}for(const material of headlightMaterials)material.emissiveIntensity=dark?3:0;canvas.dataset.headlights=dark?'on':'off';ambientLight.intensity=dark?1.25:2.5;keyLight.intensity=dark?1.7:3;renderer.toneMappingExposure=dark?1:1.25;}
document.addEventListener('portfolio-themechange',applyTheme);
