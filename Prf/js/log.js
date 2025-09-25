const form2=document.getElementById('m1')
const key="contacto"

const dato=JSON.parse(localStorage.getItem(key)) || [];

form2.addEventListener('submit',(e)=>{
    e.preventDefault();
    const nombre=document.getElementById('ip1').value.trim();
    const password=document.getElementById('ip2').value.trim();
    dato.some(v =>{
        if (v.nombre === nombre && v.password === password) {
            alert('inicio de sesion realizado con exito')
        }
        else {
            alert('usuario o contraseña incorrectos')
        }
    })
})
