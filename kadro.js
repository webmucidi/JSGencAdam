/* Bu kısımda veri havuzunu tanımladık*/
let kadro = [
  { ad: "Kante", foti: "foto/kante.jfif", enerjiRenk: "green", guc: 88 },
  { ad: "Talisca", foti: "foto/talisca.jfif", enerjiRenk: "green", guc: 91 },
  { ad: "Asensio",  foti: "foto/asensio.jfif", enerjiRenk: "green", guc: 94 },
  { ad: "Çağlar", foti: "foto/caglar.jfif", enerjiRenk: "red", guc: 45 },
  { ad: "Kerem", foti: "foto/kerem.jfif", enerjiRenk: "orange", guc: 73 },
  { ad: "Guendouzi", foti: "foto/guendouzi.jfif", enerjiRenk: "orange", guc: 79 },
  { ad: "Skrinar", foti: "foto/skrinar.jfif", enerjiRenk: "green", guc: 95 },
  { ad: "Semedo", foti: "foto/semedo.jfif", enerjiRenk: "orange", guc: 79 },
  { ad: "Mert Müldür", foti: "foto/mertmuldur.jfif", enerjiRenk: "orange", guc: 79 },
  { ad: "Ederson", foti: "foto/ederson.jfif", enerjiRenk: "green", guc: 85 },
];

/* Sayfadaki html nesnelerini seçtik*/
let futbolcuListesi = document.querySelector("#futbolcuSec");
let futbolcuResmi = document.querySelector("#futbolcu");
let enerjiBar = document.querySelector("#enerji");
let aciklama = document.querySelector("#aciklama");

/* Veri havuzundaki futbolcuları dropdown menüsüne ekledik*/
kadro.forEach(function(futbolcu, index){
    let secenek = document.createElement("option");
    secenek.value = index;
    secenek.text = futbolcu.ad;
    futbolcuListesi.appendChild(secenek);
});

/* Olay yakalayıcıyı tanımladık*/
futbolcuListesi.addEventListener("change",futbolcuGoster);

function futbolcuGoster(){
    let secilen = this.value; //Hangi futbolcunun seçildiğini aldık
    let futbolcu = kadro[secilen]; //Seçilen futbolcunun bilgilerini veri havuzundan aldık
    futbolcuResmi.src = futbolcu.foti; //Futbolcunun resmini değiştirdik
    enerjiBar.style.width = futbolcu.guc + "%"; //Enerji barının genişliğini futbolcunun gücüne göre ayarladık
    enerjiBar.style.backgroundColor = futbolcu.enerjiRenk;  //Enerji barının rengini futbolcunun enerji durumuna göre ayarladık
    aciklama.innerText = futbolcu.ad + " gücü: " + futbolcu.guc; //Açıklama kısmına futbolcunun adını ve gücünü yazdırdık

}