import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:U='/output'}=process.env;
const[A0,A1,A2,A3,A4,A5,A6]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const e=v=>v?.e,f=x=>isFinite(x)?x:A5;
const K=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|([<>=]+|[-+*/^&=<>%(),]))/y;
const C=s=>[s.charCodeAt()-64,+s.slice(1)];
function P(S){const t=[];let a=0,m;for(;a<S.length;){if(!S.slice(a).trim())break;K.lastIndex=a;m=K.exec(S);if(!m)throw a;a=K.lastIndex;t.push(m);}
let i=0;const o=v=>t[i]?.[5]==v,x=v=>{if(!o(v))throw v;i++},O=['=<> <= >=','&','+-','*/','^'];
const p=()=>{const u=t[i++];if(!u)throw 0;
if(u[1])return['l',+u[1]];
if(u[2])return['l',u[2].slice(1,-1).replaceAll('""','"')];
if(u[3]){const[A,b]=u[3].replaceAll('$','').split(':'),F=C(A),G=C(b||A);return['g',Math.min(F[0],G[0]),Math.min(F[1],G[1]),Math.max(F[0],G[0]),Math.max(F[1],G[1])];}
if(u[4]){const w=u[4].toUpperCase();if(o('(')){i++;const A=[];if(!o(')')){A.push(r(0));for(;o(',');)i++,A.push(r(0));}x(')');return['f',w,A];}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['n',w];}
if(u[5]=='('){const a=r(0);return x(')'),a;}throw u[5];};
const u=()=>o('-')||o('+')?['u',t[i++][5],u()]:p();
const y=()=>{let a=u();for(;o('%');)i++,a=['p',a];return a};
const r=k=>{let a=k>4?y():r(k+1);for(;k<5&&O[k].includes(t[i]?.[5]);)a=['b',t[i++][5],a,r(k+1)];return a};
const R=r(0);if(t[i])throw 1;return R;}
function W(t){const m=new Map(),L=[];
for(const l of t.split('\n')){if(!l)continue;const i=l.indexOf('\t'),s=/^([A-Z])([1-9]\d{0,2})$/.exec(l.slice(0,i));const c=s[1].charCodeAt()-64,r=+s[2],o=l.slice(i+1),F=o[0]=='=';if(F)L.push(s[0]);m.set(r*32+c,{c,r,f:F,a:F?P(o.slice(1)):0,v:F?null:o[0]=="'"?o.slice(1):o=='TRUE'?true:o=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(o)?+o:o});}
const Y=[...m.values()].filter(x=>x.f),G=new Map();
for(const y of Y){const o=new Set(),w=n=>{if(n[0]=='g'){for(const g of Y)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g);}else if(n[0]=='b'){w(n[2]);w(n[3]);}else if(n[0]=='u')w(n[2]);else if(n[0]=='p')w(n[1]);else if(n[0]=='f')for(const a of n[2])w(a);};w(y.a);G.set(y,o);}
const Z=new Set();
for(const y of Y){const s=new Set(),k=[...G.get(y)];for(;k.length;){const x=k.pop();if(x===y){Z.add(y);break;}if(s.has(x))continue;s.add(x);k.push(...G.get(x));}}
const R=/^ *([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?) *(%?) *$/;let _;
const N=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?(v?1:0):(_=R.exec(v))?_[2]=='%'?_[1]/100:+_[1]:A1;
const T=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const Q=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:A1;
const k=v=>v===+v?0:typeof v=='string'?1:2;
const O=(a,c)=>{if(a===null)a=c===null?false:[0,'',false][k(c)];if(c===null)c=[0,'',false][k(a)];const A=k(a),B=k(c);if(A!=B)return A<B?-1:1;if(A==1)a=a.toLowerCase(),c=c.toLowerCase();return a<c?-1:a>c?1:0;};
const S=(a,c)=>a!==null&&c!==null&&!e(a)&&!e(c)&&k(a)==k(c);
const H=v=>e(v)?v:Math.trunc(v);
const K2=a=>H(N(E(a)));
const g=(c,r)=>{const x=m.get(r*32+c);return!x?null:!x.f?x.v:Z.has(x)?A6:x.v===null?(x.v=E(x.a)??0):x.v;};
const q=n=>n&&n[0]=='g'?n:0;
const J=x=>{const o=[];for(let r=x[2];r<=x[4];r++)for(let c=x[1];c<=x[3];c++)o.push(g(c,r));return o;};
const M=a=>{const o=[];for(const x of a){const w=q(x);for(const v of w?J(w):[N(E(x))]){if(e(v))return v;if(!w||v===+v)o.push(v);}}return o;};
const l=(v,x,t)=>{let f=-1;for(let i=0;i<x.length;i++){const a=x[i];if(!S(a,v))continue;const o=O(a,v);if(!o&&!t)return i;if(t){if(t*o<=0)f=i;else break;}}return f;};
const h=u=>a=>{const x=M(a);return e(x)?x:u(x)};
function s(a,l){const t=T(E(a[0])),n=a.length==2?K2(a[1]):1;if(e(t))return t;if(e(n))return n;if(n<0)return A1;return l?t.slice(0,n):t.slice(Math.max(0,t.length-n));}
function p(a,k){let n=N(E(a[0]));return e(n)?n:(n=Math.floor(n))<61||n>2958465?A5:new Date((n-25569)*864e5).toISOString().slice(0,10).split('-').map(Number)[k];}
const F={__proto__:null,
SUM:h(x=>f(x.reduce((s,y)=>s+y,0))),
AVERAGE:h(x=>x.length?f(x.reduce((s,y)=>s+y,0)/x.length):A0),
MIN:h(x=>x.reduce((s,y)=>y<s?y:s,x.length?x[0]:0)),
MAX:h(x=>x.reduce((s,y)=>y>s?y:s,x.length?x[0]:0)),
COUNT:a=>{let n=0;for(const x of a){const w=q(x);if(w){for(const v of J(w))if(v===+v)n++;}else{const v=E(x);if(v===+v)n++;else if(typeof v=='boolean'||(typeof v=='string'&&!e(N(v))))n++;}}return n;},
IF:a=>{const c=Q(E(a[0]));return e(c)?c:c?E(a[1]):a.length==3?E(a[2]):false},
VLOOKUP:a=>{const v=E(a[0]);if(e(v))return v;if(v===null)return A4;const w=q(a[1]);if(!w)return A1;const c=K2(a[2]),n=a.length==4?Q(E(a[3])):true;if(e(c))return c;if(e(n))return n;if(c<1)return A1;if(c>w[3]-w[1]+1)return A2;const k=l(v,J([0,w[1],w[2],w[1],w[4]]),n?1:0);return k<0?A4:g(w[1]+c-1,w[2]+k)},
INDEX:a=>{const w=q(a[0]);if(!w)return A1;let r=K2(a[1]),c=1;if(e(r))return r;if(a.length==3){c=K2(a[2]);if(e(c))return c;}else if(w[2]==w[4]&&w[3]>w[1]){c=r;r=1;}if(r<1||c<1)return A1;if(r>w[4]-w[2]+1||c>w[3]-w[1]+1)return A2;return g(w[1]+c-1,w[2]+r-1)},
MATCH:a=>{const v=E(a[0]);if(e(v))return v;if(v===null)return A4;const w=q(a[1]);if(!w)return A1;let t=1;if(a.length==3){t=K2(a[2]);if(e(t))return t;t=Math.sign(t);}if(w[2]!=w[4]&&w[1]!=w[3])return A4;const k=l(v,J(w),t);return k<0?A4:k+1},
CONCAT:a=>{let s='';for(const x of a){const w=q(x);for(const v of w?J(w):[E(x)]){const t=T(v);if(e(t))return t;s+=t;}}return s},
LEFT:a=>s(a,1),RIGHT:a=>s(a,0),
LEN:a=>{const t=T(E(a[0]));return e(t)?t:t.length},
DATE:a=>{if(a.length!=3)return A1;const p=a.map(K2);const n=p.find(e);if(n)return n;if(p[0]<1900||p[0]>9999)return A5;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?A5:s},
YEAR:a=>p(a,0),MONTH:a=>p(a,1),DAY:a=>p(a,2)};
const X=(o,a,c)=>{if(o=='&'){const s=T(a),t=T(c);return e(s)?s:e(t)?t:s+t;}if('=<> <= >='.includes(o)){if(e(a))return a;if(e(c))return c;const d=O(a,c);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0;}const x=N(a),y=N(c);if(e(x))return x;if(e(y))return y;if(o=='/')return y==0?A0:f(x/y);if(o=='^'){const p=x**y;return x==0&&y==0?A5:x==0&&y<0?A0:p!=p?A5:f(p);}return f(o=='+'?x+y:o=='-'?x-y:x*y);};
const E=n=>{if(!n)return A1;const k=n[0];if(k=='l')return n[1];if(k=='g')return n[1]-n[3]||n[2]-n[4]?A1:g(n[1],n[2]);if(k=='n')return A3;if(k=='u'){const v=E(n[2]);if(n[1]=='+')return v;const x=N(v);return e(x)?x:-x||0;}if(k=='p'){const x=N(E(n[1]));return e(x)?x:x/100;}if(k=='f'){const t=F[n[1]];return t?t(n[2]):A3;}return X(n[1],E(n[2]),E(n[3]));};
const z=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):(v||0)+'';
return L.map(r=>r+'\t'+z(g(...C(r)))+'\n').join('');}
for(const id of b(I).sort())a(U+'/'+id,{recursive:true}),d(U+'/'+id+'/values.txt',W(c(I+'/'+id+'/workbook.txt','utf8')));
