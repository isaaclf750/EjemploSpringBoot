const botonEnviar = document.querySelector("botonEnviar");

botonEnviar.addEventListener("submit",(e)=>{
    e.preventDefault();
    const elementos = document.querySelectorAll(".campoObligatorio");
    elementos.map(elemento =>{
       if (elemento.value == ""){
           e.preventDefault();
           mostrarerror.innerHTML= "<p>Falta llenar campos</p>"
       }
    });
});