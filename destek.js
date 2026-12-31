let toplam = 0;

function paketSec(paketAdi, fiyat) {
    toplam = toplam + fiyat;
    document.getElementById("secimMesaji").textContent =
        "Harika! '" + paketAdi + "' destek listenize eklendi. Teşekkürler!";
    document.getElementById("toplamTutar").textContent = toplam;
}

function sepetiSifirla() {
    toplam = 0;
    document.getElementById("secimMesaji").textContent =
        "Seçiminiz temizlendi. Yeni bir paket seçebilirsiniz.";
    document.getElementById("toplamTutar").textContent = toplam;
}