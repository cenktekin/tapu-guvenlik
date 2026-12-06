# 🛡️ Tapu Güvenlik 2026 - Etkileşimli Arazi Rehberi

[Tapu Güvenlik 2026](https://cenktekin.github.io/tapu-guvenlik) projesine hoş geldiniz! Bu açık kaynaklı platform, Türkiye'deki gayrimenkul ve arazi satın alma süreçlerinde kullanıcıları olası dolandırıcılıklara, imar problemlerine ve hukuki tuzaklara karşı korumak amacıyla tasarlanmış modern bir rehberdir.

## 🌟 Öne Çıkan Özellikler

- **🗂️ İşlem Adımları:** Arazi alım sürecinde masa başı, saha, resmi teyit ve satış işlemlerinin adım adım analizi.
- **📊 Arazi Yapılaşma Simülatörü:** Seçeceğiniz arazi türüne (Tarla, Zeytinlik vs.) göre 2026 güncel mevzuat kuralları çerçevesinde ne kadarlık bir yapı inşa edebileceğinizi görsel grafiklerle (Chart.js) hesaplayın.
- **🚩 Dolandırıcılık Sinyalleri (Red Flags):** İlanlarda sıkça karşılaşılan yanıltıcı söylemlerin ("İmara Açılıyor", "Çevresi Kapalı", vs.) gerçek anlamlarını tek tıkla öğrenin.
- **✅ Interaktif Kontrol Listesi:** Alım sürecinde "Neredeyim?" ve "Neyi unuttum?" sorularını gidermek için kullanabileceğiniz interaktif liste.
- **📚 Kapsamlı Emlak Sözlüğü:** Resmi "Tapu Terimleri" rehberinden derlenmiş, yazım hatası ve Türkçe karakter toleranslı (Fuse.js) araması olan ve kelimelerin üzerine gelince açılan (tooltip) detaylı tapu sözlüğü.
- **🌙 Gece Modu Desteği:** Rahat okuma için göz yormayan, cihazlara tam uyumlu (Responsive) "Dark Mode" arayüzü.

## 🚀 Başlangıç & Kurulum

Bu projeyi kendi ortamınızda çalıştırmak veya geliştirmek çok kolay! Herhangi bir derleme (build) işlemine gerek kalmadan doğrudan tarayıcınızda açabilirsiniz.

1. **Repoyu Klonlayın:**
   ```bash
   git clone https://github.com/cenktekin/tapu-guvenlik.git
   cd tapu-guvenlik
   ```

2. **Çalıştırma:**
   Özel bir sunucuya ihtiyaç yoktur. Klasör içindeki `index.html` dosyasını çift tıklatarak tarayıcınızda açabilirsiniz. 
   *(Opsiyonel)* Eğer lokal bir sunucu kullanmak isterseniz:
   ```bash
   python -m http.server 8080
   ```
   Tarayıcınızda `http://localhost:8080` adresine gidebilirsiniz.

## 🛠️ Teknolojiler

- **HTML5 & CSS3**
- **Vanilla JavaScript** (Modern ES6 Standartları)
- **TailwindCSS** (CDN üzerinden; Play CDN `3.4.16` sürümüne pinli — bu CDN CORS başlığı göndermediği için SRI kullanılamıyor)
- **Chart.js** (`4.5.0`, SRI + `crossorigin` ile)
- **Fuse.js** (`7.1.0`, sözlük aramasında SRI + `crossorigin` ile)
- **Python 3** (yalnız geliştirme/veri hattı: PDF'ten sözlük çıkarımı ve HTML'e enjeksiyon — sitenin çalışması için gerekmez)

## 📄 Proje Dosyaları
- `index.html` - Ana uygulama dosyası.
- `dictionary.json` - Sözlük verileri (245 terim).
- `infografik.html` - İlgili veri görselleştirme dökümanı.
- `Tapu_Dolandiricilik_Korunma.pptx` - Resmi kurum sunumu.
- `extract.py` · `parse_dict.py` - PDF → metin → `dictionary.json` veri hattı.
- `inject.py` · `inject2.py` · `inject_dark_mode.py` - Sözlük/tooltip ve gece modu enjeksiyon scriptleri (tek seferlik; `index.html`'i yerinde günceller).

## 🔁 Yeniden Üretim (Veri Hattı)

Kaynak PDF (`TAPU_TERIMLERI_SOZLUK.pdf`) telif nedeniyle repoda dağıtılmaz. Elinizde varsa sözlük yeniden üretilebilir:

```bash
pip install PyPDF2
python extract.py     # PDF → output.txt
python parse_dict.py  # output.txt → dictionary.json
```

`inject*.py` scriptleri `index.html`'i yerinde değiştirir; çalıştırmadan önce değişikliği git ile geri alabilirsiniz (`git checkout -- index.html`).

> **Not:** `dictionary.json` üzerinde sonradan elle yapılmış düzeltmeler üretim çıktısında yer almaz. `parse_dict.py` 244 terim üretir; repodaki dosyada 245 terim vardır (elle eklenen `TAPUK` ve boşluk normalizasyonları).

## ✅ Doğrulama (CI + erişilebilirlik)

Her `push`/`PR`'da GitHub Actions iki kapıyı çalıştırır (`.github/workflows/static-checks.yml`):

| Kapı | Araç | Ne denetler |
|------|------|-------------|
| HTML geçerliliği | `html-validate@9.7.2` (pinli) | Geçersiz iç içe yapı, çift `id`, ham `&`, eksik buton `type`, isimsiz landmark |
| İç referans | `.github/scripts/check-refs.cjs` | `#id` çapa hedefleri + yerel dosya yolları |

Yerelde aynı kapılar:

```bash
npx --yes html-validate@9.7.2 index.html infografik.html
node .github/scripts/check-refs.cjs
```

> Harici URL kontrolü (lychee) **bilinçli olarak yok**: ağ bağımlılığı CI'ı kırılgan yapar. CDN URL'leri tek yerde ve sürüm pinli.

**Erişilebilirlik:** Her iki sayfada ölçülen **32 metin/arka plan rengi çiftinin tamamı** WCAG 2.1 AA eşiğini (≥ 4,5:1) geçer. Klavye ile ilk sekmede "İçeriğe atla" bağlantısı görünür olur; sözlük ilerleme metni `role="status"` ile ekran okuyucuya duyurulur; ilerleme çubuğu native `<progress>` elemanıdır; ikon-only tema butonu `aria-label` + `aria-pressed` taşır.

## 🌐 Canlı Demo (GitHub Pages)

Uygulamanın yayındaki en güncel versiyonunu **[Canlı Demo Linki](https://cenktekin.github.io/tapu-guvenlik/)** adresinden inceleyebilirsiniz.

Yayın kaynağı **`main` dalının kökü** (Settings → Pages). `main`'e push edilen her commit elle senkron gerekmeden yayına girer; `gh-pages` dalı artık kullanılmıyor. 

*- Bu veri seti resmi kaynaklardan derlense de, kesin yasal tavsiye yerine genel rehberlik amacı taşır. Alım/Satım işlemlerinizden önce daima güncel Tapu veya Belediye kurumlarından doğrudan teyit alınız.*
