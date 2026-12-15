import {classifyOnDevice} from './device-engine.mjs';
let busy=false;
self.onmessage=async({data})=>{
  if(!data||data.type!=='classify'||!Number.isInteger(data.id))return;
  if(busy){self.postMessage({id:data.id,error:'One image at a time.'});return;}
  busy=true;
  const report=progress=>self.postMessage({id:data.id,type:'progress',progress});
  try{self.postMessage({id:data.id,result:await classifyOnDevice(data.image,data.progress?report:undefined)});}
  catch{self.postMessage({id:data.id,error:'The local model could not finish. Select the image to try again.'});}
  finally{busy=false;}
};
