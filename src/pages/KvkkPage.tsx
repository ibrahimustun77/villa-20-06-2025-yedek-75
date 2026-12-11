import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/common/SEO';

const LAST_UPDATED = '11 Aralık 2026';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="mb-10">
    <h2 className="text-xl md:text-2xl font-bold mb-4">{title}</h2>
    <div className="space-y-3 text-gray-700 leading-relaxed">{children}</div>
  </section>
);

const KvkkPage = () => {
  return (
    <>
      <SEO
        title="KVKK Aydınlatma Metni ve Gizlilik Politikası | Therma Prime"
        description="Therma Prime web sitesi üzerinden işlenen kişisel verilere ilişkin 6698 sayılı KVKK kapsamındaki aydınlatma metni ve gizlilik politikası."
        canonical="https://thermaprime.com.tr/kvkk"
      />
      <Navbar />

      <main className="container-custom pt-36 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block text-sm font-medium text-therma mb-3">KİŞİSEL VERİLERİN KORUNMASI</span>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">KVKK Aydınlatma Metni ve Gizlilik Politikası</h1>
          <p className="text-gray-500 mb-10">Son güncelleme: {LAST_UPDATED}</p>

          <Section title="1. Veri Sorumlusu">
            <p>
              6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca, thermaprime.com.tr web sitesi
              üzerinden elde edilen kişisel verileriniz, Therma Prime projesinin geliştiricisi{' '}
              <strong>NHT Karakoç İnşaat</strong> ("Şirket") tarafından veri sorumlusu sıfatıyla aşağıda
              açıklanan kapsamda işlenmektedir.
            </p>
            <p>
              İletişim: Yalova, Termal Bölgesi, Therma Prime Satış Ofisi · E-posta:{' '}
              <a href="mailto:info@thermaprime.com" className="text-therma hover:underline">info@thermaprime.com</a>
              {' '}· Telefon: <a href="tel:+905318423477" className="text-therma hover:underline">+90 (531) 842 34 77</a>
            </p>
          </Section>

          <Section title="2. İşlenen Kişisel Veriler">
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Kimlik ve iletişim bilgileri:</strong> İletişim formunda paylaştığınız ad soyad, e-posta adresi ve telefon numarası.</li>
              <li><strong>Talep bilgileri:</strong> Form aracılığıyla ilettiğiniz mesaj içeriği.</li>
              <li><strong>İşlem güvenliği bilgileri:</strong> Siteyi ziyaret ettiğinizde barındırma ve güvenlik altyapısı tarafından otomatik olarak tutulan IP adresi, tarayıcı bilgisi ve erişim kayıtları.</li>
            </ul>
            <p>
              WhatsApp veya telefon ile bizimle iletişime geçmeniz halinde, bu kanallar üzerinden paylaştığınız bilgiler de
              aynı amaçlarla işlenir.
            </p>
          </Section>

          <Section title="3. İşleme Amaçları">
            <ul className="list-disc pl-6 space-y-2">
              <li>Bilgi, fiyat ve randevu taleplerinize yanıt verilmesi ve sizinle iletişime geçilmesi,</li>
              <li>Satış öncesi süreçlerin ve olası sözleşme ilişkisinin yürütülmesi,</li>
              <li>Web sitesinin güvenliğinin sağlanması ve kötüye kullanımın önlenmesi,</li>
              <li>Hukuki yükümlülüklerin yerine getirilmesi ve yetkili mercilerin taleplerinin karşılanması.</li>
            </ul>
          </Section>

          <Section title="4. Toplama Yöntemi ve Hukuki Sebepler">
            <p>
              Kişisel verileriniz, web sitemizdeki iletişim formu, e-posta, telefon ve WhatsApp kanalları ile elektronik
              ortamda toplanmaktadır. Bu veriler KVKK'nın 5. maddesinin 2. fıkrasında yer alan;
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>(c) bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması,</li>
              <li>(ç) veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi,</li>
              <li>(f) ilgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun meşru menfaati</li>
            </ul>
            <p>hukuki sebeplerine dayanılarak işlenmektedir.</p>
          </Section>

          <Section title="5. Kişisel Verilerin Aktarılması">
            <p>
              Kişisel verileriniz yalnızca yukarıdaki amaçlarla sınırlı olarak; yasal yükümlülükler kapsamında yetkili
              kamu kurum ve kuruluşlarına ve sitenin işletilmesi için hizmet aldığımız teknik altyapı sağlayıcılarına
              aktarılabilir.
            </p>
            <p>
              Sitemiz ve iletişim formu altyapısı; barındırma ve güvenlik için Cloudflare, veri tabanı için Supabase ve
              e-posta iletimi için e-posta hizmet sağlayıcıları gibi sunucuları yurt dışında bulunabilen hizmetler
              kullanmaktadır. Bu aktarımlar KVKK'nın 9. maddesinde öngörülen usul ve esaslara uygun olarak
              gerçekleştirilir. Ayrıca İletişim sayfasındaki harita Google Haritalar tarafından sunulmaktadır.
            </p>
          </Section>

          <Section title="6. Saklama Süresi">
            <p>
              Kişisel verileriniz, işleme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen zamanaşımı süreleri
              boyunca saklanır; bu sürelerin sona ermesiyle silinir, yok edilir veya anonim hale getirilir.
            </p>
          </Section>

          <Section title="7. Çerezler ve Yerel Depolama">
            <p>
              Sitemizde reklam veya ziyaretçi takibi amaçlı çerez kullanılmamaktadır. Sitenin çalışması için gerekli
              teknik depolama dışında tarayıcınıza herhangi bir izleme verisi yazılmaz.
            </p>
          </Section>

          <Section title="8. KVKK Madde 11 Kapsamındaki Haklarınız">
            <p>Veri sahibi olarak Şirket'e başvurarak;</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>kişisel verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse buna ilişkin bilgi talep etme,</li>
              <li>işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
              <li>yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
              <li>eksik veya yanlış işlenmişse düzeltilmesini, KVKK'nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme ve bu işlemlerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
              <li>münhasıran otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,</li>
              <li>kanuna aykırı işleme sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme</li>
            </ul>
            <p>haklarına sahipsiniz.</p>
          </Section>

          <Section title="9. Başvuru Yöntemi">
            <p>
              Haklarınıza ilişkin taleplerinizi, kimliğinizi tespit edici bilgilerle birlikte{' '}
              <a href="mailto:info@thermaprime.com" className="text-therma hover:underline">info@thermaprime.com</a>{' '}
              adresine e-posta ile veya yazılı olarak Şirket adresine iletebilirsiniz. Başvurunuz, talebin niteliğine
              göre en geç otuz gün içinde ücretsiz olarak sonuçlandırılır.
            </p>
          </Section>

          <p className="text-gray-500 text-sm border-t pt-6">
            Sorularınız için <Link to="/iletisim" className="text-therma hover:underline">İletişim</Link> sayfamızı kullanabilirsiniz.
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default KvkkPage;
