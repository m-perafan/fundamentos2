const bod1=document.getElementById("bo1")
const mn1=document.getElementById("m1")
const btn1=document.getElementById("b1")
const btn2=document.getElementById("b2")
const btn3=document.getElementById("b3")
const btn4=document.getElementById("b4")
const in1=document.getElementById("i1")
const in2=document.getElementById("i2")
const pr1=document.getElementById("p1")
const pr2=document.getElementById("p2")
const pr3=document.getElementById("p3")
const ul1=document.getElementById("u1")
const gr1=document.getElementById("g1")
btn1.addEventListener("click",() => {
    bod1.style.background="lightcoral"
})
in1.addEventListener("keyup",(te)=>{
    if (te.key =="Enter") {
        pr1.textContent=in1.value;
    }
})
let c1=0;
btn2.addEventListener("click",() => {
    c1++;
    pr2.textContent=c1;
})
btn3.addEventListener("click",() => {
    const l1 = document.createElement('li');
    l1.textContent=in2.value;
    ul1.appendChild(l1);
})
gr1.style.fontSize="32px"
btn4.addEventListener("click",() => {
    gr1.style.fontSizeAdjust++;
})
