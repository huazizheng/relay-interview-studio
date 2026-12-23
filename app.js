const $=s=>document.querySelector(s)
const questions=[
 ['Favorite service','For each user, return their most frequently requested service. Break ties by choosing the service that appears first for that user in the original input, regardless of timestamp. Map order does not matter.',
 'Map<String, String> favorite(String[][] rows)','favorite(rows)',
 [['amy','pay',80],['bob','search',5],['amy','view',10],['amy','view',11],['amy','pay',90]],
 '{amy=pay, bob=search}','Amy used both services twice. Her first request in the input was for pay.'],
 ['Traffic bursts','Return each user who made at least k requests across any services in some time interval [t, t + width). Include the start and exclude the end. Return distinct user IDs in ascending lexicographic order. Both k and width range from 1 to 100,000.',
 'List<String> bursts(String[][] rows, int k, int width)','bursts(rows, 3, 10)',
 [['amy','pay',19],['bob','pay',10],['amy','view',10],['bob','pay',11],['amy','view',10],['bob','pay',20]],
 '[amy]','With k = 3 and width = 10, minutes 10, 10, 19 qualify. Minutes 10, 11, 20 do not.'],
 ['Activity streaks','For each user, return the length of their longest run of consecutive active minutes across all services. Multiple requests in a minute count as one active minute. Map order does not matter.',
 'Map<String, Integer> streak(String[][] rows)','streak(rows)',
 [['amy','pay',12],['amy','view',10],['bob','pay',10],['amy','view',11],['amy','pay',11],['bob','pay',12]],
 '{amy=3, bob=1}','Amy was active in minutes 10, 11 and 12. Bob missed minute 11.']
]
function template([,,sig,call,rows,expected]){
return `import java.util.*;

public class Solution {
    static ${sig} {
        // Write your solution here
        throw new UnsupportedOperationException("TODO");
    }

    public static void main(String[] args) {
        String[][] rows = {
            ${rows.map(row=>'{'+row.map(x=>'"'+x+'"').join(', ')+'}').join(',\n            ')}
        };
        System.out.println(${call}); // ${expected}
    }
}`
}
const fresh=()=>({start:0,q:0,code:questions.map(template),passed:[],logs:[]})
let state=JSON.parse(localStorage.relay1||'null')||fresh(), busy=false
const editor=CodeMirror($('#editor'),{mode:'text/x-java',lineNumbers:true,indentUnit:4,autoCloseBrackets:true,matchBrackets:true,lineWrapping:true,extraKeys:{Tab:cm=>cm.somethingSelected()?cm.indentSelection('add'):cm.replaceSelection('    '),'Cmd-Enter':()=>$('#run').click(),'Ctrl-Enter':()=>$('#run').click()}})
function save(){
 try{localStorage.relay1=JSON.stringify(state);$('#save').textContent='✓ Saved'}
 catch{$('#save').textContent='Storage full · copy code'}
}
editor.on('change',(_,event)=>{
 if(event.origin==='setValue')return
 state.code[state.q]=editor.getValue()
 save()
})
function remaining(){return state.start?Math.max(0,2400-Math.floor((Date.now()-state.start)/1000)):2400}
function clock(seconds){return [Math.floor(seconds/60),seconds%60].map(x=>String(x).padStart(2,'0')).join(':')}
function tick(){
 let left=remaining()
 $('#timer').textContent='◷ '+clock(left)
 $('#timer').style.color=left<=300?'#d54a46':''
 $('#start').hidden=!!state.start
 $('#run').disabled=$('#submit').disabled=busy||!left
 $('#reset').disabled=busy
 editor.setOption('readOnly',!left||busy)
 if(!left&&!state.ended&&!busy){
  state.ended=true;record('Time up','Draft saved');output('Time is up. Draft saved. Open History or start a new attempt.')
 }
}
function output(msg,color='#abb3c9'){
 $('#out').textContent=msg
 $('#console').style.color=color
 $('#console').scrollTop=0
 $('#next').hidden=true
}
function nav(){
 $('#nav').replaceChildren()
 questions.forEach((_,i)=>{
  const b=document.createElement('button')
  b.textContent=(state.passed[i]?'✓ ':'')+'Q'+(i+1)
  b.disabled=busy||i>0&&!state.passed[i-1]
  b.className=i===state.q?'selected':''
  b.onclick=()=>show(i)
  $('#nav').append(b)
 })
}
function show(i){
 state.q=i
 const [title,desc,sig,call,rows,expected,why]=questions[i]
 $('#problem').innerHTML=`<small>ROUND 01 &nbsp; / &nbsp; SERVICE ACTIVITY</small>
 <h1>${title}</h1>${desc}
 <h3>Input</h3>Each row is <code>[userId, service, minute]</code>. IDs and services are nonempty, case-sensitive strings. Minutes are decimal strings. Rows can arrive in any order. Identical rows represent separate requests.
 <h3>Example</h3><pre>rows = [
${rows.map(row=>'  '+JSON.stringify(row.map(String))).join(',\n')}
]

${call}
→ ${expected}</pre><p>${why}</p>
 <h3>Constraints</h3>0 ≤ rows.length ≤ 100,000<br>0 ≤ minute ≤ 1,000,000,000<br>All inputs are valid.
 <h3>Interview notes</h3>Explain your approach, implement <code>${call.split('(')[0]}</code> and test it in main. Discuss time and space complexity. Run executes main. Submit checks the method against 400 cases. Pass to unlock the next question.`
 $('#problem').scrollTop=0
 editor.setValue(state.code[i]);editor.clearHistory()
 output(state.ended?'Time is up. Open History or start a new attempt.':state.passed[i]?'Passed. You can review your code.':state.start?'Run your code to see output here.':'Start mock to begin 40:00. Run or Submit also starts the timer.')
 nav();save();tick()
}
function start(){if(!state.start){state.start=Date.now();save();tick();output('Timer started. Run with ⌘ Enter or Ctrl Enter.')}editor.focus()}
$('#start').onclick=start
function record(action,result){
 state.logs.unshift({at:Date.now(),q:state.q,time:clock(2400-remaining()),action,result:result.slice(0,4000),code:state.code[state.q]})
 state.logs.length=Math.min(100,state.logs.length)
 save()
}
async function run(submit){
 if(busy||!remaining())return
 start();busy=true;tick();nav()
 output(submit?'Checking 400 cases…':'Compiling Solution.java…')
 try{
  const res=await fetch('/run',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:editor.getValue(),q:state.q,submit})})
  if(!res.ok)throw Error(await res.text())
  const {ok,output:msg}=await res.json()
  if(ok&&submit)state.passed[state.q]=true
  const status=submit?(ok?'Accepted':'Not passed'):(ok?'Run complete':'Run failed')
  record(status,msg)
  output(status+'  ·  '+clock(2400-remaining())+' elapsed\n'+msg+(submit&&ok&&state.passed.filter(Boolean).length===3?'\nAll three questions passed.':''),ok?'#96e6c3':'#ffaba9')
  $('#next').hidden=!(submit&&ok&&state.q<2)
 }catch(e){output(e.message,'#ffaba9')}
 finally{busy=false;tick();nav()}
}
$('#run').onclick=()=>run(false)
$('#submit').onclick=()=>run(true)
$('#next').onclick=()=>show(state.q+1)
$('#reset').onclick=()=>{
 if(!confirm('Archive your drafts and reset all three questions?'))return
 for(let i=0;i<3;i++)if(state.code[i]!==template(questions[i])){state.q=i;record('Draft','Archived')}
 state={...fresh(),logs:state.logs};show(0)
}
$('#historyBtn').onclick=()=>{
 const box=$('#records')
 box.textContent=state.logs.length?'Latest 100 runs, submissions and archived drafts on this browser.':'No runs yet.'
 for(const log of state.logs){
  const detail=document.createElement('details'),summary=document.createElement('summary'),pre=document.createElement('pre')
  summary.textContent=new Date(log.at).toLocaleString()+' · Q'+(log.q+1)+' · '+log.action+' · '+log.time
  pre.textContent=log.result+'\n\n'+log.code
  detail.append(summary,pre);box.append(detail)
 }
 $('dialog').showModal()
}
$('#close').onclick=()=>$('dialog').close()
show(state.q);setInterval(tick,1000)
