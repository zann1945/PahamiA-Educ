// Soal latihan singkat, terpisah dari bank TO. Urutan sama dengan subtes.
// Format: [soal, [pilihan], indeks jawaban, pembahasan]
const latihan = [
[['Semua peserta yang lulus mengikuti bimbingan. Rina tidak mengikuti bimbingan. Simpulan yang tepat adalah ....',['Rina lulus','Rina tidak lulus','Rina mungkin lulus','Semua yang ikut bimbingan lulus','Rina akan ikut bimbingan'],1,'Lulus berarti ikut bimbingan. Kontraposisinya: tidak ikut berarti tidak lulus.'],
['Barisan 3, 7, 15, 31, ... Bilangan berikutnya adalah ....',['47','55','62','63','65'],3,'Setiap suku = 2 × suku sebelumnya + 1.'],
['Penjualan payung naik setiap kali curah hujan naik selama 6 bulan. Simpulan yang paling didukung adalah ....',['Payung menyebabkan hujan','Curah hujan berhubungan positif dengan penjualan payung','Harga payung turun','Penjualan tidak dipengaruhi cuaca','Bulan depan pasti hujan'],1,'Data hanya menunjukkan keduanya naik bersama.']],
[['Sinonim kata "efisien" yang paling tepat adalah ....',['boros','berdaya guna','lambat','mewah','rumit'],1,'Efisien berarti tepat guna tanpa membuang sumber daya.'],
['Antonim kata "sementara" adalah ....',['sesaat','singkat','permanen','sekarang','berkala'],2,'Sementara berlawanan dengan tetap atau permanen.'],
['Penulisan kata baku yang benar adalah ....',['apotik','praktek','analisa','risiko','nasehat'],3,'Bentuk baku menurut KBBI: apotek, praktik, analisis, risiko, nasihat.']],
[['Kalimat yang paling efektif adalah ....',['Para siswa-siswa sedang belajar.','Siswa sedang belajar.','Siswa-siswa semua sedang belajar semua.','Bagi siswa sedang belajar.','Siswa itu dia sedang belajar.'],1,'Tidak ada penanda jamak ganda atau subjek yang rancu.'],
['Ia sudah berlatih keras, ... hasilnya belum maksimal.',['sehingga','karena','namun','bahkan','jika'],2,'Hubungan kedua klausa adalah pertentangan.'],
['"Membaca rutin menambah kosakata. Kebiasaan itu juga melatih konsentrasi." Gagasan utama teks adalah ....',['cara membeli buku','manfaat membaca rutin','sulitnya berkonsentrasi','jenis kosakata','waktu membaca'],1,'Kedua kalimat menjelaskan manfaat membaca rutin.']],
[['Jika 3x - 5 = 16, nilai x adalah ....',['5','6','7','8','9'],2,'3x = 21, jadi x = 7.'],
['Rata-rata 4 bilangan adalah 12. Jika ditambah bilangan 22, rata-ratanya menjadi ....',['13','14','15','16','17'],1,'(48 + 22) / 5 = 14.'],
['Luas persegi 144 cm². Kelilingnya adalah ....',['36 cm','44 cm','48 cm','52 cm','72 cm'],2,'Sisi 12 cm, keliling 48 cm.']],
[['Es batu mencair saat diletakkan di meja karena ....',['es melepas kalor ke udara','es menerima kalor dari lingkungan','massa es berkurang','tekanan udara hilang','meja menyerap air'],1,'Kalor berpindah dari lingkungan yang lebih hangat ke es.'],
['Saat permintaan naik sementara jumlah barang tetap, harga cenderung ....',['turun','tetap','naik','menjadi nol','tidak dapat terbentuk'],2,'Kelebihan permintaan mendorong harga naik.'],
['Seorang peneliti menguji pengaruh cahaya terhadap tinggi tanaman. Variabel bebasnya adalah ....',['tinggi tanaman','jenis pot','intensitas cahaya','jumlah daun','nama peneliti'],2,'Variabel bebas adalah yang sengaja diubah.']],
[['She ... to school every day.',['go','goes','going','gone','is go'],1,'Simple present with a singular subject takes "goes".'],
['The word "rapid" is closest in meaning to ....',['fast','weak','rare','late','quiet'],0,'"Rapid" means fast.'],
['"The library will be closed on Friday for repairs." What should visitors do?',['Come on Friday','Repair the library','Visit on another day','Close the door','Buy new books'],2,'The library is not open on Friday.']],
[['Harga Rp80.000 didiskon 25%. Harga yang dibayar adalah ....',['Rp20.000','Rp55.000','Rp60.000','Rp65.000','Rp75.000'],2,'75% × 80.000 = 60.000.'],
['Sebuah motor menempuh 90 km dalam 1,5 jam. Kecepatan rata-ratanya ....',['45 km/jam','50 km/jam','60 km/jam','75 km/jam','135 km/jam'],2,'90 / 1,5 = 60.'],
['Peluang muncul bilangan genap pada satu lemparan dadu adalah ....',['1/6','1/3','1/2','2/3','5/6'],2,'Ada 3 bilangan genap dari 6 sisi.']]
];
