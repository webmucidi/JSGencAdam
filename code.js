let secimListesi = document.querySelector("#yasSec");
let adamResmi = document.querySelector("#adam");

secimListesi.addEventListener("change",degistir);

function degistir(){
    let secilen = this.value;
    adamResmi.src = "images/" + secilen + ".png";

    if(secilen === "cocuk"){
        document.getElementById("aciklama").innerText = "Kontrolsüz güç"; 
        document.getElementById("enerji").style.width = "100%";
        document.getElementById("enerji").style.backgroundColor = "green";  
    } 
    else if(secilen === "genc"){ 
        document.getElementById("aciklama").innerText = "Enerji var para yok"; 
        document.getElementById("enerji").style.width = "75%";
        document.getElementById("enerji").style.backgroundColor = "orange";  
    } 
    else if(secilen === "yasli"){ 
        document.getElementById("aciklama").innerText = "Tecrübe var enerji yok"; 
        document.getElementById("enerji").style.width = "50%";
        document.getElementById("enerji").style.backgroundColor = "red";  
    }
}