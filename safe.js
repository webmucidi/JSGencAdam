const siteSec = document.querySelector("#siteSec");
const baslik = document.querySelector("#baslik");
const rozet = document.querySelector("#rozet");
const doluluk = document.querySelector("#doluluk");
const puan = document.querySelector("#puan");
const uyarilar = document.querySelector("#uyarilar");

/* Eğitim amaçlı örnek puanlama */
const veriler = {
  banka: {
    ad: "Banka Sitesi (örnek)",
    skor: 90,
    durum: "Düşük Risk",
    renk: "green",
    maddeler: [
      "Resmî uygulama/yer imi kullan.",
      "SMS ile gelen linklere tıklama, adresi kendin yaz.",
      "2FA aktif olsun."
    ]
  },
  e_ticaret: {
    ad: "E-Ticaret (örnek)",
    skor: 78,
    durum: "Orta Risk",
    renk: "orange",
    maddeler: [
      "Yorumları ve iade politikasını kontrol et.",
      "Aşırı ucuz fiyatlara şüpheyle yaklaş.",
      "Ödeme sayfasında alan adını tekrar kontrol et."
    ]
  },
  sosyal: {
    ad: "Sosyal Medya",
    skor: 70,
    durum: "Orta Risk",
    renk: "orange",
    maddeler: [
      "Gizlilik ayarlarını gözden geçir.",
      "Tanımadığın hesaplardan gelen linklere tıklama.",
      "Şifreyi güçlü yap + 2FA aç."
    ]
  },
  oyun: {
    ad: "Oyun / Hediye Vaadi",
    skor: 35,
    durum: "Yüksek Risk",
    renk: "red",
    maddeler: [
      "“Bedava hediye/skin/çekiliş” linkleri sık dolandırıcılık olur.",
      "Kişisel bilgi ve şifre isteyen sayfalardan uzak dur.",
      "İndirilen dosyalara dikkat et."
    ]
  },
  haber: {
    ad: "Haber Sitesi",
    skor: 60,
    durum: "Orta Risk",
    renk: "orange",
    maddeler: [
      "Reklam/popup tuzaklarına dikkat.",
      "Kaynağı doğrula (aynı haberi farklı güvenilir kaynaklardan kontrol).",
      "Şüpheli eklentileri/indirmeleri engelle."
    ]
  },
  bilinmeyen: {
    ad: "Bilinmeyen Link",
    skor: 20,
    durum: "Çok Yüksek Risk",
    renk: "red",
    maddeler: [
      "Tıklama! Önce alan adını kontrol et.",
      "Kısaltılmış linklerde (bit.ly vb.) daha temkinli ol.",
      "Virustotal benzeri araçlarla kontrol etmeyi öğren."
    ]
  }
};

siteSec.addEventListener("change", function(){
  const secim = this.value;
  const bilgi = veriler[secim];

  baslik.textContent = bilgi.ad;
  puan.textContent = bilgi.skor;

  // rozet ve bar rengi
  rozet.textContent = bilgi.durum;

  if (bilgi.renk === "green") {
    rozet.style.background = "#dcfce7";
    rozet.style.color = "#166534";
    doluluk.style.background = "#22c55e";
  }
  if (bilgi.renk === "orange") {
    rozet.style.background = "#ffedd5";
    rozet.style.color = "#9a3412";
    doluluk.style.background = "#f97316";
  }
  if (bilgi.renk === "red") {
    rozet.style.background = "#fee2e2";
    rozet.style.color = "#991b1b";
    doluluk.style.background = "#ef4444";
  }

  // progress bar doluluk
  doluluk.style.width = bilgi.skor + "%";

  // uyarılar listesi
  uyarilar.innerHTML = "";
  bilgi.maddeler.forEach(function(madde){
    const li = document.createElement("li");
    li.textContent = madde;
    uyarilar.appendChild(li);
  });
});

// Sayfa açılınca ilk seçenek otomatik çalışsın
siteSec.dispatchEvent(new Event("change"));
