import {question,remainingQuestions} from './questions.js';
import {BANK} from './bank.js';
export const STORAGE_KEY='lpe.juez.navidad2026.v1';
export const name=p=>`${p.first} y ${p.second}`;
export const active=s=>s.participants.filter(p=>p.active);
const clean=v=>String(v??'').trim().replace(/\s+/g,' ');
export function initial(){return {version:1,revision:0,participants:[['Jean','Stefhany'],['Walter','Andrea'],['Jorge','Samantha'],['Juan','Grace'],['Carlos','Liliana'],['Ronald','Kathleen'],['Nahir','Richard'],['Ana','Eduardo']].map(([first,second],i)=>({id:'couple-'+(i+1),first,second,active:i!==4})),questions:[{id:1,closed:false,answers:{}}],current:1,challenges:{},tiebreak:null};}
export function standings(s,stage='total'){
 const rows=active(s).map(p=>{const matches=s.questions.filter(q=>q.answers[p.id]===true).length;const c=s.challenges[p.id];const challenge=BANK.find(x=>x.id===c?.challengeId);const challengePoints=c?.outcome==='passed'?(challenge?.points??0):0;return {...p,name:name(p),matches,questionPoints:matches*2,challengePoints,total:matches*2+challengePoints,challenge,outcome:c?.outcome??'pending'};});
 const key=stage==='questions'?'questionPoints':'total';rows.sort((a,b)=>b[key]-a[key]||a.name.localeCompare(b.name,'es'));let rank=0,last=null;return rows.map((r,i)=>{if(r[key]!==last)rank=i+1;last=r[key];return {...r,rank,tied:rows.filter(x=>x[key]===r[key]).length>1};});
}
export function top(s){const rows=standings(s);return rows.filter(r=>r.total===rows[0]?.total).map(r=>r.id);}
export function signature(s){return JSON.stringify(standings(s).map(x=>[x.id,x.total]).sort());}
export function winner(s){const ids=top(s);if(ids.length===1)return ids[0];const tb=s.tiebreak;return tb&&tb.signature===signature(s)&&tb.winner&&ids.includes(tb.winner)?tb.winner:null;}
export function pending(s){const ids=active(s).map(p=>p.id);return {questions:s.questions.reduce((n,q)=>n+ids.filter(id=>typeof q.answers[id]!=='boolean').length,0),challenges:ids.filter(id=>!s.challenges[id]?.outcome||s.challenges[id].outcome==='pending').length};}
export function save(storage,s){storage.setItem(STORAGE_KEY,JSON.stringify(s));}
export function load(storage){const raw=storage.getItem(STORAGE_KEY);return raw===null?initial():validate(JSON.parse(raw));}
export function validate(s){
 if(s?.version!==1||!Array.isArray(s.participants)||!Array.isArray(s.questions)||!s.challenges||typeof s.challenges!=='object')throw Error('Formato de guardado no reconocido.');
 const ids=new Set();for(const p of s.participants){if(typeof p.id!=='string'||ids.has(p.id)||!clean(p.first)||!clean(p.second)||typeof p.active!=='boolean')throw Error('Participantes no válidos.');ids.add(p.id);}
 const qs=new Set();for(const q of s.questions){if(!Number.isInteger(q.id)||q.id<1||qs.has(q.id)||typeof q.closed!=='boolean'||!q.answers||typeof q.answers!=='object')throw Error('Pregunta no válida.');if(q.target!==undefined&&!['him','her'].includes(q.target)||q.presented!==undefined&&typeof q.presented!=='boolean')throw Error('Configuración de pregunta no válida.');qs.add(q.id);for(const [id,a] of Object.entries(q.answers))if(!ids.has(id)||typeof a!=='boolean')throw Error('Respuesta no válida.');}
 if(!qs.has(s.current))throw Error('Pregunta actual no válida.');const used=new Set();for(const [id,c] of Object.entries(s.challenges)){if(!ids.has(id)||!['pending','passed','failed','skipped'].includes(c.outcome)||c.challengeId!==null&&!BANK.some(x=>x.id===c.challengeId)||c.outcome==='passed'&&!c.challengeId)throw Error('Reto no válido.');if(c.challengeId){if(used.has(c.challengeId))throw Error('Reto duplicado.');used.add(c.challengeId);}}
 if(s.tiebreak){const t=s.tiebreak;if(t.signature!==signature(s)||!Array.isArray(t.contenders)||!Array.isArray(t.rounds)||t.contenders.some(id=>!top(s).includes(id))||t.winner&&!t.contenders.includes(t.winner))throw Error('Desempate no válido.');}
 return s;
}
function participant(s,id){const p=s.participants.find(p=>p.id===id);if(!p)throw Error('Pareja no encontrada.');return p;}
export function act(s,action){
 const before=signature(s);const {type,id}=action;
 switch(type){
 case 'participant':{const first=clean(action.first),second=clean(action.second);if(!first||!second)throw Error('Escribe los dos nombres.');if(first.length>80||second.length>80)throw Error('Máximo 80 caracteres por nombre.');if(id)Object.assign(participant(s,id),{first,second});else s.participants.push({id:action.newId??crypto.randomUUID(),first,second,active:true});break;}
 case 'toggle':participant(s,id).active=!!action.active;break;
 case 'delete':participant(s,id);s.participants=s.participants.filter(p=>p.id!==id);s.questions.forEach(q=>delete q.answers[id]);delete s.challenges[id];break;
 case 'selectQuestion':{if(!question(action.question))throw Error('Pregunta fuera del banco.');if(!s.questions.some(q=>q.id===action.question))s.questions.push({id:action.question,closed:false,answers:{}});s.current=action.question;break;}
 case 'target':{if(!['him','her'].includes(action.value)||!question(action.question)?.about)throw Error('Selecciona acerca de él o de ella.');const q=s.questions.find(q=>q.id===action.question);if(!q)throw Error('Pregunta no encontrada.');q.target=action.value;break;}
 case 'presented':{const q=s.questions.find(q=>q.id===s.current);if(!q)throw Error('Pregunta no encontrada.');if(question(q.id)?.about&&!q.target)throw Error('Indica si ambos responden acerca de él o de ella.');q.presented=true;break;}
 case 'tieSelect':{const t=s.tiebreak;if(!t||t.winner||!remainingQuestions(s).some(q=>q.id===action.question))throw Error('Usa una pregunta que todavía no se haya realizado.');if(Object.keys(t.answers).length)throw Error('Resuelve o corrige la ronda antes de cambiar de pregunta.');t.questionId=action.question;t.target=null;break;}
 case 'tieTarget':if(!s.tiebreak||!['him','her'].includes(action.value))throw Error('Selecciona acerca de él o de ella.');s.tiebreak.target=action.value;break;
 case 'answer':{participant(s,id);const q=s.questions.find(q=>q.id===action.question);if(!q)throw Error('Pregunta no encontrada.');if(action.value===null)delete q.answers[id];else if(typeof action.value==='boolean')q.answers[id]=action.value;else throw Error('Respuesta no válida.');break;}
 case 'close':{const q=s.questions.find(q=>q.id===action.question);if(!q)throw Error('Pregunta no encontrada.');q.closed=action.closed!==false;break;}
 case 'current':if(!s.questions.some(q=>q.id===action.question))throw Error('Pregunta no encontrada.');s.current=action.question;break;
 case 'next':{const next=s.current+1;if(!s.questions.some(q=>q.id===next))s.questions.push({id:next,closed:false,answers:{}});s.current=next;break;}
 case 'challenge':{participant(s,id);const challenge=BANK.find(c=>c.id===action.challengeId);if(action.challengeId!==null&&!challenge)throw Error('Selecciona un reto válido.');if(challenge&&Object.entries(s.challenges).some(([other,c])=>other!==id&&c.challengeId===challenge.id))throw Error('Este reto ya está asignado a otra pareja.');if(!['pending','passed','failed','skipped'].includes(action.outcome)||action.outcome==='passed'&&!challenge)throw Error('Selecciona el reto antes de registrar el resultado.');s.challenges[id]={challengeId:challenge?.id??null,outcome:action.outcome};break;}
 case 'clearChallenge':delete s.challenges[id];break;
 case 'startTie':{const contenders=top(s);if(contenders.length<2)throw Error('No hay empate en el primer lugar.');s.tiebreak={signature:signature(s),contenders,rounds:[],answers:{},winner:null,exhausted:remainingQuestions(s).length===0,questionId:remainingQuestions(s)[0]?.id??null,target:null};break;}
 case 'tieAnswer':{const t=s.tiebreak;if(!t||t.winner||!t.contenders.includes(id)||typeof action.value!=='boolean')throw Error('Pareja fuera del desempate.');t.answers[id]=action.value;break;}
 case 'tieRound':{const t=s.tiebreak;if(!t||t.winner||t.contenders.some(id=>typeof t.answers[id]!=='boolean'))throw Error('Evalúa todas las parejas de esta ronda.');if(question(t.questionId)?.about&&!['him','her'].includes(t.target))throw Error('Indica si ambos responden acerca de él o de ella.');const passed=t.contenders.filter(id=>t.answers[id]);t.rounds.push({contenders:[...t.contenders],answers:{...t.answers},questionId:t.questionId??null,target:t.target??null});if(passed.length&&passed.length<t.contenders.length)t.contenders=passed;t.answers={};t.questionId=remainingQuestions(s)[0]?.id??null;t.target=null;t.exhausted=!t.questionId;if(t.contenders.length===1)t.winner=t.contenders[0];break;}
 case 'undoTie':{const t=s.tiebreak;const previous=t?.rounds.pop();if(!previous)throw Error('No hay ronda anterior.');t.contenders=previous.contenders;t.answers=previous.answers;t.questionId=previous.questionId??null;t.target=previous.target??null;t.winner=null;t.exhausted=false;break;}
 case 'exhausted':if(!s.tiebreak)throw Error('Inicia el desempate.');s.tiebreak.exhausted=!!action.value;break;
 case 'manualWinner':{const t=s.tiebreak;if(!t?.exhausted||!t.contenders.includes(id))throw Error('Solo puedes elegir entre las parejas que siguen empatadas cuando se agoten las preguntas.');t.winner=id;t.manual=true;break;}
 case 'reset':{const participants=s.participants;Object.assign(s,initial(),{participants});break;}
 case 'factory':Object.assign(s,initial());break;
 default:throw Error('Acción desconocida.');
 }
 if(before!==signature(s)&&!['startTie','reset','factory'].includes(type))s.tiebreak=null;
 s.revision=(s.revision??0)+1;s.updatedAt=new Date().toISOString();return s;
}
