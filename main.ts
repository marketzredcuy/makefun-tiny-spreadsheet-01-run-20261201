import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const $V='#VALUE!',$Z='#DIV/0!',$A='#N/A',$U='#NUM!';
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let RF=[];
function parse(src){RF=[];const ts=[];let m,i=0;TOK.lastIndex=0;while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))ts.push(m);
const op=v=>ts[i]?.[5]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]?.[0]))a=['b',ts[i++][5],a,nx()];return a};
const prim=()=>{const t=ts[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replace(/""/g,'"')];if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at),g=[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];RF.push(g);return['g',g,q===p]}if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['e','#NAME?'];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}const e=cmp();i++;return e};
const un=()=>(op('-')||op('+')?['n',ts[i++][5],un()]:prim());
const pct=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(pct,'^'),'*/'),'+-'),'&'),'=<>' );
return cmp()}
const num=v=>{if(typeof v==='number')return v;if(typeof v==='boolean')return v?1:0;if(v===null)return 0;let s=v.trim();const p=s.at(-1)==='%';if(p)s=s.slice(0,-1);if(!/^[+-]?(\d*\.?\d+)([eE][+-]?\d+)?$/.test(s))throw $V;return p?+s/100:+s};
const txt=v=>v===null?'':typeof v==='string'?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15));
const boo=v=>{if(typeof v==='boolean')return v;if(typeof v==='number')return v!==0;if(v===null)return false;const s=v.toLowerCase();if(s==='true'||s==='false')return s==='true';throw $V};
const itg=v=>Math.trunc(num(v));
const ord=(a,b)=>{if(typeof a==='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const cv=(a,b)=>a===null?(typeof b==='number'?0:typeof b==='string'?'':false):a;
const cmpv=(a,b,o)=>{if(a===null&&b===null)return o==='='||o==='<='||o==='>=';a=cv(a,b);b=cv(b,a);const x=rk(a),y=rk(b),c=x!==y?x-y:ord(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]};
let cells;
const raw=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!('v'in x)){try{x.v=ev(x.ast)}catch(e){x.v={e}}}return x.v};
const get=(c,r)=>{const v=raw(c,r);if(v&&v.e)throw v.e;return v};
const rc=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(raw(c,r));return o};
const look=(v,list,t)=>{let f=-1;for(let k=0;k<list.length;k++){const x=list[k];if(x===null||x.e||typeof x!==typeof v)continue;const c=ord(x,v);if(!t){if(!c)return k}else if(t>0?c<=0:c>=0)f=k;else break}return f};
const nums=a=>{if(!a.length)throw $V;const o=[];for(const x of a){if(x[0]==='g')for(const v of rc(x[1])){if(v&&v.e)throw v.e;if(typeof v==='number')o.push(v)}else o.push(num(ev(x)))}return o};
const sm=o=>{let s=0;for(const v of o){s+=v;if(!isFinite(s))throw $U}return s};
const mn=(a,n)=>{if(a.length<n)throw $V};
const ex=(a,n)=>{if(a.length!==n)throw $V};
const rg=(a,n,m)=>{if(a.length<n||a.length>m)throw $V};
const rr=q=>{if(q[0]!=='g')throw $V;return q[1]};
const ymd=k=>a=>{ex(a,1);const s=Math.floor(num(ev(a[0])));if(!(s>=61&&s<=2958465))throw $U;const d=new Date((s-25569)*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k===1?1:0)};
const side=l=>a=>{rg(a,1,2);const t=txt(ev(a[0])),n=a[1]?itg(ev(a[1])):1;if(n<0)throw $V;return l?t.slice(0,n):n?t.slice(-n):''};
const F={
SUM:a=>sm(nums(a)),
AVERAGE:a=>{const o=nums(a);if(!o.length)throw $Z;return sm(o)/o.length},
MIN:a=>{const o=nums(a);return o.length?Math.min(...o):0},
MAX:a=>{const o=nums(a);return o.length?Math.max(...o):0},
COUNT:a=>{mn(a,1);let n=0;for(const x of a){if(x[0]==='g'){for(const v of rc(x[1]))if(typeof v==='number')n++}else{let v;try{v=ev(x)}catch{continue}if(typeof v==='number'||typeof v==='boolean')n++;else if(v)try{num(v);n++}catch{}}}return n},
IF:a=>{rg(a,2,3);return boo(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{rg(a,3,4);const v=ev(a[0]);if(v===null)throw $A;const q=rr(a[1]),c=itg(ev(a[2])),ap=a[3]?boo(ev(a[3])):true;if(c<1)throw $V;if(c>q[2]-q[0]+1)throw '#REF!';const k=look(v,rc([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)throw $A;return get(q[0]+c-1,q[1]+k)},
INDEX:a=>{rg(a,2,3);const q=rr(a[0]),w=q[1]===q[3]&&q[2]>q[0],t=a.length===2,r=t?(w?1:itg(ev(a[1]))):itg(ev(a[1])),c=t?(w?itg(ev(a[1])):1):itg(ev(a[2]));if(r<1||c<1)throw $V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw '#REF!';return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{rg(a,2,3);const v=ev(a[0]);if(v===null)throw $A;const q=rr(a[1]),t=a[2]?Math.sign(itg(ev(a[2]))):1;if(q[3]>q[1]&&q[2]>q[0])throw $A;const k=look(v,rc(q),t);if(k<0)throw $A;return k+1},
CONCAT:a=>{mn(a,1);let s='';for(const x of a){if(x[0]==='g')for(const v of rc(x[1])){if(v&&v.e)throw v.e;s+=txt(v)}else s+=txt(ev(x))}return s},
LEFT:side(1),RIGHT:side(0),
LEN:a=>{ex(a,1);return txt(ev(a[0])).length},
DATE:a=>{ex(a,3);const y=itg(ev(a[0])),m=itg(ev(a[1])),d=itg(ev(a[2]));if(y<1900||y>9999)throw $U;const s=Math.floor(Date.UTC(y,m-1,d)/864e5)+25569;if(!(s>=61&&s<=2958465))throw $U;return s},
YEAR:ymd(0),MONTH:ymd(1),DAY:ymd(2),
};
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='e')throw n[1];if(k==='g'){if(!n[2])throw $V;return get(n[1][0],n[1][1])}if(k==='n')return n[1]==='+'?ev(n[2]):-num(ev(n[2]));if(k==='p')return num(ev(n[1]))/100;if(k==='f'){const f=F[n[1]];if(!f)throw '#NAME?';return f(n[2])}const o=n[1];if(o==='&')return txt(ev(n[2]))+txt(ev(n[3]));if('<>='.includes(o[0]))return cmpv(ev(n[2]),ev(n[3]),o);const x=num(ev(n[2])),y=num(ev(n[3]));if(o==='/'&&!y)throw $Z;if(o==='^'&&!x&&y<=0)throw y?$Z:$U;const r=o==='+'?x+y:o==='-'?x-y:o==='*'?x*y:o==='/'?x/y:x**y;if(!isFinite(r)||r!==r)throw $U;return r}
function workbook(text){cells=new Map();const order=[];for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=at(ref),x={};if(s[0]==='='){let ast;try{ast=parse(s.slice(1))}catch(e){ast=['e',$V];RF=[]}x.ast=ast;x.refs=RF;order.push(ref)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cells.set(r*32+c,x)}
const graph=new Map();for(const[k,x]of cells){if(!x.ast)continue;const e=[];for(const q of x.refs)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const t=cells.get(r*32+c);if(t?.ast)e.push(r*32+c)}graph.set(k,e)}
for(const k of graph.keys()){const s=new Set([k]),q=[...graph.get(k)];let n;while((n=q.pop())!==undefined){if(n===k){cells.get(k).v={e:'#CIRC!'};break}if(!s.has(n)){s.add(n);q.push(...graph.get(n))}}}
const fmt=v=>typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):v&&v.e?v.e:String(v||0);
return order.map(ref=>{const[c,r]=at(ref);let v;try{v=get(c,r)}catch(e){v={e}}return ref+'\t'+fmt(v)+'\n'}).join('')}
for(const id of readdirSync(I).sort()){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',workbook(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
