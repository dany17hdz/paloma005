var llave = document.getElementById("llave");
var llavetrue = "uno"

var button = document.getElementById("button");

button.addEventListener("click", function() {
    
    if (llave.value === llavetrue){
        window.location.href="pagina.html";   
    }else{
        window.location.href = "dos.webp";
    }
}
);
