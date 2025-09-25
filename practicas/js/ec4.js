function a1() {
    alert(Date.call(a1));
    console.log(Date.call(a1));
    
    
}
a1()

function b1(a) {
    let b2= Number(prompt('ingrese su nota'))
    if (b2<0) {
        console.log('ingrese una nota valida');
        
    } 
    else if (b2>=3.5) {
        console.log('aprobado');
        
    }
    else if (3.5>b2){
        console.log('reprobado');
        
    }
    else {
        console.log('no es valido el valor ingresado');
        
    }
}
b1(2)

const c1=(a)=>{
    let c2=prompt('ingrese un texto')
    let c3=c2.toUpperCase()
    console.log(c3);

}
c1(1)

const d1=(a)=>{
    let d2=Number(prompt('ingrese un numero'))
    if (d2%2===0) {
        console.log('el numero es par');
    } 
    else if(d2%2!==0) {
        console.log('el numero es impar');
    }
    else{
        console.log('ingrese un numero valido');
    }
}
d1(1)