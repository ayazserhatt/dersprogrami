import { useState, useEffect } from 'react';
// Firebase veritabanı bağlantımızı ve gerekli Firestore fonksiyonlarını içe aktarıyoruz
import { db } from './firebase'; 
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';

// Tabloda görünecek sabit gün ve saat listeleri
const GUNLER = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma'];
const SAATLER = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

// DİKKAT: Fonksiyon adı "App" olarak büyük harfle başlamalıdır
function App() {
  // State tanımlamaları: Ders listesi ve form girdileri için
  const [dersler, setDersler] = useState([]);
  const [dersAdi, setDersAdi] = useState('');
  const [secilenGun, setSecilenGun] = useState('Pazartesi');
  const [secilenSaat, setSecilenSaat] = useState('09:00');

  // Firestore'daki "dersler" koleksiyonuna referans oluşturuyoruz
  const derslerRef = collection(db, 'dersler');

  // Verileri Firebase'den çekme fonksiyonu
  const verileriGetir = async () => {
    try {
      const data = await getDocs(derslerRef);
      // Gelen verileri benzersiz id'leri ile birlikte state'e aktarıyoruz
      setDersler(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    } catch (error) {
      console.error("Veri çekilirken hata oluştu: ", error);
    }
  };

  // Sayfa ilk açıldığında verileri Firebase'den yükle
  useEffect(() => {
    verileriGetir();
  }, []);

  // Yeni ders ekleme fonksiyonu
  const dersEkle = async (e) => {
    e.preventDefault();
    if (!dersAdi.trim()) return; // Ders adı boşsa işlem yapma

    try {
      // Firebase'e yeni ders dökümanını kaydediyoruz (Local storage yerine)
      await addDoc(derslerRef, {
        ad: dersAdi,
        gun: secilenGun,
        saat: secilenSaat
      });

      setDersAdi(''); // Input alanını temizle
      verileriGetir(); // Tabloyu güncellemek için verileri yeniden çek
    } catch (error) {
      console.error("Ders eklenirken hata oluştu: ", error);
    }
  };

  // Ders silme fonksiyonu
  const dersSil = async (id) => {
    try {
      const dersDoc = doc(db, 'dersler', id);
      await deleteDoc(dersDoc); // Firebase'den ilgili dersi sil
      verileriGetir(); // Tabloyu güncel tut
    } catch (error) {
      console.error("Ders silinirken hata oluştu: ", error);
    }
  };

  // Tablo hücresinde o gün ve saate ait ders var mı kontrol eden yardımcı fonksiyon
  const hucreBul = (gun, saat) => {
    return dersler.find(d => d.gun === gun && d.saat === saat);
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Haftalık Ders Programı</h2>

      {/* DERS EKLEME FORMU */}
      <form onSubmit={dersEkle} className="row g-3 mb-4 bg-light p-3 rounded shadow-sm">
        <div className="col-md-4">
          <input 
            type="text" 
            className="form-control" 
            placeholder="Ders Adı yazın..." 
            value={dersAdi} 
            onChange={(e) => setDersAdi(e.target.value)} 
          />
        </div>
        <div className="col-md-3">
          <select className="form-select" value={secilenGun} onChange={(e) => setSecilenGun(e.target.value)}>
            {GUNLER.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        <div className="col-md-3">
          <select className="form-select" value={secilenSaat} onChange={(e) => setSecilenSaat(e.target.value)}>
            {SAATLER.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="col-md-2">
          <button type="submit" className="btn btn-primary w-100">Ders Ekle</button>
        </div>
      </form>

      {/* DERS PROGRAMI TABLOSU (BOOTSTRAP) */}
      <div className="table-responsive shadow-sm">
        <table className="table table-bordered text-center align-middle">
          <thead className="table-dark">
            <tr>
              <th>Saat / Gün</th>
              {GUNLER.map(g => <th key={g}>{g}</th>)}
            </tr>
          </thead>
          <tbody>
            {SAATLER.map(saat => (
              <tr key={saat}>
                <td className="fw-bold table-secondary">{saat}</td>
                {GUNLER.map(gun => {
                  const ders = hucreBul(gun, saat);
                  return (
                    <td key={gun} style={{ height: '65px', minWidth: '120px' }}>
                      {ders ? (
                        <div className="p-2 bg-primary text-white rounded position-relative">
                          <div className="small fw-bold">{ders.ad}</div>
                          {/* Sağ üst köşedeki silme butonu */}
                          <button 
                            onClick={() => dersSil(ders.id)} 
                            className="btn btn-danger btn-sm py-0 px-1 position-absolute top-0 end-0 m-1" 
                            style={{fontSize: '10px', lineHeight: '1.2'}}
                          >
                            X
                          </button>
                        </div>
                      ) : <span className="text-muted">-</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;