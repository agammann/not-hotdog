import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
const base='https://storage.googleapis.com/tfjs-models/tfjs/mobilenet_v1_1.0_224/';
const digest=b=>createHash('sha256').update(b).digest('hex');
await fs.mkdir('.model-cache/v1-100',{recursive:true});
const lock=JSON.parse(await fs.readFile('MODEL.lock.json','utf8'));
if(lock.source!==base)throw Error('Model lock source does not match the configured model.');
async function obtain(name){
  let bytes;try{bytes=await fs.readFile('.model-cache/v1-100/'+name);}catch{const r=await fetch(base+name);if(!r.ok)throw Error('Model download failed: '+r.status);bytes=Buffer.from(await r.arrayBuffer());await fs.writeFile('.model-cache/v1-100/'+name,bytes);}
  if(lock.files[name]!==digest(bytes))throw Error('Model integrity mismatch: '+name);
  return bytes;
}
const model=JSON.parse(await obtain('model.json')),parts=[],weights=[];
for(const group of model.weightsManifest){
  for(const name of group.paths){
    if(!/^group\d+-shard\d+of\d+$/.test(name))throw Error('Unexpected model filename');
    parts.push(await obtain(name));
  }
  weights.push(...group.weights);
}
const bundle=Buffer.concat(parts);
model.weightsManifest=[{paths:['weights.bin'],weights}];
await fs.mkdir('public/model/v1-100',{recursive:true});
await fs.writeFile('public/model/v1-100/model.json',JSON.stringify(model));
await fs.writeFile('public/model/v1-100/weights.bin',bundle);
console.log('Model source verified; bundled '+bundle.length+' weight bytes.');
