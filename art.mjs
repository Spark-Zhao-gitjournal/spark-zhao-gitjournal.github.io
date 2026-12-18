// Original line drawings for the homepage. All coordinates are in SVG units.
const line = (coords, extra='') => '<polyline points="'+coords.map(([x,y])=>x.toFixed(2)+','+y.toFixed(2)).join(' ')+'" '+extra+'/>';
const pts = (n, fn) => Array.from({length:n},(_,i)=>fn(i/(n-1),i));
const circle = (x,y,r=2,fill='var(--paper)')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
const pi = Math.PI;
const wrap = body=>'<svg aria-hidden="true" class="drawing" viewBox="0 0 108 78" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round" stroke-linecap="round">'+body+'</svg>';
const group = (body,attrs)=>'<g '+attrs+'>'+body+'</g>';
const dot = (x,y,r)=>circle(x,y,r,'currentColor');

export const logo = (color='currentColor') => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 46" fill="none" aria-hidden="true" stroke="'+color+'" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+
 pts(8,t=>'<path d="M '+(2+6*t)+' '+(26+13*t)+' C '+(15+7*t)+' '+(25+9*t)+' '+(10+17*t)+' '+(4+10*t)+' '+(24+15*t)+' '+(5+13*t)+' S '+(33+8*t)+' '+(26+20*t)+' '+(50-6*t)+' '+(26+14*t)+'"/>').join('')+'</svg>';

function inverse(){
  let curves='';
  for(let j=0;j<6;j++){
    const r=(j+1)/6;
    curves+=line(pts(121,a=>{
      const u=2*pi*a, x=(29+4*Math.cos(3*u+0.4))*r*Math.cos(u), y=(22+6*Math.cos(3*u+0.4))*r*Math.sin(u);
      return [47+x*1.12+0.58*y+8*r,38+y-x*0.42];
    }));
  }
  return wrap(curves+group(line([[7,58],[47,38],[94,12]])+line([[47,38],[90,62]]),'stroke-dasharray="2.5 3.5"')+dot(47,38,2.5)+dot(7,58,2)+dot(94,12,2)+dot(90,62,2));
}
function pde(){
  let s='';
  const f=(x,y)=>{
    const h=30*Math.exp(-((x-0.05)**2*3.6+(y+0.08)**2*2.6))-8*Math.exp(-((x+0.6)**2+(y-0.5)**2)*5);
    return [52+32*x-18*y,46+9*x+13*y-h];
  };
  for(let j=0;j<=13;j++){
    let t=-1+j*2/13;
    s+=line(pts(55,v=>f(t,-1+2*v)))+line(pts(55,v=>f(-1+2*v,t)));
  }
  return wrap(group(s,'stroke-width="0.96"'));
}
function network(){
  const layers=[[8,3],[36,5],[65,5],[93,3]].map(([x,n])=>pts(n,a=>[x,39+(a-.5)*(n===3?32:56)]));
  let edges='',nodes='';
  for(let [i,layer] of layers.entries())for(let p of layer){
    if(i)for(let q of layers[i-1])edges+=line([p,q]);
    nodes+=circle(...p,3,i===0||i===3?'currentColor':'var(--paper)');
  }
  return wrap(group(edges,'opacity=".57" stroke-width=".95"')+nodes);
}
function imaging(){
  let body='';
  for(let j=0;j<4;j++){
    let x=9+j*15,y=27-j*4, a='matrix(1 -.32 0 1 '+x+' '+y+')';
    let inner='<rect width="40" height="46" fill="var(--paper)"/>';
    if(j<3) {
      for(let k=1;k<=5;k++)inner+=line([[k*40/6,0],[k*40/6,46]])+line([[0,k*46/6],[40,k*46/6]]);
    }else{
      inner+='<ellipse cx="20" cy="23" rx="15" ry="19"/><ellipse transform="rotate(20 13 24)" cx="13" cy="24" rx="4" ry="8" fill="currentColor" opacity=".5"/><ellipse transform="rotate(-15 27 23)" cx="27" cy="23" rx="4" ry="10" fill="currentColor" opacity=".8"/>'+circle(19,12,3.1)+dot(20,35,1.8);
    }
    body+=group(inner,'transform="'+a+'" stroke-width="'+(j===3?1.3:.9)+'"');
  }
  return wrap(body);
}
export const drawings={ inverse:inverse(), pde:pde(), learning:network(), imaging:imaging() };
