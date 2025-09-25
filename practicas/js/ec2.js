let nm1= prompt ('Ingrese un numero ejercicio 1')
let nm2= prompt ('Ingrese un numero ejercio 1')
if (nm1>nm2) {
    console.log(nm1);
    
}
else if (nm1===nm2) {
    console.log('son iguales');
    
}
else {
    console.log(nm2);
    
}

let n1= prompt ('ingrese otro numero ejercicio 2')
let n2= prompt ('ingrese otro numero ejercicio 2')
if (n1===n2) {
    console.log('los numeros son iguales', n1);
    
} else {
    console.log('los numeros son diferentes', n1, 'y', n2);
    
}

let e1= prompt('ingrese su edad ejercicio 3')
if (e1>=18) {
    console.log('Puede entrar');
    
} else {
    console.log('no puede entrar');
    
}

let m1= prompt('ingrese un numero ejercicio 4')
if (m1>=1 && m1<=10) {
    
    
} else {
    console.log('invalido');
    
}

let m2= prompt('ingrese otro numero ejercicio 5')
if (m2>=50 && m2<=100) {

} else {
    console.log('invalido');
    
}

let l1= prompt('ingrese un numero ejercicio 6')
if (l1<10) {
    console.log('numero pequeño');
    
} 
else if(l1>=10 && l1<80) {
    console.log('numero mediano');
    
}
else if (l1>=80) {
    console.log('numero grande');
}
else {
    console.log('invalido');
    
}