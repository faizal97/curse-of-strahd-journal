// Per-character tips, built from each player's Roll20 sheet (exported 22 Oct 2026).
// Keyed by the party member's id in content.js. Rules follow the sheets: 5e 2014 plus Tasha's options.
window.GUIDES = {
  duff: {
    asOf: 9,
    stats: "AC 18 · HP 32 · Init -1 · Speed 30 · DC mantra 13",
    turn: [
      "Ronde pertama: Bless (action) kalau teman-teman sedang menyerang. Kalau tidak, serang lalu pakai Compelled Duel atau Shield of Faith (bonus action).",
      "Ronde berikutnya: serang dengan longsword. Kalau kena mayat hidup, pakai Divine Smite (3d8 radiant).",
      "Ada teman tumbang: Lay on Hands (action), cukup 5–10 HP dari 20 untuk membangunkannya.",
      "Slot mantra habis: Harness Divine Power (bonus action) untuk mengembalikan satu slot."
    ],
    abilities: [
      ["Longsword + perisai", "+6 untuk kena, 1d8+6 slashing (Strength +4, Dueling +2). Di Roll20, effect Dueling sudah menyala dan menambah +2 otomatis. Biarkan menyala."],
      ["Divine Smite", "Setelah serangan jarak dekat kena, habiskan satu slot: +2d8 radiant, +3d8 melawan mayat hidup atau iblis. Kalau kritis, dadunya digandakan. Bukan mantra, jadi boleh dipakai bersama mantra bonus action seperti Shield of Faith. Di Roll20: nyalakan Divine Smite di bagian Effects, lalu klik ulang damage."],
      ["Divine Sense", "Action, 4 kali. Tahu lokasi mayat hidup, iblis, atau celestial dalam 60 ft yang tidak tertutup penuh."],
      ["Sentinel", "Musuh di sebelahmu menyerang orang lain? Pakai reaction untuk menyerangnya. Opportunity attack yang kena membuat kecepatannya jadi 0."],
      ["Channel Divinity (1 kali per istirahat pendek)", "Nature's Wrath: jerat satu musuh dalam 10 ft. Turn the Faithless: usir fey dan iblis, tapi tidak mempan pada mayat hidup, dan membuka wujud asli makhluk yang menyamar."],
      ["Lay on Hands", "20 HP per istirahat panjang. Bisa juga menyembuhkan racun atau penyakit. Tidak berguna pada mayat hidup."],
      ["Mantra (3 slot level 1)", "Bless, Shield of Faith, Compelled Duel, Heroism, Ensnaring Strike, Speak with Animals. Semua concentration kecuali Speak with Animals, jadi hanya satu yang bisa aktif."],
      ["Membuat air suci", "Ritual 1 sampai 3 jam (Religion), 25 gp dan satu slot level 1 per botol, dengan air bersih. Desa Barovia sekarang tidak punya yang bisa membuatnya."],
      ["Dewamu", "Dewa baru tanpa nama di bawah panteon Selûne, dewi bulan dari Feywild. Membenci keserakahan, rasisme, dan yang demonik. Mayat hidup, iblis, dan makhluk astral gelap harus dibasmi, apa pun situasinya. Cara beribadah: duduk di tepi danau dan menatap pantulan bulan."]
    ],
    outside: [
      "Speak with Animals untuk bicara dengan gagak berbulu biru.",
      "Persuasion dan Intimidation +5. Kamu cocok jadi juru bicara ke Bildrath.",
      "Insight +3 untuk membaca apakah seseorang berbohong."
    ],
    tonight: [
      "Kamu sekarang level 4: HP maksimal 32, Strength 18 (naik +2), Lay on Hands 20 HP. Longsword-mu sekarang +6 untuk kena.",
      "Leher bekas gigitan Doru sudah disiram air suci oleh Bildrath.",
      "Kamu juru bicara di kemah Vistani (Persuasion +5). Bilang kita dikirim keluarga Indirovich, bukan Bildrath, dan perkenalkan Ireena.",
      "Ireena masih menganggap kita setan. Jangan memaksa; biarkan perjalanan yang bicara.",
      "Di Vallaki ada gereja. Kalau ada kesempatan, cari danau dan beribadah pada dewamu dengan menatap pantulan bulan."
    ],
    careful: [
      "Concentration Save cuma +1. Bless mudah buyar saat kamu terkena serangan.",
      "Initiative -1, jadi kamu sering bergerak belakangan.",
      "Tidak punya darkvision. Bawa obor."
    ]
  },

  bromli: {
    asOf: 9,
    stats: "AC 12 · HP 33 · Init +0 · Speed 25 · Str +4",
    turn: [
      "Bonus action: Rage. Kerusakan +2, tahan separuh kerusakan senjata, keuntungan pada cek dan save Strength.",
      "Saat Rage, pilih bentuk Beast: Bite, Claws, atau Tail (lihat di bawah). Kalau tidak, pakai greataxe.",
      "Reckless Attack kalau musuh sudah lemah. Kamu dapat advantage, tapi musuh juga dapat advantage menyerangmu.",
      "Lempar handaxe atau javelin ke musuh yang jauh (+6, 1d6+4).",
      "Berdiri mengapit musuh bersama teman: +2 untuk kena (house rule). Itu juga membuka Sneak Attack untuk Jayn."
    ],
    abilities: [
      ["Greataxe", "+6 untuk kena, 1d12+4 slashing, +2 saat Rage."],
      ["Slasher (feat baru di level 4)", "Sekali per giliran, saat serangan slashing kena (greataxe, handaxe), kecepatan musuh turun 10 ft sampai giliranmu berikutnya. Kalau kritis, musuh disadvantage pada semua serangannya sampai giliranmu berikutnya. Cocok untuk menahan serigala yang mengejar Ireena."],
      ["Rage (3 kali per istirahat panjang)", "Bonus action, 1 menit. Berhenti kalau satu giliran kamu tidak menyerang dan tidak terkena serangan."],
      ["Form of the Beast: Bite", "1d8. Kalau HP kamu di bawah setengah, sekali per giliran kamu sembuh 2 HP saat gigitan kena. Cocok untuk bertahan."],
      ["Form of the Beast: Claws", "1d6 per cakar, dan dapat satu serangan cakar tambahan. Cocok untuk banyak musuh kecil."],
      ["Form of the Beast: Tail", "1d8, jangkauan 10 ft. Saat diserang, reaction untuk menambah 1d8 ke AC."],
      ["Danger Sense", "Advantage pada save Dexterity terhadap jebakan dan mantra yang bisa kamu lihat."],
      ["Dwarf", "Darkvision, advantage melawan racun, dan tahan kerusakan racun."]
    ],
    outside: [
      "Perception dan Insight +2. Kamu bisa melihat dalam gelap, jadi kamu penjaga malam yang bagus.",
      "Athletics +4 untuk mendobrak pintu, mengangkat, atau bergulat.",
      "Julukanmu 'Never Knock'. DM jelas sedang menunggu kamu di depan pintu itu."
    ],
    tonight: [
      "Kamu sekarang level 4: HP maksimal 33, Strength 18, dan feat Slasher. Pakai Slasher pada musuh yang lari atau mengejar Ireena.",
      "Kamu paham sihir pedagang pengembara: biasanya abjuration (pelindung, penangkal, kutukan). Perhatikan itu di kemah Vistani.",
      "Kamu yang membaca perasaan gagak (sedih dan kecewa). Tetap beri ia makan.",
      "Di perjalanan ke kemah dan ke Vallaki kamu di barisan depan. Darkvision-mu penting kalau kita bermalam di jalan."
    ],
    careful: [
      "AC cuma 12. Reckless Attack membuatmu sangat mudah dipukul.",
      "Constitution +0, jadi HP-mu tidak setebal barbarian biasa.",
      "Saat Rage kamu tidak bisa merapal mantra atau menjaga concentration.",
      "Sebagian musuh bisa menangkis (Parry, +2 AC). Doru melakukannya padamu."
    ]
  },

  "dan-garr": {
    asOf: 9,
    stats: "AC 13 · HP 27 · Init +3 · Speed 40 · Ki 4",
    turn: [
      "Action: Attack dengan pukulan (+5, 1d4+3). Lalu bonus action untuk satu pukulan lagi, gratis.",
      "Atau bayar 1 ki untuk Flurry of Blows: dua pukulan sebagai bonus action.",
      "Setiap pukulan Flurry yang kena bisa menjatuhkan, mendorong 15 ft, atau mencegah musuh memakai reaction.",
      "Kalau terkepung: 1 ki untuk Patient Defense (Dodge) atau Step of the Wind (Disengage atau Dash).",
      "Mau menunggu musuh bergerak dulu? Ready action: sebutkan pemicunya. Memakai action dan reaction-mu."
    ],
    abilities: [
      ["Pukulan (Martial Arts)", "+5 untuk kena, 1d4+3 bludgeoning. Pukulan tambahan sebagai bonus action setiap kali kamu Attack."],
      ["Ki (4 poin per istirahat pendek)", "Flurry of Blows, Patient Defense, atau Step of the Wind. Kembali penuh setelah istirahat pendek."],
      ["Open Hand Technique", "Saat Flurry kena: musuh jatuh (save Dex), terdorong 15 ft (save Str), atau tidak bisa reaction. DC-nya 10. Masih rendah, jadi jangan terlalu mengandalkan efek jatuh."],
      ["Deflect Missiles", "Reaction saat kena senjata jarak jauh: kurangi kerusakan 1d10+6. Kalau jadi 0, tangkap dan lempar balik (1 ki). Pas untuk pemanah tanpa daging itu."],
      ["Kecepatan 40 ft", "Paling cepat di party. Kamu yang mengejar, mengintai, atau lari minta tolong."],
      ["Half-Elf", "Darkvision. Advantage melawan charm, dan tidak bisa ditidurkan dengan sihir."],
      ["Light crossbow", "+5, 1d8+3 untuk jarak jauh."],
      ["Slow Fall (baru di level 4)", "Reaction saat jatuh: kurangi kerusakan jatuh sebanyak 5 × level monk (20)."],
      ["Pedang perak Doru", "Short sword perak berukiran \"Donavich, my father\". Monk bisa memakai short sword sebagai senjata monk. Sudah ada di inventory Roll20-mu, tapi belum muncul di daftar serangan: equip dulu sebelum sesi. Perak berguna melawan serigala dan yang lebih besar."]
    ],
    outside: [
      "Intimidation +5. Kamu cocok untuk menekan orang seperti Bildrath.",
      "Acrobatics +5 untuk memanjat, melompat, dan menjaga keseimbangan.",
      "Kamu yang mendengar sesuatu menabrak jendela di sesi 4. Ceritakan ke yang lain."
    ],
    tonight: [
      "Kamu sekarang level 4: HP maksimal 27, ki 4, Slow Fall, dan Wisdom naik jadi 11 (DC Open Hand 10, Perception lebih baik).",
      "Kamu memegang pedang perak Doru. Hati-hati menunjukkannya di depan Ireena.",
      "Tutup telingamu dengan tudung sebelum masuk Vallaki. Di sana \"pointy ears\" adalah hinaan.",
      "Beli bolt kalau ada pedagang di kemah Vistani. Light crossbow-mu masih belum punya bolt.",
      "Di jalan kamu yang mengintai di depan, bersama gagak. Jangan berjaga malam sendirian."
    ],
    careful: [
      "Passive Perception cuma 10. Jangan jaga malam sendirian.",
      "AC 13 dan HP 21. Jangan jadi garis depan terlalu lama.",
      "Ki cuma 4. Simpan satu untuk kabur atau Deflect Missiles.",
      "Light crossbow-mu tidak punya bolt di inventory. Beli di toko Bildrath, atau pakai dart dulu.",
      "Senjata yang belum di-equip di inventory Roll20 tidak muncul saat bertarung. Equip mace-mu sebelum sesi."
    ]
  },

  jayn: {
    asOf: 9,
    stats: "AC 16 · HP belum dicatat (level 4) · Init +5 · Speed 25 · Sneak Attack 2d6",
    turn: [
      "Cari advantage atau pastikan ada teman di sebelah musuh, lalu tusuk atau lempar belati (+7, 1d4+5) untuk Sneak Attack +2d6. Di Roll20, klik serangan dagger finesse yang +7, bukan yang +1.",
      "Kalau belum bergerak: Steady Aim (bonus action) untuk advantage.",
      "Setelah menyerang: Cunning Action untuk Hide, Disengage, atau Dash.",
      "Air suci: basuh dagger-mu sebelum bertarung, seperti melawan Doru. Menyiramkannya langsung ke musuh memakai action (house rule DM), bukan bonus action."
    ],
    abilities: [
      ["Sneak Attack", "Sekali per giliran, +2d6 kalau kamu punya advantage, atau ada teman dalam 5 ft dari target."],
      ["Cunning Action", "Bonus action: Dash, Disengage, atau Hide."],
      ["Fast Hands", "Bonus action: Sleight of Hand, buka kunci atau jinakkan jebakan, atau Use an Object. Melempar air suci ke musuh tetap memakai action menurut house rule DM."],
      ["Steady Aim", "Bonus action, advantage pada serangan berikutnya kalau kamu tidak bergerak giliran ini."],
      ["Second-Story Work", "Memanjat tanpa biaya gerak tambahan, dan melompat lebih jauh."],
      ["Halfling", "Lucky: angka 1 di d20 boleh diulang. Brave: advantage melawan rasa takut. Bisa bersembunyi di balik makhluk yang lebih besar."],
      ["Charlatan: False Identity", "Kamu bisa memalsukan dokumen. Ingat surat jalan dari meja Kolyan."]
    ],
    outside: [
      "Sleight of Hand +7. Kamu yang membuka kunci dan memeriksa jebakan.",
      "Deception +3. Kamu bisa menggertak atau mengalihkan perhatian.",
      "Kamu membawa thieves' tools dan disguise kit. Pakai Fast Hands untuk membuka kunci sebagai bonus action."
    ],
    tonight: [
      "Kamu sekarang level 4. HP maksimal belum dicatat. Feat atau ability score belum dipilih.",
      "Imbalan Bildrath sudah kamu terima: 100 gp. Kamu juga memegang surat dari Henric dan kuncinya.",
      "Ireena menyerangmu dengan short sword (natural 20). Parriwimple yang menahannya. Jangan berbohong lagi padanya; kebohonganmu tadi gagal.",
      "Di Vallaki, datangi toko rivalmu lewat belakang saat tutup dan minta \"the second ledger\". Kunci dari Henric membuka kotak di bawah konter.",
      "Kamu yang menawar harga kuda dan kereta. Lakukan lagi di kemah Vistani.",
      "Belum punya bedroll, waterskin, dan ransum. Beli di kemah Vistani."
    ],
    careful: [
      "HP-mu paling sedikit di party. Tetap di jarak jauh dan jangan jadi sasaran pertama, seperti waktu melawan serigala.",
      "Tidak punya darkvision. Butuh cahaya.",
      "Strength -1. Jangan bergulat atau mendorong.",
      "Melukai diri sendiri tetap kena damage penuh. Di sesi 8 itu membuatmu pingsan satu jam."
    ]
  },

  "cha-garr": {
    asOf: 9,
    stats: "AC 18 · HP belum dicatat (level 4) · Init +0 · Speed 20 · DC mantra 14",
    turn: [
      "Ronde pertama: Spiritual Weapon (bonus action, tanpa concentration), lalu Sacred Flame (action).",
      "Ronde berikutnya: gerakkan Spiritual Weapon untuk menyerang lagi (bonus action), lalu Sacred Flame.",
      "Ada teman tumbang: Healing Word dari jarak 60 ft (bonus action).",
      "Banyak mayat hidup: Turn Undead. Banyak serigala atau hewan: Charm Animals and Plants."
    ],
    abilities: [
      ["Sacred Flame", "Cantrip, 60 ft, save Dex DC 14, 1d8 radiant. Tidak bisa dihalangi perlindungan."],
      ["Spiritual Weapon", "Level 2, bonus action, tanpa concentration. Senjata melayang yang menyerang setiap giliran selama 1 menit (+6, 1d8+4)."],
      ["Healing Word", "Level 1, bonus action, 60 ft. Cara terbaik membangunkan teman yang tumbang."],
      ["Spike Growth", "Level 2, concentration. Area duri radius 20 ft, 2d4 kerusakan per 5 ft yang dilewati. Bagus untuk menutup jalan ke Ireena."],
      ["Barkskin", "Level 2, concentration. AC target minimal 16. Lebih berguna untuk Bromli atau Dan Garr daripada untukmu."],
      ["Channel Divinity (1 kali per istirahat pendek)", "Turn Undead: mayat hidup dalam 30 ft harus save Wis atau lari. Charm Animals and Plants: hewan dan tumbuhan dalam 30 ft menjadi charmed."],
      ["Slot mantra", "Di level 4: 4 slot level 1, 3 slot level 2, dan satu cantrip tambahan (belum dicatat yang mana). Guidance (cantrip) untuk menambah 1d4 ke cek kemampuan teman."]
    ],
    outside: [
      "Speak with Animals (ritual) untuk bicara dengan gagak berbulu biru. Animal Friendship untuk menenangkan hewan.",
      "Medicine +6 dan Insight +4. Passive Perception 14, yang terbaik di party.",
      "Kamu bisa bahasa Infernal. Simpan informasi ini."
    ],
    tonight: [
      "Kamu sekarang level 4: 4 slot level 1, 3 slot level 2, satu cantrip tambahan. HP maksimal belum dicatat. Feat atau ability score belum dipilih.",
      "Desa Barovia tidak punya pendeta lagi. Kamu dan Duff yang bisa membuat air suci: ritual 1 sampai 3 jam, 25 gp dan satu slot level 1 per botol.",
      "Hubunganmu dengan Sylvanus masih terasa dijauhkan. Beri tahu DM kalau rasanya berubah.",
      "Guidance-mu membantu Jayn menawar di Bildrath. Pakai lagi di kemah Vistani.",
      "Speak with Animals sebagai ritual untuk bicara dengan gagak: apa yang ia lihat malam itu, dan kenapa ia sedih?"
    ],
    careful: [
      "Shillelagh hanya bekerja dengan club atau quarterstaff, bukan warhammer.",
      "Speed cuma 20 karena chain mail lebih berat dari kekuatanmu. Kamu lambat.",
      "Spike Growth dan Barkskin sama-sama concentration. Hanya satu yang bisa aktif."
    ]
  }
};
