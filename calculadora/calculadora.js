const pnt=document.getElementById("pr");
const btns=document.getElementsByClassName("btn");
const bop=document.getElementsByClassName("btp")
const cls=document.getElementById("b2");
const ig1=document.getElementById("b6");

let a= "";
let b= "";
let o= "";
let r= 0;
let y=false;
for (let pt = 0; pt < btns.length; pt++) {
    btns[pt].addEventListener("click",function(){
        if (y === false) {
            a = a + this.textContent
            pnt.textContent = a
        } else {
            b = b + this.textContent
            pnt.textContent = b
        }
        console.log(this.textContent);        
    })
}
for (let ps = 0; ps < bop.length; ps++) {
    bop[ps].addEventListener("click", function(){
        if (a!== ""){
            o=this.textContent;
            y=true
        }
        console.log(this.textContent);
        
    })    
}
ig1.addEventListener("click", function(m) {
    if (a!=="" && b!=="" && o!=="") {
        let n1=parseFloat(a)
        let n2=parseFloat(b)

        if (o=== "+") {
            r = n1 + n2;
            pnt.textContent = r;           
        }else if (o=== "-") {
            r = n1- n2
            pnt.textContent = r;
        }else if (o=== "%") {
            let h= b/100
            r= a * h
            pnt.textContent= r
        }
        else if (o=== "*") {
            r= n1 * n2
            pnt.textContent = r;
        }else if (o=== "/") {
            if (n2 !==0){
                r = n1 / n2
                pnt.textContent = r;
            }
            else{
                pnt.textContent = "ERROR"
                
            } 
        }
    }
})
a= "";
b= "";
o= "";
y= false;
cls.addEventListener("click", function(){
    a= "";
    b= "";
    o= "";
    r= 0;
    y= false;
    pnt.textContent= "0"
});
console.log(btns.length);
