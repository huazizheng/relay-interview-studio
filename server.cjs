const http=require('node:http'), fs=require('node:fs'), os=require('node:os'), path=require('node:path')
const {spawn}=require('node:child_process')
const host='127.0.0.1:4317'
const local=fs.existsSync('bank.local.json')
const bank=JSON.parse(fs.readFileSync(local?'bank.local.json':'demo.json','utf8'))
const judge=fs.readFileSync(local?'Judge.java':'DemoJudge.java','utf8')
const files={'/':'index.html','/app.js':'studio.js','/studio.css':'studio.css'}
for(const f of ['lib/codemirror.css','lib/codemirror.js','mode/clike/clike.js','addon/edit/closebrackets.js','addon/edit/matchbrackets.js'])
  files['/'+path.basename(f)]='node_modules/codemirror/'+f
function execute(cmd,args,cwd){
 return new Promise(resolve=>{
  const p=spawn(cmd,args,{cwd,detached:true,env:{PATH:process.env.PATH,LANG:'en_US.UTF-8',HOME:cwd},stdio:['ignore','pipe','pipe']})
  let out='',failure=''
  function stop(reason){
   failure=reason
   try{process.kill(-p.pid,'SIGKILL')}catch{}
  }
  const timer=setTimeout(()=>stop('Time limit exceeded'),8000)
  for(const stream of [p.stdout,p.stderr])stream.setEncoding('utf8').on('data',s=>{
    if(!failure)out+=s
    if(out.length>32000&&!failure)stop('Output limit exceeded')
  })
  p.on('error',e=>{failure=e.message})
  p.on('close',code=>{
   clearTimeout(timer)
   resolve({ok:!failure&&code===0,output:out.slice(0,32000)+(failure?'\n'+failure:'')})
  })
 })
}
async function run({code,q,submit}){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'studio-'))
 try{
  fs.writeFileSync(path.join(dir,'Solution.java'),code)
  const args=['-proc:none','-encoding','UTF-8','Solution.java']
  if(submit){
   fs.writeFileSync(path.join(dir,'Judge.java'),judge.replace('CALL_HERE',bank.calls[q]).replace('INDEX_HERE',String(q)))
   args.push('Judge.java')
  }
  let r=await execute('javac',args,dir)
  if(!r.ok)return r
  r=await execute('java',['-Xmx256m','-XX:ActiveProcessorCount=2','-cp','.',submit?'Judge':'Solution'],dir)
  if(submit)r.ok=r.ok&&r.output.trimEnd().endsWith('400 / 400 passed')
  return r
 }finally{fs.rmSync(dir,{recursive:true,force:true})}
}
let busy=false
http.createServer(async(req,res)=>{
 const send=(s,v)=>{res.statusCode=s;res.end(v)}
 res.setHeader('Cache-Control','no-store')
 res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'")
 if(req.headers.host!==host)return send(403,'Invalid host')
 if(req.method==='GET'&&Object.hasOwn(files,req.url)){
  const f=files[req.url]
  res.setHeader('Content-Type',({'.html':'text/html','.css':'text/css','.js':'text/javascript'})[path.extname(f)]+'; charset=utf-8')
  if(f==='studio.js')return send(200,'const bank='+JSON.stringify(bank)+';\n'+fs.readFileSync(f,'utf8'))
  return send(200,fs.readFileSync(f))
 }
 if(req.url!='/run'||req.method!=='POST'||req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json')return send(403,'Forbidden')
 if(busy)return send(409,'Runner busy')
 busy=true
 try{
  let body=''
  req.setEncoding('utf8')
  for await(const chunk of req){body+=chunk;if(body.length>150000)return send(413,'Source too large')}
  const a=JSON.parse(body)
  if(typeof a.code!=='string'||!Number.isInteger(a.q)||a.q<0||a.q>=bank.calls.length||typeof a.submit!=='boolean')return send(400,'Invalid input')
  send(200,JSON.stringify(await run(a)))
 }catch(e){send(500,e.message)}finally{busy=false}
}).listen(4317,'127.0.0.1',()=>console.log('http://'+host))
