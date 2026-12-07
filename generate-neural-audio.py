"""Build reusable neural British English MP3s for the entire learning app.
Run on a trusted build machine; no student data or API keys are used."""
from pathlib import Path
import json, subprocess, hashlib, io
import numpy as np
import soundfile as sf
from kokoro import KPipeline
import torch

root=Path(__file__).resolve().parent
js=r"""
const fs=require('fs');
const app=fs.readFileSync('app.js','utf8');
const lessonsSrc=fs.readFileSync('lessons.js','utf8');
const testSrc=fs.readFileSync('test-data.js','utf8');
const start=app.indexOf('const teachingPronunciation=');
const end=app.indexOf('function speakTeachingText',start);
if(start<0||end<0)throw Error('Missing teaching data');
const {lessons,teachingPronunciation,edisonSentenceRows}=new Function(lessonsSrc+'\n'+app.slice(start,end)+'\nreturn {lessons,teachingPronunciation,edisonSentenceRows}')();
const tasks={};
for(const l of lessons)for(const g of ['reading','short','vocab','listen','models']){
 if(!Array.isArray(l[g]))continue;
 l[g].forEach((row,i)=>tasks[l.id+'/'+g+i+'.mp3']=row[0]);
 if(['reading','short'].includes(g))tasks[l.id+'/'+g+'full.mp3']=l[g].map(row=>row[0]).join(' ');
}
const texts=[...new Set([...Object.keys(teachingPronunciation),...edisonSentenceRows.flat().map(r=>r[0])])];
texts.forEach((s,i)=>tasks['teaching/'+i+'.mp3']=s);
const interactiveSrc=fs.readFileSync('workbook-data.js','utf8');
const interactive=new Function(interactiveSrc+'\nreturn unit3InteractiveData')();
for(const [id,d] of Object.entries(interactive))d.tasks.forEach((t,i)=>{if(t.audio)tasks['interactive/'+id+'/'+i+'.mp3']=t.audio;});
const tests=new Function(testSrc+'\nreturn assessmentBank')();
for(const t of tests)for(const sec of t.sections||[])if(sec.audio&&sec.transcript)tasks[sec.audio.replace(/^audio\//,'')]=sec.transcript;
console.log(JSON.stringify(tasks));
"""
tasks=json.loads(subprocess.check_output(['node','-e',js],cwd=root,text=True))
target=root/'audio'/'neural-v1'
target.mkdir(parents=True,exist_ok=True)
manifest=target/'manifest.json'
old=json.loads(manifest.read_text()) if manifest.exists() else {}
new={}
torch.set_num_threads(2)
pipeline=KPipeline(lang_code='b',repo_id='hexgrad/Kokoro-82M',device='cpu')
for rel, text in tasks.items():
    path=target/rel
    digest=hashlib.sha256(('kokoro-82m-v1|bf_emma|0.9|'+text).encode()).hexdigest()
    new[rel]=digest
    if old.get(rel)==digest and path.is_file() and path.stat().st_size>1000: continue
    path.parent.mkdir(parents=True,exist_ok=True)
    # The source contains explicit pronunciation notation for one example.
    spoken=text.replace('walked /t/, stayed /d/, started /ɪd/','walked, stayed, started')
    chunks=[np.asarray(audio,dtype=np.float32) for _,_,audio in pipeline(spoken,voice='bf_emma',speed=0.9) if audio is not None]
    if not chunks: raise RuntimeError(f'No speech generated for {rel}')
    wave=np.concatenate([x for chunk in chunks for x in (chunk,np.zeros(2400,dtype=np.float32))])
    wav=io.BytesIO()
    sf.write(wav,wave,24000,format='WAV')
    subprocess.run(['ffmpeg','-nostdin','-hide_banner','-loglevel','error','-y','-i','pipe:0','-c:a','libmp3lame','-b:a','64k',str(path)],input=wav.getvalue(),check=True)
    if path.stat().st_size<1000: raise RuntimeError(f'Invalid audio {rel}')
    print(rel,flush=True)
manifest.write_text(json.dumps(new,ensure_ascii=False,indent=2),encoding='utf-8')
print(f'{len(new)} verified audio files')
