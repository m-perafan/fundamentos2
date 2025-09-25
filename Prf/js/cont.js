const form=document.getElementById('fm')
const key="contacto"

form.addEventListener("submit", (e)=>{
    e.preventDefault();
    console.log('funciona');
    
    const contato={
        nombre:document.getElementById('in1').value.trim(),
        apellido:document.getElementById('in2').value.trim(),
        mensaje:document.getElementById('in3').value.trim(),
    }
    const lista=JSON.parse(localStorage.getItem(key)) || [];
    lista.push(contato)
    localStorage.setItem(key,JSON.stringify(lista));
    form.reset();
    alert("tu mensaje se ha guardado con exito")
})