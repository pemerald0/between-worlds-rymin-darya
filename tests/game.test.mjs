import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const script=html.match(/<script>([\s\S]+)<\/script>/)[1];
// Compiles the entire browser script without starting the DOM-dependent game.
new vm.Script(script);
const start=script.lastIndexOf('function makeModel(){');
assert.ok(start>=0);
const M=vm.runInNewContext('('+script.slice(start,script.lastIndexOf(');'))+')()');
const s=M.fresh();
const act=id=>{[s.x,s.y]=M.position(s,id);return M.interact(s,id)};
assert.equal(M.shift(s),'locked');
assert.equal(act('tree'),'tree');
assert.equal(M.shift(s),'shift');
s.x=328;s.y=170;
assert.equal(M.shift(s),'blocked');
assert.equal(s.world,'B');
assert.equal(act('note'),'note');
assert.equal(act('exit'),'next');
assert.equal(act('lamp'),'needSpark');
assert.equal(act('spark'),'spark');
assert.equal(act('lamp'),'lamp');
assert.equal(M.shift(s),'shift');
assert.equal(s.lit,true);
assert.equal(act('reflection'),'reflection');
assert.equal(act('exit'),'next');
assert.equal(act('symbol'),'needPattern');
assert.equal(act('bell'),'bell');
assert.equal(M.shift(s),'shift');
assert.equal(act('flower'),'flower');
assert.equal(act('symbol'),'finish');
assert.equal(M.restore(JSON.parse(JSON.stringify(s))).finished,true);
assert.equal(M.restore({stage:99,world:'B'}).stage,0);
function reachable(stage,world,a,b){
 const q=[a],seen=new Set([a.join(',')]);
 for(let i=0;i<q.length;i++){
  const [x,y]=q[i];
  if(Math.hypot(x-b[0],y-b[1])<16)return true;
  for(const [dx,dy] of [[4,0],[-4,0],[0,4],[0,-4]]){
   const p=[x+dx,y+dy],k=p.join(',');
   if(!seen.has(k)&&M.walkable(stage,world,...p)){seen.add(k);q.push(p);}
  }
 }
 return false;
}
assert.equal(reachable(0,'A',M.maps[0].spawn,[389,103]),false);
assert.equal(reachable(0,'B',M.maps[0].spawn,[389,103]),true);
for(let stage=1;stage<3;stage++)for(const o of M.maps[stage].objects)assert.ok(reachable(stage,o[3]==='B'?'B':'A',M.maps[stage].spawn,o.slice(1,3)),o[0]);
console.log('Game script syntax, progression, collision, persistence and map reachability checks passed.');

assert.ok(html.includes("Rymin & Darya"));
assert.ok(!html.includes("Zeinab"));

for(const character of ['rymin','darya']){
 const data=script.match(new RegExp(character+':loadSprite\\("(data:image/png;base64,[A-Za-z0-9+/=]+)"\\)'))?.[1];
 assert.ok(data,character+' embedded sprite');
 const png=Buffer.from(data.split(',')[1],'base64');
 assert.equal(png.toString('hex',0,8),'89504e470d0a1a0a');
 assert.equal(png.readUInt32BE(20),46);
 assert.equal(png[25],6,'sprite RGBA transparency');
}
