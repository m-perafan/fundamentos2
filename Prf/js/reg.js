const form=document.getElementById('m1')
const key="contacto"

form.addEventListener("submit", (e)=>{
    e.preventDefault();
    console.log('funciona');
    
    const contratos={
        nombre:document.getElementById('i1').value.trim(),
        password:document.getElementById('i2').value.trim(),
        correo:document.getElementById('i3').value.trim(),
        cpassword:document.getElementById('i4').value.trim(),
    }
    if (contratos.password !== contratos.cpassword) {
        alert("las contraseñas no coinciden");
        return;
    }
    const listas=JSON.parse(localStorage.getItem(key)) || [];
    listas.push(contratos)
    localStorage.setItem(key,JSON.stringify(listas));
    form.reset();
    alert("tu registro se ha completado correctamente")
})