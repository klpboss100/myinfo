// 이룸 IROOM의 이룸 리스트 부분만 뽑아 list/index.html을 만듭니다. 실행: node dev/build-list.js
const fs=require("fs"),P=require("path"),R=P.join(__dirname,"..");
const S=fs.readFileSync(R+"/index.html","utf8");
const one=(s,a)=>{const n=s.split(a).length-1;if(n!==1)throw new Error(n+"곳에서 찾음: "+a.slice(0,70));return s.indexOf(a)};
const cut=(a,b)=>{const i=one(S,a),j=S.indexOf(b,i+a.length);if(j<0)throw new Error("끝을 찾지 못함: "+b);return S.slice(i,j)};
const line=a=>{const i=one(S,"\n"+a)+1;return S.slice(i,S.indexOf("\n",i))};
const swap=(s,a,b,n=1)=>{if(s.split(a).length-1!==n)throw new Error("바꿀 글이 "+n+"개가 아님: "+a);return s.split(a).join(b)};
const css=cut(":root{color-scheme","</style>");
let sec=cut('  <section id="iroom"',"</section>")+"</section>";
sec=sec.replace(/ data-tip="[^"]*"| aria-description="[^"]*"/g,"");
sec=swap(sec,'aria-labelledby="irTitle" hidden','aria-labelledby="irTitle"');
sec=swap(sec,"친구들도 이 표를 볼 수 있습니다. 고치는 것은 나만 할 수 있습니다.","🔒 적은 내용은 이 기기에만 저장됩니다. 함께 쓰는 기기라면 비밀번호를 거세요.");
sec=swap(sec,"월/주간 계획은 나만 볼 수 있습니다.","적은 내용은 이 기기에만 저장됩니다. 함께 쓰는 기기라면 비밀번호를 거세요.");
const boxes=[line('<div id="paper"'),line('<div id="itmenu"'),line('<div id="carry"'),cut('<dialog id="prbox"',"</dialog>")+"</dialog>"].join("\n");
const help=[line("const $="),cut("function h(tag","const db="),line("function toast("),line("function twice(")].join("\n");
let core=cut("// 저장된 칸을 할 일 목록으로","let bking=false");core=core.slice(0,core.lastIndexOf("})();")+5);
core=swap(core,"인터넷 연결을 확인한 뒤 한 글자 더 적어주세요.","기기의 저장 공간을 확인한 뒤 한 글자 더 적어주세요.",2);
core=swap(core,"flush();e.preventDefault()","flush()",2); // 기기에는 바로 저장되므로 창을 닫을 때 묻지 않습니다.
core=swap(core,"timer=setTimeout(flush,700)","timer=setTimeout(flush,250)",2);
core=swap(core,'"🌟 "+(f?f.name+" 님의":"나의")+" 이룸 리스트"','"🌟 연도 리스트"'); // 앱 이름과 겹치지 않게 합니다.
core=swap(core,'(f?f.name+" 님의":"나의")+" 이룸 리스트"','"나의 이룸리스트"');
sec=swap(sec,"🌟 나의 이룸 리스트</h2>","🌟 연도 리스트</h2>");
core=swap(core,'h("textarea",{rows:1,','h("textarea",{rows:1,autocomplete:"off",');
let out=fs.readFileSync(__dirname+"/list.html","utf8");
for(const[k,v]of Object.entries({CSS:css,SECTION:sec,BOXES:boxes,HELPERS:help,CORE:core}))out=out.split("/*"+k+"*/").length===2?out.replace("/*"+k+"*/",()=>v):(()=>{throw new Error(k)})();
fs.mkdirSync(R+"/list",{recursive:true});fs.writeFileSync(R+"/list/index.html",out);
fs.writeFileSync(R+"/list/app.webmanifest",JSON.stringify({name:"나의 이룸리스트",short_name:"나의 이룸리스트",lang:"ko",start_url:"./",scope:"./",display:"standalone",background_color:"#edf0f5",theme_color:"#edf0f5",icons:[{src:"logo-192.png",sizes:"192x192",type:"image/png"},{src:"logo-512.png",sizes:"512x512",type:"image/png"}]},null,1));
