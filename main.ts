import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const _V='#VALUE!',_N='#N/A',_U='#NUM!',_D='#DIV/0!';
const X=v=>v?.[0]==='#';
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const R=/(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const Q=s=>{const t=[];for(const m of s.matchAll(R)){let j=0;while(m[++j]==null);t.push([j-1,j===1?+m[1]:j===2?m[2].slice(1,-1).replaceAll('""','"'):j===3?m[3].replaceAll('$',''):j===4?m[4].toUpperCase():m[5]]);}
let i=0;const o=v=>t[i]?.[0]===4&&t[i][1]===v;
const B=(n,p)=>()=>{let a=n();while(p.includes(t[i]?.[1]))a=['b',t[i++][1],a,n()];return a;};
const p=()=>{const u=t[i++];
if(u[0]===0||u[0]===1)return['l',u[1]];
if(u[0]===2){const s=u[1].split(':'),[c1,r1]=A(s[0]),[c2,r2]=A(s[1]||s[0]);return s[1]==null?['r',c1,r1]:['g',Math.min(c1,c2),Math.min(r1,r2),Math.max(c1,c2),Math.max(r1,r2)];}
if(u[0]===3){if(o('(')){i++;const a=[];for(;!o(')');a.push(c()))if(a.length)i++;i++;return['f',u[1],a];}if(u[1]==='TRUE'||u[1]==='FALSE')return['l',u[1][0]==='T'];return['n',u[1]];}
const e=c();return i++,e;};
const w=()=>{let a=o('-')||o('+')?['u',t[i++][1],w()]:p();for(;o('%');i++)a=['p',a];return a;};
const c=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce((n,p)=>B(n,p),w);
return c();};
const W=s=>{
const M={},F=[];
for(const l of s.split('\n')){if(!l)continue;const p=l.split('\t'),v=p[1],[c,r]=A(p[0]),x={c,r,f:p[0]};
if(v[0]==='='){x.t=v.slice(1);x.a=Q(x.t);F.push(x);}
else x.v=v[0]==="'"?v.slice(1):v==='TRUE'?true:v==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(v)?+v:v;
M[r*32+c]=x;}
for(const z of F){const o=[];
for(const m of z.t.matchAll(R)){if(m[3]==null)continue;const p=m[3].replaceAll('$','').split(':'),a=A(p[0]),b=A(p[1]||p[0]);
for(const g of F)if(g.c>=Math.min(a[0],b[0])&&g.c<=Math.max(a[0],b[0])&&g.r>=Math.min(a[1],b[1])&&g.r<=Math.max(a[1],b[1]))o.push(g);}
z.d=o;}
const G=new Set();
for(const z of F){const q=[z],s=new Set();
while(q.length){const v=q.pop();for(const w of v.d)if(w===z){G.add(z);q.length=0;break;}else if(!s.has(w)){s.add(w);q.push(w);}}}
const V=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(G.has(x))return'#CIRC!';x.v??=J(x.a)??0;return x.v;};
const N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(X(v))return v;if(typeof v!=='string')return typeof v==='number'?v:v===null?0:v?1:0;const m=N.exec(v);return m===null?_V:m[2]==='%'?+m[1]/100:+m[1];};
const tt=v=>typeof v==='string'?v:v===null?'':X(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+(+v.toPrecision(15));
const tb=v=>{if(X(v))return v;if(typeof v!=='string')return typeof v==='boolean'?v:v===null?false:v!==0;const u=v.toUpperCase();return u==='TRUE'||u==='FALSE'?u==='TRUE':_V;};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const nz=(a,b)=>a===null?(rk(b)===0?0:rk(b)===1?'':false):a;
const od=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;a=x===1?a.toLowerCase():+a;b=x===1?b.toLowerCase():+b;return a<b?-1:a>b?1:0;};
const rc=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const al=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
const nm=a=>{const o=[];for(const n of a){const q=rc(n);for(const v of q!==null?al(q):[tn(J(n))]){if(X(v))return v;typeof v==='number'&&o.push(v);}}return o;};
const lk=(v,l,t)=>{let z=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||rk(x)!==rk(v))continue;const o=od(x,v),m=t===0?o===0:t>0?o<=0:o>=0;if(m){if(!t)return k;z=k;}else if(t)break;}return z;};
const fn=x=>isFinite(x)?x:_U;
const wi=a=>{const v=tn(J(a));return X(v)?v:Math.trunc(v);};
const am=(q,m)=>{const x=nm(q);if(X(x))return x;const s=x.reduce((a,b)=>a+b,0);if(m<2)return m?x.length?fn(s/x.length):_D:fn(s);return x.length?Math[m>2?'max':'min'](...x):0;};
const sd=(a,l)=>{const t=tt(J(a[0]));if(X(t))return t;const n=a.length===2?wi(a[1]):1;if(X(n))return n;if(n<0)return _V;return l?t.slice(0,n):t.slice(Math.max(0,t.length-n));};
const pt=(a,k)=>{let n=tn(J(a[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return _U;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const H={
SUM:q=>am(q,0),AVERAGE:q=>am(q,1),MIN:q=>am(q,2),MAX:q=>am(q,3),
COUNT:q=>{let n=0;for(const x of q){const r=rc(x);if(r!==null){for(const v of al(r))if(typeof v==='number')n++;continue;}const v=J(x);n+=v!==null&&!X(tn(v));}return n;},
IF:q=>{const c=tb(J(q[0]));if(X(c))return c;return c?J(q[1]):q.length===3?J(q[2]):false;},
VLOOKUP:q=>{const v=J(q[0]);if(X(v)||v===null)return X(v)?v:_N;const r=rc(q[1]);if(r===null)return _V;const c=wi(q[2]);if(X(c))return c;const p=q.length===4?tb(J(q[3])):true;if(X(p))return p;if(c<1||c>r[3]-r[1]+1)return c<1?_V:'#REF!';const k=lk(v,al([0,r[1],r[2],r[1],r[4]]),p?1:0);if(k<0)return _N;return V(r[1]+c-1,r[2]+k);},
INDEX:q=>{const r=rc(q[0]);if(r===null)return _V;let a=wi(q[1]),c=q.length===3?wi(q[2]):1;if(X(a))return a;if(X(c))return c;if(q.length!==3&&r[2]===r[4]&&r[3]>r[1])c=a,a=1;if(a<1||c<1)return _V;if(a>r[4]-r[2]+1||c>r[3]-r[1]+1)return'#REF!';return V(r[1]+c-1,r[2]+a-1);},
MATCH:q=>{const v=J(q[0]);if(X(v)||v===null)return X(v)?v:_N;const r=rc(q[1]);if(r===null)return _V;let t=q.length===3?wi(q[2]):1;if(X(t))return t;if(r[2]!==r[4]&&r[1]!==r[3])return _N;const k=lk(v,al(r),Math.sign(t));return k<0?_N:k+1;},
CONCAT:q=>{let s='';for(const x of q){const r=rc(x);for(const v of r!==null?al(r):[J(x)]){let t;if(X(t=tt(v)))return t;s+=t;}}return s;},
LEFT:q=>sd(q,1),RIGHT:q=>sd(q,0),
LEN:q=>(t=>X(t)?t:t.length)(tt(J(q[0]))),
DATE:q=>{const p=q.map(wi),[y,m,d]=p,s=Date.UTC(y,m-1,d)/864e5+25569;for(const v of p)if(X(v))return v;if(y<1900||y>9999)return _U;return s>=61&&s<=2958465?s:_U;},
YEAR:q=>pt(q,0),MONTH:q=>pt(q,1),DAY:q=>pt(q,2)};
const bn=(o,a,b)=>{if(o==='&'){const s=tt(a),t=tt(b);return X(s)?s:X(t)?t:s+t;}
if('<>=<='.includes(o)){if(X(a))return a;if(X(b))return b;const d=od(a,b);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0;}
const x=tn(a),y=tn(b);if(X(x))return x;if(X(y))return y;
if(o==='/')return y===0?_D:fn(x/y);
if(o==='^'){const p=Math.pow(x,y);return x===0&&y<=0?y===0?_U:_D:Number.isNaN(p)?_U:fn(p);}
return fn(o==='+'?x+y:o==='-'?x-y:x*y);};
const JD={l:n=>n[1],r:n=>V(n[1],n[2]),g:()=>_V,n:()=>'#NAME?',u:n=>n[1]==='+'?J(n[2]):(x=>X(x)?x:x===0?0:-x)(tn(J(n[2]))),p:n=>(x=>X(x)?x:x/100)(tn(J(n[1]))),f:n=>(H[n[1]]||(()=> '#NAME?'))(n[2]),b:n=>bn(n[1],J(n[2]),J(n[3]))};
const J=n=>!n?_V:(JD[n[0]]||(()=>_V))(n);
return F.map(x=>{const v=V(x.c,x.r);return x.f+'\t'+(X(v)?v:v===true?'TRUE':v===false?'FALSE':typeof v==='string'?'"'+v+'"':v===null?'0':v||0+'')+'\n';}).join('');};
for(const d of fs.readdirSync(I)){const o=O+'/'+d,t=fs.readFileSync(I+'/'+d+'/workbook.txt','utf8');fs.mkdirSync(o,{recursive:!0});fs.writeFileSync(o+'/values.txt',W(t));}
