let a,b,x,mode="equation";
function gen(){
 if(Math.random()<0.5){mode="int";a=Math.floor(Math.random()*20)-10;b=Math.floor(Math.random()*20)-10;return {q:`${a}+(${b})`,ans:a+b}}
 mode="equation";x=Math.floor(Math.random()*10)-5;a=Math.floor(Math.random()*5)+1;b=Math.floor(Math.random()*10)-5;
return {q:`${a}x+${b}=${a*x+b}`,ans:x}}

let t=gen();
function render(){document.getElementById("task").innerText=t.q;}

function newTask(){t=gen();render();clear();}
function clear(){document.getElementById("answer").value="";document.getElementById("solution").value="";document.getElementById("result").innerText="";}

function check(){
let sol=document.getElementById("solution").value;
if(sol.length<5){document.getElementById("result").innerText="✏️ Parašyk eigą";return;}
let v=Number(document.getElementById("answer").value);
if(Math.abs(v-t.ans)<0.01){document.getElementById("result").innerText="✅ Gerai!"}
else{document.getElementById("result").innerText="❌ Bandyk dar"}
}
function toggle(){
let el=document.getElementById("steps");
if(el.style.display=="none"){el.style.display="block";el.innerText=(mode=="equation"?`x=${t.ans}`:`${t.q}=${t.ans}`)}
else{el.style.display="none"}
}
render();
