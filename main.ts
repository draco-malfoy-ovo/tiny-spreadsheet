import{mkdirSync as MD,readdirSync as RD,readFileSync as RF,writeFileSync as WF}from'node:fs';
const ID=process.env.MAKEFUN_INPUT_DIR??'/input',OD=process.env.MAKEFUN_OUTPUT_DIR??'/output',E=c=>({e:c}),s=v=>v?.e!=null,V='#VALUE!',W='#DIV/0!',M='#NUM!',A='#N/A',R='#REF!',G='#NAME?';
function parse(t,i=0){const sk=()=>{while(t[i]==' ')i++},po=os=>{sk();for(const o of os)if(t.startsWith(o,i))return o;return null},bin=(nx,os)=>()=>{let a=nx(),o;while((o=po(os))){i+=o.length;a=['b',o,a,nx()]}return a},p2=x=>[x.charCodeAt(0)-64,+x.slice(1)];
const prim=()=>{sk();const ch=t[i];
if(ch=='('){i++;const e=cmp();sk();i++;return e}
if(ch=='"'){const m=/^"(?:[^"]|"")*"/.exec(t.slice(i));i+=m[0].length;return['l',m[0].slice(1,-1).replaceAll('""','"')]}
if(ch>='0'&&ch<='9'){const m=/^\d+(\.\d+)?/.exec(t.slice(i));i+=m[0].length;return['l',+m[0]]}
const rm=/^\$?[A-Z]\$?[1-9]\d{0,2}(:\$?[A-Z]\$?[1-9]\d{0,2})?(?![A-Za-z0-9_.(])/.exec(t.slice(i));
if(rm){i+=rm[0].length;const[p,q]=rm[0].replaceAll('$','').split(':');if(q===undefined)return['a',...p2(p)];const a=p2(p),b=p2(q);return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
const w=/^[A-Za-z_][A-Za-z0-9_.]*/.exec(t.slice(i))[0].toUpperCase();i+=w.length;sk();
if(t[i]=='('){i++;const as=[];sk();if(t[i]!=')'){as.push(cmp());while(po(',')){i++;as.push(cmp())}}sk();i++;return['f',w,as]}
return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['m',w]};
const un=()=>{const o=po('-+');return o?(i++,['u',o,un()]):prim()},pct=()=>{let a=un();while(po('%')){i++;a=['p',a]}return a},cmp=['^','*/','+-','&',['<>','<=','>=','=','<','>']].reduce((nx,os)=>bin(nx,os),pct);
return cmp()}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function run(text){const at=new Map,fm=[];
for(const ln of text.split('\n')){if(!ln)continue;const[ref,tx]=ln.split('\t'),f=tx.startsWith('='),o={ref,c:ref.charCodeAt(0)-64,r:+ref.slice(1),f,ast:f?parse(tx,1):null,val:f?undefined:tx.startsWith("'")?tx.slice(1):tx=='TRUE'?true:tx=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(tx)?+tx:tx};at.set(o.c+o.r*32,o);if(f)fm.push(o)}
const cl=(n,st)=>{if(!Array.isArray(n))return;if(n[0]=='a')st.add(n[1]+n[2]*32);else if(n[0]=='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)st.add(c+r*32)}else for(const x of n)cl(x,st)};
for(const f of fm){const st=new Set;cl(f.ast,st);f.dp=[...st].map(k=>at.get(k)).filter(x=>x?.f)}
const circ=new Set;
for(const f of fm){const sn=new Set([f]),go=x=>x.dp.some(y=>y===f||(!sn.has(y)&&(sn.add(y),go(y))));if(go(f))circ.add(f)}
const fi=x=>Number.isFinite(x)?x:E(M),tn=v=>typeof v=='number'?v:v===null?0:s(v)?v:typeof v=='boolean'?v?1:0:(m=>m===null?E(V):m[2]=='%'?+m[1]/100:+m[1])(NR.exec(v)),tt=v=>typeof v=='string'?v:v===null?'':s(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15))),tb=v=>typeof v=='boolean'?v:s(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:E(V))(v.toUpperCase()),rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{const z=(v,o)=>v===null&&o!==null?[0,'',false][rk(o)]:v;a=z(a,b);b=z(b,a);if(a===null)return 0;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0};
const cv=(c,r)=>{const x=at.get(c+r*32);if(!x)return null;if(!x.f)return x.val;if(circ.has(x))return E('#CIRC!');if(x.val===undefined){const v=ev(x.ast);x.val=v===null?0:v===undefined?E(V):v}return x.val},rc=n=>n[0]=='g'?[n[1],n[2],n[3],n[4]]:n[0]=='a'?[n[1],n[2],n[1],n[2]]:null,co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o},vs=a=>a.flatMap(x=>{const q=rc(x);return q?co(q).map(v=>[v,1]):[[ev(x),0]]});
const ns=a=>{const o=[];for(const[v,rf]of vs(a)){if(rf){if(s(v))return v;if(typeof v=='number')o.push(v)}else{const x=tn(v);if(s(x))return x;o.push(x)}}return o},lk=(v,ls,t)=>{let f=-1;for(let k=0;k<ls.length;k++){const x=ls[k];if(x===null||s(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f},wh=v=>s(v)?v:Math.trunc(v),cnt=(a,l,h)=>a.length>=l&&a.length<=h,W2=(a,i)=>wh(tn(ev(a[i])));
const side=(a,lt)=>{if(!cnt(a,1,2))return E(V);const t=tt(ev(a[0]));if(s(t))return t;const n=a.length==2?W2(a,1):1;return s(n)?n:n<0?E(V):lt?t.slice(0,n):n==0?'':t.slice(-n)},part=(a,k)=>{if(!cnt(a,1,1))return E(V);let n=tn(ev(a[0]));if(s(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(M);const t=new Date((n-25569)*864e5).toISOString();return +t.slice([0,5,8][k],[4,7,10][k])},mm=(a,g)=>{const x=ns(a);if(s(x))return x;let m=x.length?x[0]:0;for(const v of x)if(g?v>m:v<m)m=v;return m},vq=a=>{const v=ev(a[0]);if(s(v))return v;if(v===null)return E(A);const q=rc(a[1]);return q?[v,q]:E(V)},bd=(q,r,c)=>r<1||c<1?E(V):r>q[3]-q[1]+1||c>q[2]-q[0]+1?E(R):null,ag=(a,av)=>{const x=ns(a);if(s(x))return x;const t=x.reduce((p,q)=>p+q,0);return av?(x.length?fi(t/x.length):E(W)):fi(t)};
const FN={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT(a){let n=0;for(const[v,rf]of vs(a)){if(typeof v=='number')n++;else if(!rf&&(typeof v=='boolean'||(typeof v=='string'&&!s(tn(v)))))n++}return n},
IF(a){if(!cnt(a,2,3))return E(V);const c=tb(ev(a[0]));return s(c)?c:c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP(a){if(!cnt(a,3,4))return E(V);const r=vq(a);if(s(r))return r;const[v,q]=r,col=W2(a,2);if(s(col))return col;const ap=a.length==4?tb(ev(a[3])):true;if(s(ap))return ap;const e=bd(q,1,col);if(e)return e;const k=lk(v,co([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?E(A):cv(q[0]+col-1,q[1]+k)},
INDEX(a){if(!cnt(a,2,3))return E(V);const q=rc(a[0]);if(!q)return E(V);let row=W2(a,1);if(s(row))return row;let col=1;if(a.length==3){col=W2(a,2);if(s(col))return col}else if(q[1]==q[3]&&q[2]>q[0]){col=row;row=1}const e=bd(q,row,col);return e||cv(q[0]+col-1,q[1]+row-1)},
MATCH(a){if(!cnt(a,2,3))return E(V);const r=vq(a);if(s(r))return r;const[v,q]=r;let t=1;if(a.length==3){t=W2(a,2);if(s(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return E(A);const k=lk(v,co(q),t);return k<0?E(A):k+1},
CONCAT(a){let t='';for(const[v]of vs(a)){const x=tt(v);if(s(x))return x;t+=x}return t},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>!cnt(a,1,1)?E(V):(t=>s(t)?t:t.length)(tt(ev(a[0]))),
DATE(a){if(!cnt(a,3,3))return E(V);const p=[W2(a,0),W2(a,1),W2(a,2)];for(const v of p)if(s(v))return v;const[y,mo,d]=p;if(y<1900||y>9999)return E(M);const z=Date.UTC(y,mo-1,1)/864e5+25569+(d-1);return z<61||z>2958465?E(M):z},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){const k=n[0];
if(k=='l')return n[1];if(k=='a')return cv(n[1],n[2]);if(k=='g')return E(V);if(k=='m')return E(G);
if(k=='u'){const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return s(x)?x:x===0?0:-x}
if(k=='p'){const x=tn(ev(n[1]));return s(x)?x:x/100}
if(k=='f'){const f=FN[n[1]];return f?f(n[2]):E(G)}
const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op=='&'){const x=tt(a);if(s(x))return x;const t=tt(b);return s(t)?t:x+t}
if(!'+-*/^'.includes(op)){if(s(a))return a;if(s(b))return b;const o=od(a,b);return op=='='?o==0:op=='<>'?o!==0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=tn(a);if(s(x))return x;const y=tn(b);if(s(y))return y;
if(op=='/')return y===0?E(W):fi(x/y);
if(op=='^'){if(x===0&&y===0)return E(M);if(x===0&&y<0)return E(W);const p=Math.pow(x,y);return Number.isNaN(p)?E(M):fi(p)}
return fi(op=='+'?x+y:op=='-'?x-y:x*y)}
const fmt=v=>s(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v);
return fm.map(x=>`${x.ref}\t${fmt(cv(x.c,x.r))}\n`).join('')}
for(const id of RD(ID)){MD(`${OD}/${id}`,{recursive:true});WF(`${OD}/${id}/values.txt`,run(RF(`${ID}/${id}/workbook.txt`,'utf8')))}
