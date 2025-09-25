

for (let b=1; b<=50; b++) {
    if (b%2!==0) {
      console.log(b);  
    } 
        
}

let c= Number (prompt('ingrese un numero'))
let c2=1
for (let c1=1; c1<=c; c1++) {
  c2= c1 * c2  
}
console.log(c2);


let d=0
for (let d1=0; d1<=100; d1+=2) {
    d=d1+d
}
console.log(d);


let e = Number (prompt('ingrese un numero para ver sus divisores'))
let e2=0;
while (e2 <= e) {
  if (e%e2===0) {
    console.log(e2);
  }
  e2++
}