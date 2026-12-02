import{readdirSync as a,readFileSync as b,writeFileSync as c,mkdirSync as d}from'node:fs';
const{floor:J,min:U,max:V}=Math,e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const ER=['#VALUE!','#DIV/0!','#NUM!','#N/A','#REF!','#NAME?','#CIRC!'],E=i=>({e:ER[i]}),G=v=>v&&typeof v.e=='string',R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,N=v=>typeof v=='number'?v:v===null?0:G(v)?v:typeof v=='boolean'?v?1:0:(m=>m?+m[1]/(m[2]?100:1):E(0))(R.exec(v)),T=v=>typeof v=='string'?v:v===null?'':G(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v==0?'0':''+ +v.toPrecision(15),B=v=>typeof v=='boolean'?v:G(v)?v:v===null?false:typeof v=='number'?v!=0:{'TRUE':true,'FALSE':false}[v.toUpperCase()]??E(0),K=v=>typeof v=='number'?0:typeof v=='string'?1:2,F=x=>isFinite(x)?x:E(2),W=v=>G(v)?v:Math.trunc(v);
const Q=(x,y)=>{x??=D(y);y??=D(x);const p=K(x),q=K(y);if(p-q)return p<q?-1:1;if(p==1){const l=x.toLowerCase(),m=y.toLowerCase();return(l>m)-(l<m);}const s=+x,t=+y;return(s>t)-(s<t);};
const D=v=>[0,'',false][K(v)];
const Z=z=>new Date(z*864e5).toISOString().slice(0,10).split('-').map(Number),P=-25569,L=s=>[s.charCodeAt()-64,+s.slice(1)],H=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d*\.?\d+$/.test(s)?+s:s,M=v=>G(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':''+v;
const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]+\$?\d+(?::\$?[A-Z]+\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const tok=s=>{const o=[];let a=0;while(a<s.length){X.lastIndex=a;const m=X.exec(s);if(!m)break;a=X.lastIndex;let k=1;while(!m[k])k++;o.push(['nsrwo'[k-1],[v=>+v,v=>v.slice(1,-1).replaceAll('""','"'),v=>v.replaceAll('$',''),v=>v.toUpperCase(),v=>v][k-1](m[k])]);}return o;};
const bi=(op,a,b)=>{if(op=='&'){const s=T(a),t=T(b);return G(s)?s:G(t)?t:s+t;}if(op=='='||op[0]=='<'||op[0]=='>'){if(G(a))return a;if(G(b))return b;const o=Q(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}const x=N(a),y=N(b);if(G(x))return x;if(G(y))return y;if(op=='/')return y==0?E(1):F(x/y);if(op=='^')return x==0?(y==0?E(2):y<0?E(1):0):F(x**y);return F({'+':x+y,'-':x-y,'*':x*y}[op]);};
function run(text){
const cells={},forms=[];
for(const line of text.split('\n')){if(!line)continue;const[rf,ct]=line.split('\t'),[c,r]=L(rf),f=ct[0]=='=';const cell={c,r,n:rf,f,src:f?ct.slice(1):''};if(!f)cell.val=H(ct);cells[r*32+c]=cell;if(f)forms.push(cell);}
function cellVal(c,r){const x=cells[r*32+c];if(!x)return null;if(!x.f)return x.val;if(x.g)return E(6);if(x.val!==undefined)return x.val;x.g=1;const v=x.ast();x.g=0;x.val=v===null?0:v??E(0);return x.val;}
const cellsOf=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cellVal(c,r));return o;};
function lookup(v,list,t){let f=-1;for(let k=0;k<list.length;k++){const x=list[k];if(x==null||v==null||G(x)||G(v)||K(x)!=K(v))continue;const o=Q(x,v);if(!o&&!t)return k;if(t){if(t==1?o<=0:o>=0)f=k;else break;}}return f;}
const nums=a=>{const o=[];for(const p of a){const q=p.q;if(q){for(const v of cellsOf(q)){if(G(v))return v;typeof v=='number'&&o.push(v);}}else{const v=N(p());if(G(v))return v;o.push(v);}}return o;};
function side(a,left){if(a.length<1|a.length>2)return E(0);const t=T(a[0]());if(G(t))return t;const n=a.length==2?Ic(a[1]):1;if(G(n))return n;if(n<0)return E(0);return left?t.slice(0,n):n==0?'':t.slice(-n);}
function part(a,k){if(a.length!=1)return E(0);let n=N(a[0]());if(G(n))return n;return(n=J(n))<61|n>2958465?E(2):Z(n+P)[k];}
const Ag=(a,k)=>{const x=nums(a);if(G(x))return x;if(k==1&&!x.length)return E(1);if(k<2)return F(x.reduce((s,v)=>s+v,0)/(k?x.length:1));return x.length?(k==2?Math.min(...x):Math.max(...x)):0;},Vr=(a,i,lo,hi)=>a.length<lo|a.length>hi?E(0):a[i].q||E(0),Ic=p=>W(N(p()));
const FN={SUM:a=>Ag(a,0),AVERAGE:a=>Ag(a,1),MIN:a=>Ag(a,2),MAX:a=>Ag(a,3),
COUNT:a=>{let n=0;for(const p of a){const q=p.q;if(q){for(const v of cellsOf(q))typeof v=='number'&&n++;continue;}const v=p();if(typeof v!='object'&&!(typeof v=='string'&&G(N(v))))n++;}return n;},
IF:a=>{if(a.length<2|a.length>3)return E(0);const c=B(a[0]());if(G(c))return c;return c?a[1]():a.length==3?a[2]():false;},
VLOOKUP:a=>{const q=Vr(a,1,3,4);if(G(q))return q;const v=a[0]();if(G(v))return v;if(v===null)return E(3);const col=Ic(a[2]);if(G(col))return col;const ap=a.length==4?B(a[3]()):true;if(G(ap))return ap;if(col<1)return E(0);if(col>q[2]-q[0]+1)return E(4);const k=lookup(v,cellsOf([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?E(3):cellVal(q[0]+col-1,q[1]+k);},
INDEX:a=>{const q=Vr(a,0,2,3);if(G(q))return q;let row=Ic(a[1]),col=1;if(G(row))return row;if(a.length==3)col=Ic(a[2]);else if(q[1]==q[3]&&q[2]>q[0])col=row,row=1;if(G(col))return col;if(row<1|col<1)return E(0);if(row>q[3]-q[1]+1|col>q[2]-q[0]+1)return E(4);return cellVal(q[0]+col-1,q[1]+row-1);},
MATCH:a=>{const q=Vr(a,1,2,3);if(G(q))return q;const v=a[0]();if(G(v))return v;if(v===null)return E(3);let t=1;if(a.length==3){t=Ic(a[2]);if(G(t))return t;t=Math.sign(t);}if(q[1]!=q[3]&&q[0]!=q[2])return E(3);const k=lookup(v,cellsOf(q),t);return k<0?E(3):k+1;},
CONCAT:a=>{let s='';for(const p of a){for(const v of p.q?cellsOf(p.q):[p()]){const t=T(v);if(G(t))return t;s+=t;}}return s;},
LEFT:a=>side(a,true),RIGHT:a=>side(a,false),
LEN:a=>{if(a.length!=1)return E(0);const t=T(a[0]());return G(t)?t:t.length;},
DATE:a=>{if(a.length!=3)return E(0);const p=a.map(Ic),e=p.find(G);if(e)return e;const[y,m,d]=p;if(y<1900|y>9999)return E(2);const s=Date.UTC(y,m-1,1)/864e5+(d-1)-P;if(s<61|s>2958465)return E(2);return s;},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function parse(src){
const ts=tok(src);let i=0;
const isOp=v=>ts[i]?.[0]=='o'&&ts[i][1]==v,ex=v=>{if(!isOp(v))throw 0;i++;},bin=(nx,ops)=>()=>{let a=nx();while(ts[i]?.[0]=='o'&&ops.includes(ts[i][1])){const op=ts[i++][1],l=a,r=nx();a=()=>bi(op,l(),r());}return a;};
const pri=()=>{let a;if(isOp('-')|isOp('+')){const op=ts[i++][1],b=pri();a=()=>{const v=b();if(op=='+')return v;const n=N(v);return G(n)?n:-n||0;};}else{const t=ts[i++];if(!t)throw 0;if(t[0]=='n'|t[0]=='s')a=()=>t[1];else if(t[0]=='r'){const ps=t[1].split(':'),u=L(ps[0]),w=ps[1]?L(ps[1]):u,q=[U(u[0],w[0]),U(u[1],w[1]),V(u[0],w[0]),V(u[1],w[1])];a=()=>ps[1]?E(0):cellVal(q[0],q[1]);a.q=q;}else if(t[0]=='w'){if(isOp('(')){i++;const args=[];if(!isOp(')')){do{args.push(cmp());}while(isOp(',')&&i++);}ex(')');a=()=>Object.hasOwn(FN,t[1])?FN[t[1]](args):E(5);}else if(t[1]=='TRUE')a=()=>true;else if(t[1]=='FALSE')a=()=>false;else a=()=>E(5);}else if(t[1]=='('){const e=cmp();ex(')');a=e;}else throw 0;}while(isOp('%')){i++;const b=a;a=()=>{const n=N(b());return G(n)?n:n/100;};}return a;};
const pow=bin(pri,'^'),mul=bin(pow,'*/'),add=bin(mul,'+-'),cat=bin(add,'&'),cmp=bin(cat,'=<><=>=');
const tree=cmp();if(i<ts.length)throw 0;return tree;
}
for(const cell of forms)cell.ast=parse(cell.src);
return forms.reduce((s,c)=>s+c.n+'\t'+M(cellVal(c.c,c.r))+'\n','');
}
for(const id of a(I)){const t=b(I+'/'+id+'/workbook.txt','utf8');d(O+'/'+id,{recursive:true});c(O+'/'+id+'/values.txt',run(t));}
