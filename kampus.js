// 50 PTN, dikelompokkan menurut wilayah. Bukan urutan peringkat.
// Format: nama|singkatan|kota|provinsi
campuses.splice(0, campuses.length, ...`Universitas Syiah Kuala|USK|Banda Aceh|Aceh
Universitas Malikussaleh|UNIMAL|Lhokseumawe|Aceh
Universitas Sumatera Utara|USU|Medan|Sumatera Utara
Universitas Negeri Medan|UNIMED|Medan|Sumatera Utara
Universitas Andalas|UNAND|Padang|Sumatera Barat
Universitas Negeri Padang|UNP|Padang|Sumatera Barat
Universitas Riau|UNRI|Pekanbaru|Riau
Universitas Maritim Raja Ali Haji|UMRAH|Tanjungpinang|Kepulauan Riau
Universitas Jambi|UNJA|Muaro Jambi|Jambi
Universitas Sriwijaya|UNSRI|Indralaya dan Palembang|Sumatera Selatan
Universitas Bengkulu|UNIB|Bengkulu|Bengkulu
Universitas Lampung|UNILA|Bandar Lampung|Lampung
Institut Teknologi Sumatera|ITERA|Lampung Selatan|Lampung
Universitas Bangka Belitung|UBB|Bangka|Kepulauan Bangka Belitung
Universitas Indonesia|UI|Depok|Jawa Barat
UPN Veteran Jakarta|UPNVJ|Jakarta|DKI Jakarta
Universitas Negeri Jakarta|UNJ|Jakarta|DKI Jakarta
Universitas Sultan Ageng Tirtayasa|UNTIRTA|Serang|Banten
IPB University|IPB|Bogor|Jawa Barat
Institut Teknologi Bandung|ITB|Bandung|Jawa Barat
Universitas Padjadjaran|UNPAD|Sumedang|Jawa Barat
Universitas Pendidikan Indonesia|UPI|Bandung|Jawa Barat
Universitas Siliwangi|UNSIL|Tasikmalaya|Jawa Barat
Universitas Singaperbangsa Karawang|UNSIKA|Karawang|Jawa Barat
Universitas Diponegoro|UNDIP|Semarang|Jawa Tengah
Universitas Negeri Semarang|UNNES|Semarang|Jawa Tengah
Universitas Sebelas Maret|UNS|Surakarta|Jawa Tengah
Universitas Jenderal Soedirman|UNSOED|Purwokerto|Jawa Tengah
Universitas Tidar|UNTIDAR|Magelang|Jawa Tengah
Universitas Gadjah Mada|UGM|Sleman|DI Yogyakarta
Universitas Negeri Yogyakarta|UNY|Sleman|DI Yogyakarta
UPN Veteran Yogyakarta|UPNVY|Sleman|DI Yogyakarta
Universitas Airlangga|UNAIR|Surabaya|Jawa Timur
Institut Teknologi Sepuluh Nopember|ITS|Surabaya|Jawa Timur
Universitas Negeri Surabaya|UNESA|Surabaya|Jawa Timur
UPN Veteran Jawa Timur|UPNVJT|Surabaya|Jawa Timur
Universitas Brawijaya|UB|Malang|Jawa Timur
Universitas Negeri Malang|UM|Malang|Jawa Timur
Universitas Jember|UNEJ|Jember|Jawa Timur
Universitas Trunojoyo Madura|UTM|Bangkalan|Jawa Timur
Universitas Udayana|UNUD|Badung|Bali
Universitas Mataram|UNRAM|Mataram|Nusa Tenggara Barat
Universitas Nusa Cendana|UNDANA|Kupang|Nusa Tenggara Timur
Universitas Tanjungpura|UNTAN|Pontianak|Kalimantan Barat
Universitas Lambung Mangkurat|ULM|Banjarmasin|Kalimantan Selatan
Universitas Mulawarman|UNMUL|Samarinda|Kalimantan Timur
Universitas Hasanuddin|UNHAS|Makassar|Sulawesi Selatan
Universitas Negeri Makassar|UNM|Makassar|Sulawesi Selatan
Universitas Sam Ratulangi|UNSRAT|Manado|Sulawesi Utara
Universitas Halu Oleo|UHO|Kendari|Sulawesi Tenggara`.split('\n').map(r => r.split('|')));
