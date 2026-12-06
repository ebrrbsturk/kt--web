// ============================================================
// KTÜ Web Projesi - Ortak JavaScript (tüm sayfalarda yüklenir)
// 1) Mobil menü   2) Haber şeridi   3) İletişim formu doğrulama
// Her fonksiyon, ilgili öğe sayfada yoksa hiçbir şey yapmadan çıkar.
// ============================================================

// 1) MOBİL MENÜ
// Düğmeye basınca menüyü açar, Esc tuşuyla ya da bağlantıya tıklayınca kapatır.
function mobilMenuKur() {
  const dugme = document.querySelector('.menu-dugme');
  const menu = document.querySelector('#ana-menu');
  if (!dugme || !menu) return;

  const menuyuAyarla = (acik) => {
    menu.classList.toggle('acik', acik);
    // aria-expanded: ekran okuyucuya menünün açık/kapalı olduğunu bildirir
    dugme.setAttribute('aria-expanded', String(acik));
  };

  dugme.addEventListener('click', () => {
    menuyuAyarla(!menu.classList.contains('acik'));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !menu.classList.contains('acik')) return;
    menuyuAyarla(false);
    dugme.focus(); // klavye kullanıcısı kaldığı yere, düğmeye döner
  });

  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) menuyuAyarla(false);
  });
}

// 2) HABER ŞERİDİ (haberler.html)
// Ok butonları şeridi bir kart genişliği kadar sola/sağa kaydırır.
function haberSeridiKur() {
  const serit = document.querySelector('.haber-serit');
  if (!serit) return;

  // Hareket azaltmayı seçen kullanıcıda kaydırma animasyonsuz olur (CSS ile aynı kural)
  const hareketAz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.serit-ok').forEach((ok) => {
    ok.addEventListener('click', () => {
      const kart = serit.querySelector('.kart');
      // Bir adım = kart genişliği + kartlar arası boşluk (CSS'teki gap)
      const adim = kart.offsetWidth + parseFloat(getComputedStyle(serit).columnGap);
      // data-yon: -1 = sola (önceki), 1 = sağa (sonraki)
      const yon = Number(ok.dataset.yon);

      serit.scrollBy({ left: adim * yon, behavior: hareketAz ? 'auto' : 'smooth' });
    });
  });
}

// 3) İLETİŞİM FORMU (iletisim.html)
// Mesaj gönderilmez (backend yok), sadece doğrulanır ve onay yazısı gösterilir.
function iletisimFormuKur() {
  const form = document.querySelector('#iletisim-formu');
  if (!form) return;

  const sonuc = document.querySelector('#form-sonuc');
  // Sadece .alan kutusundaki alanlar kontrol edilir (hata yazısı orada durur)
  const alanlar = form.querySelectorAll('.alan input, .alan select, .alan textarea');

  // Alanın durumuna bakıp hata metnini döndürür. Alan geçerliyse boş metin.
  const hataMesaji = (alan) => {
    if (alan.validity.valueMissing) return 'Bu alan boş bırakılamaz.';
    if (alan.validity.typeMismatch) return 'Geçerli bir e-posta adresi yazın.';
    if (alan.validity.tooShort) return `Mesajınız en az ${alan.minLength} karakter olmalı.`;
    return '';
  };

  // Tek bir alanı kontrol eder, hatayı alanın altına yazar. Geçerliyse true döner.
  const alaniKontrolEt = (alan) => {
    const mesaj = hataMesaji(alan);
    alan.closest('.alan').querySelector('.hata-mesaj').textContent = mesaj;
    alan.setAttribute('aria-invalid', String(mesaj !== ''));
    return mesaj === '';
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // sayfanın yenilenmesini engelle

    let hepsiGecerli = true;
    alanlar.forEach((alan) => {
      if (!alaniKontrolEt(alan)) hepsiGecerli = false;
    });

    if (hepsiGecerli) {
      sonuc.hidden = false;
      form.reset();
    } else {
      sonuc.hidden = true;
      form.querySelector('[aria-invalid="true"]').focus(); // ilk hatalı alana git
    }
  });

  // Yazarken: hatalı alanın hatasını canlı güncelle, onay yazısını gizle
  form.addEventListener('input', (e) => {
    sonuc.hidden = true;
    if (e.target.getAttribute('aria-invalid') === 'true') alaniKontrolEt(e.target);
  });
}

mobilMenuKur();
haberSeridiKur();
iletisimFormuKur();