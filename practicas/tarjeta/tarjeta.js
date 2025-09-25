let n1=document.getElementById("nombre")
let d1=document.getElementById("descrip")
let t1=document.getElementById("tarjeta")
let t2=document.getElementsByClassName("tarjeta")

n1.textContent="cambio de nombre"
d1.textContent="cambio en la descripcion desde js"
t1.classList.remove("tarjeta")
t1.classList.add("clasenueva")
t1.style.width="500px"
t1.style.height="300px"
t1.style.color="white"
t1.style.backgroundColor="#3e2790"
t1.style.borderRadius="2rem"
t1.style.border="6px red solid"