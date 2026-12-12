// Dartomat – a free Polish neural voice (Piper) that runs on the phone, in this worker.
// The voice is downloaded once and kept in the browser's Cache Storage; nothing is sent anywhere.
importScripts('ort.wasm.min.js','piper_phonemize.js');
ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=new URL('./',self.location.href).href;
const CACHE='dartomat-voice',SR=22050;
let sess=null,wmod=null,pdata=null,chain=Promise.resolve();
// text -> phoneme ids (espeak-ng, Polish only); a fresh small instance per phrase
async function phonemes(text){
  if(!wmod)wmod=await WebAssembly.compile(await (await fetch('piper_phonemize.wasm')).arrayBuffer());
  if(!pdata)pdata=await (await fetch('piper_phonemize.data')).arrayBuffer();
  let ids=null;const M=await createPiperPhonemize({print:l=>{try{const j=JSON.parse(l);if(j.phoneme_ids)ids=j.phoneme_ids}catch(e){}},printErr:()=>{},
    instantiateWasm:(imp,cb)=>{WebAssembly.instantiate(wmod,imp).then(i=>cb(i));return{}},getPreloadedPackage:()=>pdata.slice(0),noInitialRun:true,locateFile:f=>f});
  M.callMain(['-l','pl','--input',JSON.stringify([{text}]),'--espeak_data','/espeak-ng-data']);
  return ids}
async function getModel(key,url,dl){const c=await caches.open(CACHE);let r=await c.match(key);
  if(!r){if(!dl)return null;const res=await fetch(url);if(!res.ok)throw new Error('pobieranie nie powiodło się ('+res.status+')');
    const total=+(res.headers.get('Content-Length')||0),rd=res.body.getReader(),parts=[];let got=0,last=0;
    for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;const t=Date.now();if(t-last>200){last=t;postMessage({type:'progress',got,total})}}
    postMessage({type:'progress',got,total:got});
    await c.put(key,new Response(new Blob(parts),{headers:{'Content-Type':'application/octet-stream'}}));r=await c.match(key)}
  return new Uint8Array(await r.arrayBuffer())}
// cut the silence around a phrase and even out the loudness
function trimNorm(a){const th=.012;let i0=0,i1=a.length-1;while(i0<a.length&&Math.abs(a[i0])<th)i0++;while(i1>i0&&Math.abs(a[i1])<th)i1--;
  if(i1<=i0)return new Float32Array(0);i0=Math.max(0,i0-Math.round(.02*SR));i1=Math.min(a.length-1,i1+Math.round(.06*SR));
  const b=a.slice(i0,i1+1);let pk=0;for(let i=0;i<b.length;i++)pk=Math.max(pk,Math.abs(b[i]));if(pk>0){const g=Math.min(4,.9/pk);for(let i=0;i<b.length;i++)b[i]*=g}return b}
async function synth(text,ls){const ids=await phonemes(text);if(!ids||!ids.length)return new Float32Array(0);
  // one sentence at a time (as Piper does), joined with a short pause
  const sents=[];let cur=[];for(let i=0;i<ids.length;i++){cur.push(ids[i]);if(ids[i]===2&&ids[i+1]===1){sents.push(cur);cur=[]}}if(cur.length)sents.push(cur);
  const outs=[];for(const q of sents){const feeds={input:new ort.Tensor('int64',BigInt64Array.from(q,BigInt),[1,q.length]),input_lengths:new ort.Tensor('int64',BigInt64Array.from([BigInt(q.length)]),[1]),
      scales:new ort.Tensor('float32',Float32Array.from([.667,ls,.8]),[3])};
    const o=await sess.run(feeds);const b=trimNorm(o.output.data);if(b.length)outs.push(b)}
  const gap=Math.round(.16*SR),n=outs.reduce((a,b)=>a+b.length,0)+gap*Math.max(0,outs.length-1),r=new Float32Array(n);let p=0;
  outs.forEach((b,i)=>{r.set(b,p);p+=b.length+(i<outs.length-1?gap:0)});return r}
onmessage=e=>{const m=e.data;chain=chain.then(async()=>{try{
  if(m.type==='load'){if(sess){postMessage({type:'ready'});return}const bytes=await getModel(m.key,m.url,m.dl);if(!bytes){postMessage({type:'missing'});return}
    postMessage({type:'init'});sess=await ort.InferenceSession.create(bytes,{executionProviders:['wasm'],graphOptimizationLevel:'all'});await synth('Gotowe.',1);postMessage({type:'ready'})}
  else if(m.type==='say'){if(!sess)throw new Error('głos nie jest gotowy');const a=await synth(m.text,m.ls||1);postMessage({type:'audio',id:m.id,pcm:a},[a.buffer])}
}catch(err){postMessage({type:'error',id:m.id,msg:String(err&&err.message||err)})}})};
