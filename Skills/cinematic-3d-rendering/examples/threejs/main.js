import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
const scene=new T.Scene(); scene.background=new T.Color(0xb5c9d6);
const camera=new T.PerspectiveCamera(48,innerWidth/innerHeight,.1,150);camera.position.set(15,9,19);
const renderer=new T.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.toneMapping=T.ACESFilmicToneMapping;document.body.append(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,1,0);controls.update();
scene.add(new T.HemisphereLight(0xddeeff,0x555544,1.5));const sun=new T.DirectionalLight(0xffd1a0,3);sun.position.set(-8,14,5);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22});sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const geo=new T.PlaneGeometry(50,50,100,100);geo.rotateX(-Math.PI/2);const pos=geo.attributes.position;const heights=[];for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);heights.push(-1.5+Math.max(0,Math.hypot(x,z)-7)*(.24+.12*Math.sin(x*.5)*Math.cos(z*.6)));}
const ground=new T.Mesh(geo,new T.MeshStandardMaterial({color:0x526343,roughness:.92}));ground.receiveShadow=true;scene.add(ground);
const water=new Reflector(new T.CircleGeometry(9,96),{color:0x819fa7,textureWidth:512,textureHeight:512});water.rotation.x=-Math.PI/2;scene.add(water);
const flat=new T.Mesh(new T.CircleGeometry(9,96),new T.MeshBasicMaterial({color:0x6295b4}));flat.rotation.x=-Math.PI/2;scene.add(flat);
const rock=new T.Mesh(new T.DodecahedronGeometry(1.4),new T.MeshStandardMaterial({color:0x77756b,roughness:.85}));rock.position.set(8,1,0);rock.castShadow=true;scene.add(rock);
let enhanced=true;function apply(){for(let i=0;i<pos.count;i++)pos.setY(i,enhanced?heights[i]:-1.5);pos.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere();water.visible=enhanced;flat.visible=!enhanced;scene.fog=enhanced?new T.FogExp2(0xb5c9d6,.027):null;sun.castShadow=enhanced;renderer.shadowMap.enabled=enhanced;}
apply();document.querySelector('#toggle').onclick=()=>{enhanced=!enhanced;apply()};addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});renderer.setAnimationLoop(()=>{controls.update();renderer.render(scene,camera)});
