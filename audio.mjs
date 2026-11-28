const rows=[
 ['caf-to-mp3','CAF to MP3','Convert Apple Core Audio files into MP3 for everyday playback.','caf','mp3','MP3 is lossy. Choose 192 kbps for general listening or 64 kbps for mono speech. CAF can contain codecs that this browser engine cannot decode.'],
 ['caf-to-wav','CAF to WAV','Export Apple Core Audio recordings as 16-bit PCM WAV.','caf','wav','WAV is uncompressed and can be substantially larger than CAF. The export uses signed 16-bit PCM; higher-bit-depth sources lose precision.'],
 ['m4a-to-opus','M4A to Opus','Convert M4A audio to an Ogg Opus file.','m4a','opus','Opus is efficient for speech and music. Re-encoding AAC or other lossy sources does not restore lost detail. M4A decoding uses your browser’s audio decoder; unsupported codecs and protected files are rejected. Audio is decoded to 16-bit PCM before Opus encoding.'],
 ['wav-to-opus','WAV to Opus','Compress WAV recordings into Ogg Opus audio.','wav','opus','Choose 48 kbps for speech or 128 kbps for music. Opus uses a 48 kHz internal sampling rate and is a lossy format.']
];
export default rows.map(([slug,title,description,from,to,note])=>({slug,title,description,guide:'<h2>Choose your audio settings</h2><p>'+note+'</p><h2>Local conversion</h2><p>Select a recording up to 25 MB. The audio engine is downloaded from this site and processes your recording in a browser worker. Listen to the result before downloading. Conversion can take several minutes on slower devices.</p>',mount(root){
 const rates=to==='opus'?[32,48,64,96,128,160,192]:[64,96,128,192,256,320];
 root.innerHTML='<p><strong>0 KB file data uploaded</strong> · Local audio processing</p><label>Choose audio <input type="file" accept=".'+from+'"></label>'+(to==='wav'?'':'<label>Bitrate <select data-rate>'+rates.map(n=>'<option value="'+n+'"'+(n===(to==='opus'?128:192)?' selected':'')+'>'+n+' kbps</option>').join('')+'</select></label>')+'<label>Channels <select data-channels><option value="">Automatic (stereo for compressed output)</option><option value="1">Mono</option><option value="2">Stereo</option></select></label>'+(to==='opus'?'':'<label>Sample rate <select data-sample><option value="">Automatic</option><option value="22050">22,050 Hz</option><option value="44100">44,100 Hz</option><option value="48000">48,000 Hz</option></select></label>')+'<button type="button" data-run>Convert</button><button type="button" data-cancel disabled>Cancel</button><p role="status" aria-live="polite"></p><audio controls hidden></audio><button type="button" data-save disabled>Download '+to.toUpperCase()+'</button>';
 const input=root.querySelector('input'),run=root.querySelector('[data-run]'),cancel=root.querySelector('[data-cancel]'),save=root.querySelector('[data-save]'),status=root.querySelector('[role=status]'),audio=root.querySelector('audio');let url=null,name='',engine=null,cancelled=false;
 function reset(){if(url)URL.revokeObjectURL(url);url=null;audio.pause();audio.removeAttribute('src');audio.hidden=true;save.disabled=true;status.textContent='';}
 input.onchange=reset;for(const s of root.querySelectorAll('select'))s.onchange=reset;
 cancel.onclick=()=>{cancelled=true;engine?.terminate();status.textContent='Cancelled.';};
 run.onclick=async()=>{reset();const file=input.files[0];if(!file||file.size>25*1024*1024){status.textContent='Choose a file up to 25 MB.';return;}cancelled=false;const controls=[input,run,...root.querySelectorAll('select')];controls.forEach(x=>x.disabled=true);cancel.disabled=false;status.textContent='Loading local audio engine…';
 try{const {FFmpeg}=await import('@ffmpeg/ffmpeg');if(cancelled)return;engine=new FFmpeg();await engine.load({coreURL:location.origin+'/ffmpeg/ffmpeg-core.js',wasmURL:location.origin+'/ffmpeg/ffmpeg-core.wasm',classWorkerURL:location.origin+'/ffmpeg/worker.js'});if(cancelled)return;status.textContent='Converting audio…';let inputName='input.'+from;
 if(from==='m4a'){
  const context=new AudioContext();
  try{
   const decoded=await context.decodeAudioData(await file.arrayBuffer());
   const channels=Math.min(decoded.numberOfChannels,2),frames=decoded.length;
   if(frames*channels*2>100*1024*1024)throw Error('Decoded audio exceeds 100 MB.');
   const wav=new ArrayBuffer(44+frames*channels*2),v=new DataView(wav);
   const tag=(offset,s)=>{for(let i=0;i<s.length;i++)v.setUint8(offset+i,s.charCodeAt(i));};
   tag(0,'RIFF');v.setUint32(4,wav.byteLength-8,true);tag(8,'WAVE');tag(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,channels,true);v.setUint32(24,decoded.sampleRate,true);v.setUint32(28,decoded.sampleRate*channels*2,true);v.setUint16(32,channels*2,true);v.setUint16(34,16,true);tag(36,'data');v.setUint32(40,frames*channels*2,true);
   const samples=Array.from({length:channels},(_,i)=>decoded.getChannelData(i));
   for(let i=0;i<frames;i++)for(let c=0;c<channels;c++){const x=Math.max(-1,Math.min(1,samples[c][i]));v.setInt16(44+(i*channels+c)*2,x<0?x*32768:x*32767,true);}
   inputName='input.wav';await engine.writeFile(inputName,new Uint8Array(wav));
  }catch(e){throw Error('This browser could not decode the M4A audio: '+e.message);}finally{await context.close();}
 }else await engine.writeFile(inputName,new Uint8Array(await file.arrayBuffer()));
 const args=['-i',inputName,'-map','0:a:0','-vn','-map_metadata','-1','-c:a',to==='mp3'?'libmp3lame':to==='opus'?'libopus':'pcm_s16le'];
 const rate=root.querySelector('[data-rate]')?.value,channels=root.querySelector('[data-channels]').value,sample=root.querySelector('[data-sample]')?.value;
 if(rate)args.push('-b:a',rate+'k');if(channels)args.push('-ac',channels);else if(to!=='wav')args.push('-ac','2');if(sample)args.push('-ar',sample);if(to==='opus')args.push('-f','opus');
 args.push('output.'+to);let timer;const code=await Promise.race([engine.exec(args,45000),new Promise((_,reject)=>{timer=setTimeout(()=>{engine?.terminate();reject(Error('Audio engine exceeded the 45-second processing limit.'));},45000);})]).finally(()=>clearTimeout(timer));if(code!==0)throw Error('Audio conversion failed or exceeded the 45-second processing limit.');
 const bytes=await engine.readFile('output.'+to);if(!(bytes instanceof Uint8Array)||!bytes.length)throw Error('No audio output was produced.');if(bytes.length>100*1024*1024)throw Error('Output exceeds 100 MB.');
 const blob=new Blob([bytes],{type:to==='mp3'?'audio/mpeg':to==='opus'?'audio/ogg; codecs=opus':'audio/wav'});url=URL.createObjectURL(blob);name=file.name.replace(/\.[^.]+$/,'')+'.'+to;audio.src=url;audio.hidden=false;save.disabled=false;status.textContent='Converted · '+Math.ceil(blob.size/1024)+' KB. Playback support depends on your browser.';
 }catch(e){status.textContent=cancelled?'Cancelled.':e.message||'Audio conversion failed.';}finally{engine?.terminate();engine=null;controls.forEach(x=>x.disabled=false);cancel.disabled=true;}};
 save.onclick=()=>{if(!url)return;const a=document.createElement('a');a.href=url;a.download=name;a.click();};
}}));
