document.getElementById("iletisimForm").addEventListener("submit", function(olay) {
    // Sayfanın yenilenmesini engeller
    olay.preventDefault();

    // Kullanıcının girdiği bilgileri alır
    let ad = document.getElementById("ad").value;
    let konu = document.getElementById("konu").value;

    // Onay mesajını ekrana yazar
    document.getElementById("formSonuc").textContent =
        "Teşekkürler " + ad + "! '" + konu + "' konulu mesajınız CHYM ekibine ulaştı.";

    // Formdaki kutuları temizler
    document.getElementById("iletisimForm").reset();
});