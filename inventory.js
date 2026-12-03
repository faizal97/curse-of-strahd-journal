// Inventory, from each player's Roll20 sheet. Update after every session.
// Each item: [name, quantity, optional note]
window.INVENTORY = {
  updated: "4 Des 2026, setelah sesi 9 (Jayn menerima 100 gp dari Bildrath)",
  asOf: 9,

  // Quest items and things the whole party should know about
  shared: [
    { item: "Surat jalan dari meja Kolyan", holder: "Tertinggal di rumah burgomaster", note: "Disepakati di akhir sesi 6. Isinya: dua pedagang, \"Lady … de Waite\" dan \"Henrik …\", dengan tiga gerobak Vistani dari Neverwinter ke Vallaki lewat Old Svalich Road, cukai lunas, bersegel Kolyan. Izin seperti ini biasanya bernilai 500 sampai 600 gp. Segelnya sengaja tidak diambil." },
    { item: "Barang lain dari meja Kolyan", holder: "Belum dicatat", note: "Pembuka surat perak (5 gp), satu potion of healing (2d4+2), kantong pajak bulan ini (18 sp), peta buatan tangan (Vallaki sekitar 5 jam, Krezk sekitar 14 jam), buku pajak, buku doa Morninglord, dan surat-surat pesanan barang dari Vallaki. Jayn mengambil minuman kerasnya. Siapa yang mengambil sisanya belum dicatat." },
    { item: "Pedang keluarga Indirovich", holder: "Ismark", note: "Pedang yang biasa dipakai Ismark." },
    { item: "Pedang cadangan, hadiah dari Kolyan", holder: "Belum dicatat", note: "Rak pedang di kamar Ismark punya dua tempat, dan satunya kosong. Belum diketahui di mana pedangnya." },
    { item: "Sisa bayaran Ismark, 150 gp", holder: "Ireena", note: "Ismark menjanjikan 300 gp untuk membawa Ireena pergi. 150 gp sudah dibayar di muka; sisanya dibayar Ireena setibanya di Vallaki atau Krezk." },
    { item: "Air suci dari gereja", holder: "Bromli, Dan Garr, dan Jayn", note: "Dari tong milik Father Donavich di toko Bildrath (sesi 3). Bromli mengisi waterskin-nya dan pernah meminumnya, efeknya belum diketahui. Dan Garr mengisi satu botol kosong dan membasuh sarung tangan serta sepatunya. Sebotol ditekankan ke luka leher Kolyan dan ikut dikubur. Jayn membasuh kedua dagger-nya melawan Doru. Sisa jumlahnya belum dicatat." },
    { item: "2 botol air suci dari Bildrath", holder: "Belum dicatat", note: "Yang terakhir di desa Barovia. Botol ketiga sudah disiramkan ke leher Duff." },
    { item: "Short sword perak milik Doru", holder: "Dan Garr", note: "Berukiran \"Donavich, my father\". Kira-kira 110 gp. Serigala dan yang lebih besar membenci perak." },
    { item: "Surat dari Henric dan sebuah kunci", holder: "Jayn", note: "Dititipkan lewat Bildrath setahun lalu. Toko di alun-alun Vallaki: datang ke belakang saat tutup, minta \"the second ledger\". Kunci membuka kotak di bawah konter." },
    { item: "Surat utang Henrik van der Voort, 180 gp", holder: "Belum dicatat", note: "Pembuat peti mati di Vallaki. Tagih, lalu serahkan uangnya ke gereja di Vallaki." },
    { item: "Kalung simbol suci Lathander milik Doru", holder: "Di gereja, bersama jasad Donavich", note: "Berisi gambar Doru dan ayahnya, buatan Ireena. Kita kembalikan ke Donavich sebelum ia meninggal." },
    { item: "Makanan untuk gagak", holder: "Siapa saja", note: "Gagak ikut kita selama diberi makan. Bawa daging atau ransum ekstra." }
  ],

  people: {
    duff: {
      gp: 110,
      items: [
        ["Longsword", 1], ["Shield", 1, "+2 AC"], ["Chain Mail", 1, "Disadvantage untuk Stealth"],
        ["Javelin", 5, "Senjata lempar, 30/120 ft"], ["Emblem (holy symbol)", 1, "Fokus mantra"],
        ["Torch", 10], ["Rations", 10], ["Hempen rope (50 ft)", 1], ["Tinderbox", 1],
        ["Bedroll", 1], ["Mess kit", 1], ["Waterskin", 1], ["Backpack", 1], ["Pouch", 1],
        ["Playing card set", 1], ["Insignia of rank", 1], ["Trophy dari musuh yang gugur", 1], ["Common clothes", 1]
      ]
    },
    bromli: {
      gp: 140,
      items: [
        ["Greataxe", 1], ["Handaxe", 2, "Bisa dilempar"], ["Javelin", 4, "Bisa dilempar"],
        ["Torch", 10], ["Rations", 10], ["Waterskin", 3], ["Hempen rope (50 ft)", 1],
        ["Tinderbox", 1], ["Bedroll", 1], ["Mess kit", 1], ["Backpack", 1]
      ]
    },
    "dan-garr": {
      gp: 90,
      items: [
        ["Short sword perak milik Doru", 1, "Berukiran \"Donavich, my father\". Belum muncul di daftar serangan Roll20"],
        ["Light crossbow", 1, "Tidak ada bolt di inventory"], ["Dart", 11, "Senjata lempar"], ["Mace", 1, "Harus di-equip di Roll20 supaya muncul saat bertarung"],
        ["Torch", 10], ["Rations", 10], ["Hempen rope (50 ft)", 1], ["Tinderbox", 1],
        ["Bedroll", 1], ["Mess kit", 1], ["Waterskin", 1], ["Backpack", 1], ["Pouch", 1],
        ["Playing card set", 1], ["Insignia of rank", 1], ["Trophy dari musuh yang gugur", 1], ["Common clothes", 1]
      ]
    },
    jayn: {
      gp: 160,
      items: [
        ["Dagger", 2, "Bisa dilempar. Dibasuh air suci melawan Doru"], ["Bawang putih", "?", "Diambil sebelum sesi 8, sebagian sudah dimakan. Jumlahnya belum dicatat"], ["Kompas", 1, "Jatuh dari Bromli di sesi 1. Tidak bekerja dengan benar di hutan Barovia"], ["Garpu perak", 3, "Dari ruang makan rumah burgomaster, sesi 4"], ["Leather armor", 1], ["Thieves' tools", 2, "Tercatat dua kali di sheet"],
        ["Disguise kit", 1], ["Deck of marked cards", 1], ["Fine clothes", 1], ["Pouch", 1]
      ]
    },
    "cha-garr": {
      gp: 10,
      items: [
        ["Warhammer", 1], ["Shield", 1, "+2 AC"], ["Chain Mail", 1, "Speed turun jadi 20"],
        ["Light crossbow", 1], ["Crossbow bolts", 20], ["Amulet (holy symbol)", 1, "Fokus mantra"],
        ["Candle", 10], ["Rations", 2], ["Herbalism kit", 1], ["Scroll case penuh catatan", 1],
        ["Blanket", 1], ["Winter blanket", 1], ["Waterskin", 1], ["Tinderbox", 1], ["Backpack", 1], ["Common clothes", 1]
      ]
    }
  }
};
