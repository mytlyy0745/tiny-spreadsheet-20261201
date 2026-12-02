import fs from'node:fs';
const[ED,EV,ER,EN,EA,EU,EC]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const ie=v=>v!==null&&typeof v==='object';
const NR=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/;
function tn(v){
if(typeof v==='number')return v;if(v===true)return 1;if(v===false||v===null)return 0;
const s=v.trim();if(!NR.test(s))throw EV;const p=s.endsWith('%');
return Number(p?s.slice(0,-1):s)/(p?100:1);
}
function tt(v){
return typeof v==='string'?v:v===null?'':v===true?'TRUE':v===false?'FALSE':''+ +v.toPrecision(15);
}
function tb(v){
if(typeof v==='boolean')return v;if(typeof v==='number')return v!==0;if(v===null)return false;
const u=v.toUpperCase();if(u==='TRUE')return true;if(u==='FALSE')return false;throw EV;
}
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
function cp(a,b){
if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];
const x=rk(a),y=rk(b);
if(x!==y)return x<y?-1:1;
if(x===1){a=a.toLowerCase();b=b.toLowerCase();}
else if(x===2){a=+a;b=+b;}
return a<b?-1:a>b?1:0;
}
const OP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const RR=/^\$?([a-z])\$?(\d+)$/i;
function rf(w){const m=RR.exec(w);return m&&[(m[1].charCodeAt(0)-1)&31,+m[2]];}
function ps(s){
const t=s.match(/\d*\.?\d+|"(?:[^"]|"")*"|[\w$]+|<=|>=|<>|\S/g)||[];
let p=0;
const k=()=>t[p],n=()=>t[p++],O=v=>k()===v;
function ex(m){
let l=O('-')?(n(),['-',ex(6)]):O('+')?(n(),ex(6)):pr();
while(O('%')){n();l=['%',l];}
for(;;){
const q=k(),d=OP[q];
if(!(d>=m))break;
l=['b',n(),l,ex(d+1)];
}
return l;
}
function pr(){
const q=n();
if(/^\d/.test(q))return['n',+q];
if(q[0]==='"')return['s',q.slice(1,-1).replace(/""/g,'"')];
if(q==='('){const e=ex(1);n();return e;}
const r=rf(q);
if(r){
if(O(':')){n();const r2=rf(n()),a=Math.min(r[0],r2[0]),b=Math.min(r[1],r2[1]),c=Math.max(r[0],r2[0]),d=Math.max(r[1],r2[1]);return['g',d-b+1,c-a+1,b,a];}
return['r',1,1,r[1],r[0]];
}
const u=q.toUpperCase();
if(u==='TRUE')return['l',true];
if(u==='FALSE')return['l',false];
if(O('(')){n();const a=[];if(!O(')')){a.push(ex(1));while(O(',')){n();a.push(ex(1));}}n();return['f',u,a];}
return['x'];
}
return ex(1);
}
let vs,fo,mm,cy;
function gv(k){
if(cy.has(k))throw EC;
let v=mm.get(k);
if(v===undefined&&fo.has(k)){try{v=ev(fo.get(k));}catch(e){v=e;}mm.set(k,v);}
if(v===undefined)return vs.get(k)??null;
if(ie(v))throw v;
return v;
}
function ev(x){
const t=x[0];
if(t==='n'||t==='s'||t==='l')return x[1];if(t==='x')throw EN;if(t==='r')return gv(x[3]*26+x[4]);if(t==='g')throw EV;
if(t==='-'||t==='%'){const v=tn(ev(x[1]));return t==='-'?-v:v/100;}
if(t==='b')return bn(x);if(t==='f')return cf(x[1],x[2]);
}
function bn(x){
const o=x[1];
if(o==='&'||OP[o]===1){
const a=ev(x[2]),b=ev(x[3]);
if(o==='&')return tt(a)+tt(b);
const c=cp(a,b);
return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];
}
let a=ev(x[2]),b=ev(x[3]);a=tn(a);b=tn(b);
let r;
if(o==='/'){if(b===0)throw ED;r=a/b;}
else if(o==='^'){
if(a===0&&b===0)throw EU;
if(a===0&&b<0)throw ED;
r=Math.pow(a,b);
}
else r={'+':a+b,'-':a-b,'*':a*b}[o];
if(!isFinite(r))throw EU;
return r;
}
function co(a){
if(a[0]==='r')return[a[3]*26+a[4]];
const o=[];
for(let r=a[3];r<a[3]+a[1];r++)for(let c=a[4];c<a[4]+a[2];c++)o.push(r*26+c);
return o;
}
function wk(a,f){
for(const q of a){
const g=q[0]==='r'||q[0]==='g';
for(const k of g?co(q):[q]){
let v;
try{v=g?gv(k):ev(q);}catch(e){v=e;}
const r=f(v,g?1:0);if(r!==undefined)return r;
}
}
}
function gg(k,a){
let s=k===5?'':0,n=0,mn=Infinity,mx=-Infinity;
const r=wk(a,(v,g)=>{
if(k===4){
if(ie(v))return;
if(typeof v==='number'||!g&&(typeof v==='boolean'||typeof v==='string'&&NR.test(v.trim())))n++;
return;
}
if(ie(v))return v;
if(k===5){s+=tt(v);return;}
if(g){if(typeof v!=='number')return;}
else v=tn(v);
s+=v;n++;if(v<mn)mn=v;if(v>mx)mx=v;
});
if(r!==undefined)throw r;
if(k===5)return s;
if(k===4)return n;
if(k<2){if(!isFinite(s))throw EU;if(k){if(!n)throw ED;return s/n;}return s;}
return n?k===2?mn:mx:0;
}
function lk(v,cs,ty){
let f=-1;for(let i=0;i<cs.length;i++){
let c;try{c=gv(cs[i]);}catch(e){continue;}
if(c===null||typeof c!==typeof v)continue;
const r=cp(c,v);
if(!ty){if(!r)return i;}else if(r*ty>0)break;else f=i;
}
return f;
}
function n0(a,i){
return Math.trunc(tn(ev(a[i])));
}
function vu(a){
const v=ev(a[0]);
if(v===null)throw EA;
const b=a[1];
if(b[0]!=='r'&&b[0]!=='g')throw EV;
const c=n0(a,2);
const ap=a.length<4||tb(ev(a[3]));
if(c<1)throw EV;
if(c>b[2])throw ER;
const fc=co(['g',b[1],1,b[3],b[4]]);
const i=lk(v,fc,ap?1:0);
if(i<0)throw EA;
return gv(fc[i]+c-1);
}
function xi(a){
const b=a[0];
if(b[0]!=='r'&&b[0]!=='g')throw EV;
const rv=n0(a,1);
let r=rv,c=1;
if(a.length===3)c=n0(a,2);
else if(b[1]===1&&b[2]>1){c=rv;r=1;}
if(r<1)throw EV;
if(r>b[1])throw ER;
if(c<1)throw EV;
if(c>b[2])throw ER;
return gv((b[3]+r-1)*26+b[4]+c-1);
}
function ma(a){
const v=ev(a[0]);
if(v===null)throw EA;
const b=a[1];
if(b[0]!=='r'&&b[0]!=='g')throw EV;
const ty=a.length<3?1:Math.sign(n0(a,2));
if(b[1]>1&&b[2]>1)throw EA;
const i=lk(v,co(a[1]),ty);
if(i<0)throw EA;
return i+1;
}
function lr(a,f){
const s=tt(ev(a[0]));
const n=a.length<2?1:n0(a,1);
if(n<0)throw EV;
return f==='LEFT'?s.slice(0,n):s.slice(s.length-n);
}
const EP=Date.UTC(1899,11,30);
const OK=s=>{if(!(s>=61&&s<=2958465))throw EU;return s};
function dy(a,f){
if(f==='DATE'){
const y=n0(a,0),m=n0(a,1),d=n0(a,2);
const t=y*12+m-1,y2=Math.floor(t/12),m2=t-y2*12+1;
if(y2<100)throw EU;
return OK((Date.UTC(y2,m2-1,d)-EP)/864e5);
}
const v=tn(ev(a[0]));
const s=OK(Math.floor(v));
const d=new Date(EP+s*864e5);
return f==='YEAR'?d.getUTCFullYear():f==='MONTH'?d.getUTCMonth()+1:d.getUTCDate();
}
const GN={SUM:0,AVERAGE:1,MIN:2,MAX:3,COUNT:4,CONCAT:5};
const AR={VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11,IF:23};
const FN={
IF:a=>tb(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false,
VLOOKUP:vu,INDEX:xi,MATCH:ma,
LEFT:lr,RIGHT:lr,
LEN:a=>tt(ev(a[0])).length,
DATE:dy,YEAR:dy,MONTH:dy,DAY:dy
};
function cf(f,a){
if(f in GN){if(!a.length)throw EV;return gg(GN[f],a);}
const r=AR[f];
if(r&&(a.length<(r/10|0)||a.length>r%10))throw EV;
const g=FN[f];
if(!g)throw EN;
return g(a,f);
}
function gc(n,s){
if(n[0]==='r'||n[0]==='g'){for(const k of co(n))if(fo.has(k))s.add(k);}
else{const c=n[0]==='f'?n[2]:n[0]==='b'?[n[2],n[3]]:n[0]==='-'||n[0]==='%'?[n[1]]:[];for(const a of c)gc(a,s);}
}
function cyf(){
const aj=new Map();
for(const[k,a]of fo){const s=new Set();gc(a,s);aj.set(k,[...s]);}
const out=new Set();
function dfs(v,k,seen){
for(const w of aj.get(v)){
if(w===k)return true;
if(!seen.has(w)){seen.add(w);if(dfs(w,k,seen))return true;}
}
return false;
}
for(const[k]of fo)if(dfs(k,k,new Set()))out.add(k);
return out;
}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of fs.readdirSync(I).sort()){
const txt=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');
vs=new Map();fo=new Map();mm=new Map();
const od=[];
for(const ln of txt.split('\n')){
if(!ln)continue;
const[rr,cn]=ln.split('\t');
const c=rf(rr),k=c[1]*26+c[0];
if(cn[0]==='='){fo.set(k,ps(cn.slice(1)));od.push([rr,k]);}
else vs.set(k,cn[0]==="'"?cn.slice(1):cn==='TRUE'?true:cn==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(cn)?+cn:cn);
}
cy=cyf();
let out='';
for(const[r,k]of od){let v;try{v=gv(k);}catch(e){v=e;}out+=r+'\t'+(v==null?'0':ie(v)?v.e:+v===v?''+v:typeof v==='string'?JSON.stringify(v):v?'TRUE':'FALSE')+'\n';}
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',out);
}
