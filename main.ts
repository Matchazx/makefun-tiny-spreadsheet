import fs from'fs';
const p=process.env,I=p.MAKEFUN_INPUT_DIR||'/input',O=p.MAKEFUN_OUTPUT_DIR||'/output';
const E=c=>({e:c}),e=v=>v?.e,K=x=>isFinite(x)?x:E('#NUM!'),U=v=>e(v)?v:Math.trunc(v);
const D=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+25569;
const C=z=>new Date((z-25569)*864e5).toJSON().slice(0,10).split('-').map(Number);
const a=s=>[s.charCodeAt(0)%32,+s.slice(1)];
function P(s){const t=[];let m,i=0;const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;while(X.lastIndex<s.length&&(m=X.exec(s)))t.push(m);
const o=v=>v==t[i]?.[5];
const B=(n,q)=>()=>{let r=n();while(~q.indexOf(t[i]?.[5]))r=['b',t[i++][5],r,n()];return r};
const p=()=>{const q=t[i++];
if(q[1])return['n',q[1]-0];
if(q[2])return['n',q[2].slice(1,-1).replaceAll('""','"')];
if(q[3]){const u=q[3].replace(/\$/g,'').split(':'),w=a(u[0]),v=a(u[1]||u[0]);if(u.length==1)return['r',w[0],w[1]];return['R',w[0],w[1],v[0],v[1]]}
if(q[4]){const w=q[4].toUpperCase();if(!o('('))return['n',{TRUE:true,FALSE:false}[w]??E('#NAME?')];const b=[];for(i++;!o(')');o(',')&&++i)b.push(c());return i++,['f',w,b]}
const r=c();i++;return r};
const u=()=>o('-')||o('+')?['u',t[i++][5],u()]:p();
const g=()=>{let b=u();for(;o('%');i++)b=['%',b];return b};
const c=B(B(B(B(B(g,'^'),'*/'),'+-'),'&'),'<>=<=');
return c()}
const Q=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number'||v==null)return v||0;if(e(v))return v;if(typeof v=='boolean')return+v;const q=Q.exec(v);return q?+q[1]/(q[4]?100:1):E('#VALUE!')};
const S=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const T=v=>{if(e(v)||typeof v=='boolean')return v;if(v==null)return false;if(typeof v=='number')return!!v;const u=v.toUpperCase();return{TRUE:true,FALSE:false}[u]??E('#VALUE!')};
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const G=v=>typeof v=='string'?'':typeof v=='number'?0:false;
const J=(a,b)=>{a??=G(b);b??=G(a);const r=k(a)-k(b);if(r)return r<0?-1:1;if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const L=(v,l,t)=>{let q=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x==null||v==null||e(x)||e(v)||k(x)!=k(v))continue;const o=J(x,v);if(!t){if(!o)return j}else if(o*t<=0)q=j;else break}return q};
function W(t){const M=new Map(),d=[];for(const l of t.split('\n'))if(l){const[r,y]=l.split('\t'),[c,n]=a(r),x={r,c,n};if(y[0]=='=')x.a=P(y.slice(1)),d.push(x);else x.v=y[0]=="'"?y.slice(1):{TRUE:true,FALSE:false}[y]??(/^-?\d+(\.\d+)?$/.test(y)?+y:y);M.set(x.n<<5|x.c,x)}
const R=n=>n[0]=='R'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:0;
const h=x=>{const o=[];const w=n=>{const q=R(n);if(q){for(const z of M.values())if(z.a&&z.c>=q[0]&&z.c<=q[2]&&z.n>=q[1]&&z.n<=q[3])o.push(z)}else if(n[0]=='b')w(n[2]),w(n[3]);else if(n[0]=='f')n[2].forEach(w);else if(n[0]=='u'||n[0]=='%')w(n.at(-1))};w(x.a);return o};
const Z=new Set();
for(const x of M.values())if(x.a){const q=new Set(h(x));for(const y of q)if(x==y){Z.add(x);break}else h(y).forEach(q.add,q)}
const g=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;x.v??(x.v=Z.has(x)?E('#CIRC!'):j(x.a)??0);return x.v};
const A=([a,b,c,d])=>{const o=[];for(let r=b;d>=r;r++)for(let x=a;x<=c;x++)o.push(g(x,r));return o};
const n=a=>{const o=[];for(const q of a){let v;const w=R(q);if(w)for(const x of A(w)){if(e(x))return x;typeof x=='number'&&o.push(x)}else if(e(v=N(j(q))))return v;else o.push(v)}return o};
const u=(a,l)=>{if(a.length-1>>>0>1)return E('#VALUE!');const t=S(j(a[0]));if(e(t))return t;const n=a[1]?H(a[1]):1;if(e(n))return n;return n<0?E('#VALUE!'):l?t.slice(0,n):t.slice(-n||1/0)};
const v=(a,k)=>{if(a.length-1)return E('#VALUE!');let n=N(j(a[0]));if(e(n))return n;if((n=Math.floor(n))-61>>>0>2958404)return E('#NUM!');return C(n)[k]};
const m=x=>x.reduce((s,y)=>y+s,0);
const $=a=>{const v=j(a[0]);if(e(v))return v;if(null==v)return E('#N/A');const q=R(a[1]);if(!q)return E('#VALUE!');return[v,q]};
const H=q=>U(N(j(q)));
const _=(a,f)=>{const v=n(a);return e(v)?v:f(v)};
const V={
SUM:a=>_(a,x=>K(m(x))),
AVERAGE:a=>_(a,x=>x.length?K(m(x)/x.length):E('#DIV/0!')),
MIN:a=>_(a,x=>x.length&&Math.min(...x)),
MAX:a=>_(a,x=>x.length&&Math.max(...x)),
COUNT:a=>{let y=0;for(const q of a){const w=R(q);if(w){for(const v of A(w))typeof v=='number'&&y++}else{const v=j(q);if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!e(N(v)))y++;}}return y},
IF:a=>{if(a.length-2>>>0>1)return E('#VALUE!');const c=T(j(a[0]));return e(c)?c:c?j(a[1]):a[2]?j(a[2]):false},
VLOOKUP:a=>{if(a.length-3>>>0>1)return E('#VALUE!');const w=$(a);if(e(w))return w;const[v,q]=w;const c=H(a[2]);if(e(c))return c;const p=a[3]?T(j(a[3])):true;if(e(p))return p;if(c<1)return E('#VALUE!');if(c>q[2]-q[0]+1)return E('#REF!');q[2]=q[0];const k=L(v,A(q),p?1:0);return k<0?E('#N/A'):g(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length-2>>>0>1)return E('#VALUE!');const q=R(a[0]);if(!q)return E('#VALUE!');let r=H(a[1]);if(e(r))return r;let c=a[2]?H(a[2]):1;if(e(c))return c;if(!a[2]&&q[1]==q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1)return E('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length-2>>>0>1)return E('#VALUE!');const w=$(a);if(e(w))return w;const[v,q]=w;let t=a[2]?H(a[2]):1;if(e(t))return t;t=Math.sign(t);if(q[1]-q[3]&&q[0]-q[2])return E('#N/A');const k=L(v,A(q),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(const q of a)for(const v of R(q)?A(R(q)):[j(q)]){const t=S(v);if(e(t))return t;s+=t}return s},
LEFT:a=>u(a,1),RIGHT:a=>u(a,0),
LEN:a=>{if(a.length-1)return E('#VALUE!');const t=S(j(a[0]));return e(t)?t:t.length},
DATE:a=>{if(a.length-3)return E('#VALUE!');const p=a.map(H);if(p.some(e))return p.find(e);const y=p[0];if(y-1900>>>0>8099)return E('#NUM!');const o=y*12+p[1]-1,w=o/12|0,s=D(w,o%12+1,1)+p[2]-1;return s!=s||s-61>>>0>2958404?E('#NUM!'):s},
YEAR:a=>v(a,0),MONTH:a=>v(a,1),DAY:a=>v(a,2)};
function j(n){if(n[0]=='n')return n[1];if(n[0]=='r')return g(n[1],n[2]);if(n[0]=='R')return E('#VALUE!');if(n[0]=='u'){const v=j(n[2]);if(n[1]=='+')return v;const x=N(v);return e(x)?x:-x||0}if(n[0]=='%'){const x=N(j(n[1]));return e(x)?x:x/100}if(n[0]=='f'){const q=V[n[1]];return q?q(n[2]):E('#NAME?')}return B(n[1],j(n[2]),j(n[3]))}
function B(o,a,b){if(o=='&'){const s=S(a),t=S(b);return e(s)?s:e(t)?t:s+t}if('<>=<='.includes(o)){if(e(a))return a;if(e(b))return b;const r=J(a,b);return eval('r'+(o=='='?'==':o=='<>'?'!=':o)+'0')}const x=N(a),y=N(b);if(e(x)||e(y))return e(x)?x:y;if(o=='/')return y?K(x/y):E('#DIV/0!');if(o=='^'){if(!x)return y?y<0?E('#DIV/0!'):0:E('#NUM!');const p=x**y;return p!=p?E('#NUM!'):K(p)}return K(eval('x'+o+'y'))}
const y=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v==null?'0':''+v;
return d.map(x=>x.r+'\t'+y(g(x.c,x.n))+'\n').join('')}
for(const i of fs.readdirSync(I))fs.mkdirSync(O+'/'+i,{recursive:true}),fs.writeFileSync(O+'/'+i+'/values.txt',W(fs.readFileSync(I+'/'+i+'/workbook.txt','utf8')))
