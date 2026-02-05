let secimListesi = document.querySelector("#yasSec");
let adamResmi = document.querySelector("#adam");

secimListesi.addEventListener("change",degistir);

function degistir(){
    let secilen = this.value;
    adamResmi.src = "images/" + secilen + ".png";
}