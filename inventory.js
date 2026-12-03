// Inventory, from each player's Roll20 sheet. Update after every session.
// Each item: [name, quantity, optional note]
window.INVENTORY = {
  updated: "4 Des 2026, setelah sesi 9 (Jayn menerima 100 gp dari Bildrath)",
  asOf: 9,

  // Quest items and things the whole party should know about
  shared: [
    { item: "Surat jalan dari meja Kolyan", holder: "Pemegang belum dicatat", note: "Berisi nama-nama yang dikenali salah satu dari kita. Mungkin berguna di Vallaki." },
    { item: "Barang lain dari meja Kolyan", holder: "Belum dicatat", note: "Jurnal menyebut ada barang lain yang disembunyikan. Catat apa saja isinya." },
    { item: "Pedang keluarga Indirovich", holder: "Ismark", note: "Pedang yang biasa dipakai Ismark." },
    { item: "Pedang cadangan, hadiah dari Kolyan", holder: "Belum dicatat", note: "Belum diketahui di mana sekarang." },
    { item: "Air suci dari gereja", holder: "Jayn dan Bromli", note: "Jayn membasuh kedua dagger-nya dengan air suci melawan Doru. Bromli masih membawa air suci di waterskin. Sisa jumlahnya belum dicatat." },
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
        ["Dagger", 2, "Bisa dilempar. Dibasuh air suci melawan Doru"], ["Bawang putih", "?", "Diambil sebelum sesi 8, sebagian sudah dimakan. Jumlahnya belum dicatat"], ["Leather armor", 1], ["Thieves' tools", 2, "Tercatat dua kali di sheet"],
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
