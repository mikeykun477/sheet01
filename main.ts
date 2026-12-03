import*as F from'node:fs'
var th=e=>{throw{e}},IE=v=>!!v?.e,mn=Math.min,mx=Math.max,IA=Array.isArray,isN=v=>typeof(v)==='number',isS=v=>typeof(v)==='string',isB=v=>typeof(v)==='boolean',VL='#VALUE!',NU='#NUM!',DV='#DIV/0!',
tn=v=>{if(isN(v))return v;if(isB(v))return v?1:0;if(v===null)return 0
var t=v.trim();if(!/^[+-]?\d+$/.test(t))th(VL);return parseFloat(t)},
tt=v=>isS(v)?v:v===null?'':isB(v)?v?'TRUE':'FALSE':+v.toPrecision(15)+'',
tb=v=>isB(v)?v:isN(v)?v!==0:v===null?false:v==='TRUE'?true:v==='FALSE'?false:th(VL),
rk=v=>isN(v)?0:isS(v)?1:2,
cmp=(a,b)=>{if(a===null&&b===null)return 0
if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)]
if(rk(a)!==rk(b))return rk(a)<rk(b)?-1:1
if(isS(a)){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)},
PR=op=>op==='^'?5:'*/'.includes(op)?4:'+-'.includes(op)?3:op==='&'?2:'=<>'.includes(op?.[0])?1:0,
TOK=/(\d*\.?\d+)|"((?:[^"]|"")*)"|(\$?[A-Za-z])\$?(\d+)|\$?[A-Za-z]+\$?\d*/y,
ps=(s,p=0)=>{var skip=()=>{while(s[p]<=' ')p++},
match=()=>{TOK.lastIndex=p;var m=TOK.exec(s);if(m)p=TOK.lastIndex;return m},
C=m=>m[3].slice(-1).toUpperCase().charCodeAt(0)-65,
pExpr=(minP=1)=>{var l=pUn(),op,pr
for(;;){skip();var two=s.slice(p,p+2);op=['<>','<=','>='].includes(two)?two:s[p];pr=PR(op)
if(!pr||pr<minP)break;p+=op.length;l=['B',op,l,pExpr(pr+1)]}return l},
pUn=()=>{skip();if(s[p]==='-'||s[p]==='+')return[s[p++],pUn()]
var x=pPrim();while(skip(),s[p]==='%'){p++;x=['%',x]}return x},
pPrim=()=>{var m
if(s[p]==='('){p++;var e=pExpr();p++;return e}if(m=match()){if(m[1]!==undefined)return['n',+m[0]]
if(m[2]!==undefined)return['s',m[2].replace(/""/g,'"')]
if(m[3]!==undefined){if(+m[4]<1)return['?']
var c=C(m),r=+m[4]
if(skip(),s[p]===':'){p++;skip();var m2=match(),c2=C(m2),r2=+m2[4],c1=mn(c,c2),r1=mn(r,r2)
return['g',c1,r1,mx(c,c2)-c1+1,mx(r,r2)-r1+1]}return['g',c,r]}var u=m[0].toUpperCase();skip()
if(s[p]==='('){p++;var ag=[]
while(skip(),s[p]!==')'){ag.push(pExpr());skip();if(s[p]===',')p++}p++;return['c',u,ag]}return u==='TRUE'?['b',true]:u==='FALSE'?['b',false]:['?']}
return['?']}
return pExpr()},
cs,mm,cy,
cv=(c,r)=>{var ky=c+','+r,cl=cs[ky],v
if(ky in mm)return mm[ky]
if(cl===undefined)return null
if(!IA(cl))return cl
try{v=cy[ky]?{e:'#CIRC!'}:ev(cl)}catch(e){v=IE(e)?e:{e:VL}}mm[ky]=v;return v},
cvT=(c,r)=>{var v=cv(c,r);if(IE(v))throw v;return v},
mc=()=>{cy={};var eg={},co=(n,out)=>{if(n[0]==='g'){for(var r=n[2];r<n[2]+(n[4]||1);r++)for(var c=n[1];c<n[1]+(n[3]||1);c++){var ky=c+','+r;if(IA(cs[ky]))out.push(ky)}return out}for(var v of n)if(IA(v))isS(v[0])?co(v,out):v.forEach(x=>co(x,out))
return out}
for(var ky in cs)if(IA(cs[ky]))eg[ky]=co(cs[ky],[])
for(var s in eg){var sn={},st=[...eg[s]]
while(st.length){var n=st.pop();if(n===s){cy[s]=1;break}
if(!sn[n]){sn[n]=1;st.push(...(eg[n]||[]))}}}},
rc=n=>{var out=[]
for(var r=n[2];r<n[2]+(n[4]||1);r++)for(var c=n[1];c<n[1]+(n[3]||1);c++)out.push(cv(c,r))
return out},
ev=n=>{switch(n[0]){case'n':case's':case'b':return n[1]
case'?':th('#NAME?')
case'g':return n.length===3?cvT(n[1],n[2]):th(VL)
case'+':return ev(n[1]);case'-':return-tn(ev(n[1]));case'%':return tn(ev(n[1]))/100
case'B':{var l=ev(n[2]),r=ev(n[3]),op=n[1],c,a,b
if(op==='&')return tt(l)+tt(r)
if('=<>'.includes(op[0])){c=cmp(l,r)
return op==='='?!c:op==='<>'?!!c:op==='<'?c<0:op==='>'?c>0:op==='<='?c<=0:c>=0}a=tn(l);b=tn(r)
if(op==='/'&&b===0)th(DV)
if(op==='^'&&a===0&&b<=0)th(b===0?NU:DV)
return{'+':a+b,'-':a-b,'*':a*b,'/':a/b,'^':a**b}[op]}case'c':{var nm=n[1],ag=n[2],L=ag.length,a0=ag[0],a1=ag[1],TI=i=>tn(ev(ag[i]))|0,EV=i=>ev(ag[i])
switch(nm){case'SUM':case'AVERAGE':case'MIN':case'MAX':case'COUNT':case'CONCAT':{if(!L)th(VL)
var md=nm==='COUNT'?1:nm==='CONCAT'?2:0,ns=[],ct=0,ou='',nl,s,
pc=md===0?(v,rf)=>{if(rf&&IE(v))throw v;rf?isN(v)&&ns.push(v):ns.push(tn(v))}:md===1?(v,rf)=>{if(isN(v)||!rf&&isB(v))ct++;else if(!rf&&isS(v))try{tn(v);ct++}catch{}}:(v,rf)=>{if(IE(v))throw v;ou+=tt(v)}
for(var a of ag)if(a[0]==='g')for(var v of rc(a))pc(v,1)
else{var v;if(md===1){try{v=ev(a)}catch{v=null}}else v=ev(a);pc(v,0)}if(md)return md===1?ct:ou
nl=ns.length
if(nm==='MIN'||nm==='MAX')return nl?(nm==='MIN'?mn:mx)(...ns):0
s=ns.reduce((a,b)=>a+b,0)
if(nm==='SUM')return s;if(!nl)th(DV);return s/nl}case'IF':if(L<2||L>3)th(VL);return tb(EV(0))?EV(1):L>2?EV(2):false
case'VLOOKUP':case'MATCH':{if(nm==='MATCH'?L<2||L>3:L<3||L>4)th(VL)
var v=EV(0),c1=a1[1],r1=a1[2],w=a1[3]||1,h=a1[4]||1,ls,tp,col,ap,cd=-1,fd=-1,idx
if(v===null)th('#N/A');if(a1[0]!=='g')th(VL)
if(nm==='MATCH'){tp=L>2?Math.sign(TI(2)):1;if(w>1&&h>1)th('#N/A');ls=rc(a1)}else{col=TI(2);ap=L>3?tb(EV(3)):true;if(col<1)th(VL);if(col>w)th('#REF!');ls=rc(['g',c1,r1,1,h]);tp=ap?1:0}
for(var[i,cl]of ls.entries()){if(cl===null||IE(cl)||rk(cl)!==rk(v))continue;var c=cmp(cl,v)
if(tp===0){if(c===0){fd=i;break}}else if(tp===1?c>0:c<0)break;else cd=i}idx=tp===0?fd:cd;if(idx<0)th('#N/A')
return nm==='MATCH'?idx+1:cvT(c1+col-1,r1+idx)}case'INDEX':{if(L<2||L>3)th(VL);if(a0[0]!=='g')th(VL)
var c1=a0[1],r1=a0[2],w=a0[3]||1,h=a0[4]||1,a=TI(1),row=a,col=1
if(L>2)col=TI(2);else if(h===1&&w>1){row=1;col=a}
if(row<1||col<1)th(VL);if(row>h||col>w)th('#REF!');return cvT(c1+col-1,r1+row-1)}case'LEFT':case'RIGHT':case'LEN':{if(nm==='LEN'?L!==1:L>2)th(VL)
var s=tt(EV(0)),cnt
if(nm==='LEN')return s.length
cnt=L>1?TI(1):1;if(cnt<0)th(VL)
return nm==='LEFT'?s.slice(0,cnt):cnt>=s.length?s:s.slice(s.length-cnt)}case'DATE':case'YEAR':case'MONTH':case'DAY':{var y,m,d,sr,s,dt
if(nm==='DATE'){[y,m,d]=[TI(0),TI(1),TI(2)]
if(y<1900||y>9999)th(NU)
sr=Date.UTC(y,m-1,d)/86400000+25569
if(sr>=61&&sr<=2958465)return sr;th(NU)}s=tn(EV(0))|0
if(s<61||s>2958465)th(NU)
dt=new Date((s-25569)*86400000)
return nm==='YEAR'?dt.getUTCFullYear():nm==='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}default:th('#NAME?')}}}}
var I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output'
for(var id of F.readdirSync(I)){cs={};mm={};var out=''
for(var ln of F.readFileSync(`${I}/${id}/workbook.txt`,'utf8').split('\n')){if(!ln)continue
var[rs,q]=ln.split('\t'),c=rs.charCodeAt(0)-65,r=+rs.slice(1),ky=c+','+r
if(q[0]==='='){var ast;try{ast=ps(q.slice(1))}catch{ast=['?']}cs[ky]=ast}else cs[ky]=q[0]==="'"?q.slice(1):q==='TRUE'||q==='FALSE'?q==='TRUE':/^-?\d+(\.\d+)?$/.test(q)?+q:q}
mc();F.mkdirSync(`${O}/${id}`,{recursive:true})
for(var ky in cs)if(IA(cs[ky])){var[c,r]=ky.split(',').map(Number),v=cv(c,r)
out+=String.fromCharCode(65+c)+r+'\t'+(IE(v)?v.e:v===null?'0':isN(v)?v+'':isB(v)?v?'TRUE':'FALSE':JSON.stringify(v))+'\n'}F.writeFileSync(`${O}/${id}/values.txt`,out)}
