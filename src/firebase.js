// Gerekli Firebase modüllerini kütüphaneden çağırıyoruz
import { initializeApp } from "firebase/app";
// Projede veritabanı kullanacağımız için getFirestore fonksiyonunu ekledik
import { getFirestore } from "firebase/firestore";

// Senin Firebase konsolundan aldığın benzersiz bağlantı bilgilerin
const firebaseConfig = {
  apiKey: "AIzaSyCEIP-pWF0IWV181qui4RwRYSNJiwwloP8",
  authDomain: "dersprogrami-c96f5.firebaseapp.com",
  projectId: "dersprogrami-c96f5",
  storageBucket: "dersprogrami-c96f5.firebasestorage.app",
  messagingSenderId: "926175558949",
  appId: "1:926175558949:web:c25af8aaa8feb56c6eaecc"
};

// Firebase uygulamasını başlatıyoruz
const app = initializeApp(firebaseConfig);

// App.jsx dosyasında "import { db } from './firebase'" diyerek 
// verileri kaydedip çekebilmemiz için Firestore veritabanını dışa aktarıyoruz
export const db = getFirestore(app);