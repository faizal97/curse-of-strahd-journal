// Everything the page shows lives here. Add a session, NPC or thread by editing this file.
window.CAMPAIGN = {
  title: "Curse of Strahd",
  table: "Meja kita di Roll20",
  // ISO date-time of the next game, or null when it isn't set yet.
  nextSession: "2026-12-10T21:00:00+07:00",

  // Which session each part was last checked against. Run `node check.mjs` after every update:
  // anything older than the latest session in `sessions` is reported as outdated.
  lastUpdate: { session: 9, date: "4 Des 2026" },
  reviewed: { leftOff: 9, nextSteps: 9, teamwork: 9, reminders: 9, threads: 9, quest: 9, party: 9, npcs: 9 },

  leftOff: {
    session: 9,
    text: "Senja jingga, di jalan keluar dari desa Barovia. Ireena akhirnya ikut, dengan bekal dan dua short sword dari Ismark. Parriwimple tinggal di desa. Tujuan pertama kita: kemah Vistani di tepi danau, dua jam jalan kaki.",
    quote: "Setiap malam, kita menunggu pagi."
  },

  quest: {
    name: "Antar Ireena ke Vallaki dan temui Danica",
    from: "Permintaan terakhir Kolyan agar Ireena dibawa ke tempat yang lebih aman. Ireena sekarang ikut bersama kita atas kemauannya sendiri, berkat Parriwimple dan Ismark, walau ia masih belum menyukai kita. Langkah pertama: cari kereta atau kuda di kemah Vistani, lalu ke Vallaki dan temui Danica."
  },

  // What the table could do next, grouped by when. Only uses what we've seen at the table.
  nextSteps: [
    {
      when: "Di kemah Vistani, di tepi danau",
      steps: [
        "Dari desa jalan lurus, ambil kanan di pertigaan, lalu turun ke arah danau. Sekitar dua jam jalan kaki. Berangkat sebelum gelap benar, atau bermalam di jalan dan jaga berdua-dua.",
        "Bilang kita dikirim keluarga Indirovich. Jangan sebut nama Bildrath: mereka mengenalnya, tapi tidak dengan baik.",
        "Perkenalkan Ireena. Ia pemalu dan tidak akan memperkenalkan diri sendiri. Sepakati dulu ceritanya, misalnya kita pengawalnya.",
        "Harga wajar menurut Bildrath: kuda tunggang 150 gp, kuda penarik 100 gp, kereta 200 gp (terpisah). Dua kuda memotong perjalanan seperempat sampai setengahnya. Jalan kaki 8 jam, berkereta 4 jam, cepat 2 jam. Gabungan emas kita sekitar 510 gp.",
        "Vistani pedagang: baik di atas kertas, tapi ikut ke mana uang pergi. Mereka biasanya memakai sihir abjuration (pelindung, penangkal, kutukan). Jangan memancing ribut.",
        "Tanyakan dengan hati-hati soal Arrigal. Orang-orangnya mengawasi toko pedagang perempuan di Vallaki."
      ]
    },
    {
      when: "Di perjalanan",
      steps: [
        "Pedang perak Doru sekarang dipegang Dan Garr. Hati-hati menunjukkannya di depan Ireena: itu pedang teman yang kita bunuh.",
        "Dan Garr tutupi telinganya sebelum masuk Vallaki. \"Pointy ears\" di sana adalah hinaan.",
        "Pilih feat atau tambahan ability score level 4 (rencananya dibahas bersama sebelum sesi). Kata DM, pilihan yang asal-asalan bisa membuat pertarungan jadi berat.",
        "Berkemah sebelum gelap. Serigala di sini tidak gentar pada api."
      ]
    },
    {
      when: "Sesampainya di Vallaki",
      steps: [
        "Temui Danica, sesuai pesan Ismark.",
        "Tagih utang 180 gp dari Henrik van der Voort, pembuat peti mati, lalu serahkan semuanya ke gereja di Vallaki.",
        "Toko pedagang perempuan ada di alun-alun, atas namanya sendiri. Jangan lewat depan. Datang ke belakang saat tutup dan minta \"the second ledger\". Henric yang akan mengerti.",
        "Kunci dari Henric membuka kotak di bawah konter. Isinya apa yang diambil pedagang itu dari keluarga Jayn, dan pembukuan aslinya.",
        "Cari gereja di sana. Desa Barovia sekarang tanpa pendeta; mungkin ada yang bisa dikirim ke sana."
      ]
    }
  ],

  // Who to lean on for what, from everyone's character sheet.
  teamwork: [
    { need: "Melawan mayat hidup", who: "Duff memakai Divine Smite, 3d8 radiant melawan mayat hidup. Satu tebasan ke Doru mencapai 24 damage. Cha Garr memakai Turn Undead dan Sacred Flame. Dua botol air suci terakhir dari desa juga ada pada kita." },
    { need: "Melawan iblis (fiend)", who: "Duff memakai Turn the Faithless untuk mengusir fey dan iblis dalam 30 ft dan membuka wujud aslinya. Divine Smite juga 3d8 melawan iblis." },
    { need: "Melawan serigala dan sejenisnya", who: "Dan Garr membawa pedang perak Doru. Menurut buku pegangan Van Richten yang pernah dibaca Bildrath, serigala dan yang lebih besar membenci perak." },
    { need: "Merasakan yang tak terlihat", who: "Duff memakai Divine Sense: mayat hidup, iblis, celestial, dan tempat yang suci atau dinodai dalam 60 ft." },
    { need: "Ada yang tumbang", who: "Cha Garr memakai Healing Word dari jarak 60 ft sebagai bonus action. Duff memakai Lay on Hands, 20 HP per istirahat panjang di level 4. Tanpa sihir: Medicine DC 10, atau healing kit seperti yang dipakai Jayn untuk Parriwimple." },
    { need: "Membuat air suci", who: "Cha Garr atau Duff. Ritual 1 sampai 3 jam (Religion), 25 gp dan satu slot mantra level 1 per botol, dengan air bersih." },
    { need: "Sneak Attack Jayn", who: "Berdiri di sebelah musuh yang diserang Jayn. Teman dalam 5 ft dari musuh sudah cukup untuk Sneak Attack. Mengapit musuh juga memberi +2 untuk kena (house rule)." },
    { need: "Menjaga Ireena", who: "Duff berdiri di sebelahnya (AC 18, Sentinel). Cha Garr bisa menutup jalan dengan Spike Growth. Ireena sendiri bisa bertarung: ia membawa dua short sword." },
    { need: "Diserang panah dari jauh", who: "Dan Garr bisa menangkis panah dengan Deflect Missiles dan paling cepat mengejar pemanah." },
    { need: "Pintu terkunci atau jebakan", who: "Jayn. Thieves' tools dan Sleight of Hand +7." },
    { need: "Bicara dengan hewan", who: "Cha Garr merapal Speak with Animals sebagai ritual, 10 menit, tanpa memakai slot mantra. Duff juga bisa, tapi memakai slot. Bromli bisa membaca perasaan gagak dengan Animal Handling." },
    { need: "Bertarung dalam gelap", who: "Bromli, Cha Garr, dan Dan Garr punya darkvision. Jayn dan Duff butuh obor." },
    { need: "Bicara dan membujuk", who: "Duff, Persuasion +5, dan Jayn, yang menawar harga kuda di Bildrath. Cha Garr bisa menambah Guidance (+1d4). Yang lain bisa membantu supaya lemparannya dapat advantage." },
    { need: "Pengetahuan sihir", who: "Bromli mengenali sihir para pedagang pengembara (Arcana). Di party kita tidak ada wizard atau sorcerer." }
  ],

  // Things the table tends to forget.
  reminders: [
    "Semua sudah level 4. HP maksimal naik, tapi HP saat ini tidak otomatis penuh. Feat atau ability score belum dipilih.",
    "Ireena ikut, tapi belum menyukai kita. Ia mendengar semuanya di gereja, dan menganggap kita membunuh Doru karena dendam. Ia sempat menyerang Jayn.",
    "Ismark belum tahu dari kita bahwa Father Donavich sudah meninggal. Kita bilang Donavich ingin sendiri dan beristirahat.",
    "Desa Barovia sekarang tanpa pendeta dan tanpa penyembuh. Mulai besok tidak ada lagi yang memberkati pintu-pintu rumah dengan air suci.",
    "Di Barovia, rambut merah dianggap pertanda buruk. Itu sebabnya Ireena tidak punya banyak teman.",
    "Di Vallaki, \"pointy ears\" adalah hinaan. Dan Garr sebaiknya menutup telinganya.",
    "Keluarga von Zarovich menguasai tanah ini, dan Rahadin adalah tangan kanan Lord Strahd. Kata Bildrath: jangan cari masalah dengan mereka.",
    "Seriach (\"the hellhound whisperer\"), Sykane (\"the soul hunger\", di balik cermin), dan Zantras (\"the king's maker\") ada di sekitar ruangan jasad Kolyan. Kita semua terus diawasi dan tidak bisa menyelinap dari mereka. Jangan terima tawaran apa pun dari mereka.",
    "Duff selalu merasa ada yang mengawasinya.",
    "House rule: menyiramkan air suci ke musuh memakai action (improvised attack), bukan bonus action.",
    "House rule: mengapit musuh (flanking) memberi +2 untuk kena.",
    "Divine Smite bukan mantra. Duff boleh memakai Divine Smite dan mantra bonus action seperti Shield of Faith di giliran yang sama.",
    "Naik kereta tidak dihitung sebagai istirahat pendek.",
    "Gagak ikut kita selama diberi makan. Bawa daging atau ransum ekstra.",
    "Serigala di sini tidak gentar pada api, dan pemanah tanpa daging di jarinya masih berkeliaran di hutan."
  ],

  threads: [
    "Siapa pedagang perempuan itu? Ia membuka toko di alun-alun Vallaki atas namanya sendiri, membeli bulu, minyak, tali, dan pemandu Vistani untuk sebuah celah gunung di utara. Jayn mengenalinya sebagai rivalnya.",
    "Apa yang diambil pedagang itu dari keluarga Jayn?",
    "Siapa \"the Kingmaker\" yang diajak bicara pedagang itu setiap malam? Apakah sama dengan Zantras, sang kingmaker?",
    "Siapa Henric, dan kenapa ia menulis \"aku bersamanya, jangan percaya separuh pertama kalimat itu\"?",
    "Siapa Arrigal, dan kenapa orang-orangnya mengawasi toko itu?",
    "Apa yang ada di utara, dan makhluk apa yang menggigit lengan Doru berkali-kali?",
    "Kenapa doa Donavich tidak lagi didengar Lathander, dan kenapa orang-orang yang ia doakan justru bermimpi buruk?",
    "Siapa atau apa yang menjauhkan Sylvanus dari Cha Garr?",
    "Hal apa di masa lalu yang membuat Ireena merasa semua ini juga salahnya?",
    "Siapa Seriach, Sykane, dan Zantras? Mana yang menginginkan jiwa, mana yang menginginkan kepala, dan siapa sang kingmaker?",
    "Siapa yang terus mengawasi Duff, dan apakah ia sama dengan penulis jurnal ini?",
    "Siapa Danica di Vallaki? Apakah ia salah satu dari dua pendeta kuat yang disebut?",
    "Siapa Lord Strahd von Zarovich dan Rahadin, tangan kanannya?",
    "Di mana anak Mary?",
    "Siapa yang mengawasi dari jendela lantai atas rumah burgomaster, dan siapa perempuan yang dilihat gagak berlari ke hutan di barat? Apa yang sebenarnya menabrak jendela di sesi 4?",
    "Surat jalan di meja Kolyan menyebut dua pedagang, \"Lady … de Waite\" dan \"Henrik …\" (ejaan belum pasti), dengan tiga gerobak Vistani ke Vallaki. Apakah mereka pedagang perempuan itu dan Henric?",
    "Siapa sosok tinggi dan bungkuk di kabut saat pemakaman Kolyan?",
    "Siapa anak di balik jendela, dan kenapa ia hanya memanggil Cha Garr untuk mencari papanya?",
    "Apakah yang meminta Bromli membuka pintu malam itu benar-benar Ireena dan Ismark?",
    "Di mana pedang cadangan hadiah dari Kolyan?",
    "Kenapa mayat hidup itu hanya mengincar Kolyan?",
    "Kenapa para wanita Vistani di kedai membenci Ismark?"
  ],

  party: [
    { id: "bromli", short: "Bromli", name: "Bromli \"Never Knock\" Beerhammer", img: "img/bromli.webp", cls: "Dwarf Gunung · Barbarian 4 (Path of the Beast)",
      note: "Si pemabuk yang datang lewat gerbang. Dari keluarga penambang Gold and Hammer Company. Berjaga sendirian di giliran ketiga, mencegah Ireena membuka pintu depan pagi itu. Paham sedikit tentang sihir para pedagang pengembara, dan bisa membaca perasaan gagak.",
      role: "Pemukul utama. Rage dan greataxe. Bisa melihat dalam gelap." },
    { id: "cha-garr", short: "Cha Garr", name: "Cha Garr", img: "img/cha-garr.webp", cls: "Half-Elf · Cleric 4 (Nature Domain)",
      note: "Si ulama yang merasakan sihir tua di batu-batu Barovia. Kakak Dan Garr; mereka baru bertemu lagi di rumah burgomaster. Anak di balik jendela menanyakan papanya, lalu masuk ke tubuhnya. Melihat sosok besar di belakangnya lewat cermin di ruangan jasad Kolyan. Satu-satunya yang membaca kata-kata terakhir Doru. Di gereja Lathander, ia merasakan Sylvanus dijauhkan darinya.",
      role: "Penyembuh dan pengusir mayat hidup. Turn Undead, Healing Word, Spike Growth, bisa bicara dengan hewan." },
    { id: "dan-garr", short: "Dan Garr", name: "Dan Garr", img: "img/dan-garr.webp", cls: "Half-Elf · Monk 4 (Way of the Open Hand)",
      note: "Si biarawan yang seolah sudah berdamai dengan kematian. Adik Cha Garr, dan pernah jadi juru masak tentara (supnya membuat Duff dan Cha Garr keracunan). Mendengar sesuatu menabrak jendela di sesi 4. Tahu sedikit tentang Seriach, Sykane, dan Zantras. Orang yang ditanya Father Donavich soal dosa seorang ayah. Telinganya yang runcing akan jadi masalah di Vallaki, jadi ia mulai menutupnya dengan tudung.",
      role: "Paling cepat (40 ft). Deflect Missiles untuk menangkis panah. Bisa melihat dalam gelap." },
    { id: "jayn", short: "Jayn", name: "Jayn Azza", img: "img/jayn.webp", cls: "Halfling · Rogue 4 (Thief)",
      note: "Si pencuri yang tak percaya siapa pun. Membobol kunci meja Kolyan dan mengantongi tiga garpu perak dari ruang makannya. Membunuh Doru demi imbalan Bildrath, lalu sengaja melukai diri sampai pingsan. Menerima 100 gp dan sepucuk surat setahun lalu dari \"H.\" tentang rivalnya. Ireena menyerangnya; Parriwimple yang menahan pedangnya.",
      role: "Kunci, jebakan, menyelinap. Sneak Attack. Butuh cahaya, tidak punya darkvision." },
    { id: "duff", short: "Duff", name: "Duff Tareezy", img: "img/duff.webp", cls: "Human · Paladin 4 (Oath of the Ancients)",
      note: "Paladin Evergreen Dawn. Bergabung saat makan malam di rumah burgomaster (sesi 4), dan bicara dengan gagak lewat Speak with Animals. Divine Sense-nya menemukan tiga nama di ruangan jasad Kolyan, dan sejak itu ia selalu merasa diawasi. Hampir tumbang melawan Doru, lalu membalas dengan Divine Smite 24 damage. Dewanya dewa baru di bawah panteon Selûne, dewi bulan dari Feywild.",
      role: "Pelindung Ireena. AC 18, Sentinel, Divine Smite, Lay on Hands, Turn the Faithless." }
  ],

  sessions: [
    {
      n: 1, date: "17 Sep 2026", title: "Ke Dalam Kabut", lang: "id",
      text: `Mereka datang melewati gerbang saat senja, empat orang, seperti biasanya mereka datang, tanpa tahu apa-apa.

Tembok itu telah berdiri sejak sebelum aku bisa menghitung tahun, dan di tengahnya ada gerbang yang hanya terbuka bagi mereka yang sudah diklaim oleh kabut. Dua patung mengapitnya, kini tanpa kepala, wajah mereka sudah lama diambil oleh tangan-tangan yang tak ingin kusebut namanya. Gerbang itu berderit terbuka dengan sendirinya saat para pengembara mendekat, seperti biasanya. Ia tidak menunggu diminta.

Seorang pemabuk yang mengayunkan senjata seolah masih berutang pada kedai yang ia tinggalkan. Seorang biarawan yang bergerak seolah sudah berdamai dengan kematian. Seorang pencuri yang tak memercayai apa pun, mengikuti perintah bosnya. Dan seorang ulama, satu-satunya di antara mereka yang merasakannya, sihir tua yang tertanam di setiap batu tempat ini, meski ia tak bisa menjelaskan apa yang diinginkan sihir itu darinya.

Mereka menyusuri Jalan Tua Svalich tanpa tahu hutan di sekitar mereka sengaja menjadi sunyi. Tak ada burung. Tak ada serangga. Tak ada yang hidup di sini yang bersuara kecuali ia ingin ditemukan, dan serigala-serigala itu belum ingin ditemukan. Mereka mencium bau darah di angin dan tetap berjalan. Aku pasti sudah berhenti.

Di tepi hutan, serigala-serigala itu berhenti berpura-pura. Seekor alfa dan kawanannya menutup lingkaran sebelum rombongan itu selesai berbalik. Pertarungan berlangsung lebih lama dari seharusnya. Si pencuri tumbang lebih dulu, seperti yang kecil-kecil selalu begitu, dan sesaat kukira kabut akan mendapat empat nama baru sebelum pagi.

Lalu sebatang anak panah datang dari kegelapan, dan yang mereka sebut Kolyan melangkah keluar dari pepohonan seolah hutan itu sendiri memutuskan belum selesai dengan mereka. Api menyusul para pemanahnya, dan serigala-serigala itu tampak tak terganggu.

Para pengembara hidup untuk melihat desa. Entah itu belas kasihan, atau sekadar jalan yang lebih panjang menuju akhir yang sama.

Aku akan terus mengawasi.`,
      original: `They came through the gate at dusk, four of them, the way they always come, unknowing.

The wall has stood since before I could count the years, and at its center the gate that only opens for those the mists have already claimed. Two statues flank it, headless now, their faces long since taken by hands I do not care to name. The gate groaned open on its own as the travelers approached, as it always does. It does not wait to be asked.

A drunkard swinging like he still owed something to the tavern he left behind. A monk who moved like he'd already made peace with dying. A thief who trusted nothing, follows the order of her boss. And a cleric, the only one among them who felt it, the old magic pressed into every stone of this place, though he could not have said what it wanted from him.

They walked the Old Svalich Road not knowing the forest had gone quiet around them on purpose. No birds. No insects. Nothing that lives here makes a sound unless it wants to be found, and the wolves did not want to be found, not yet. They smelled the blood on the wind and kept walking anyway. I would have stopped walking.

At the tree line the wolves stopped pretending. An alpha and its pack closed the circle before the party had finished turning around. The fight went longer than it should have. The thief went down first, the way the small ones always seem to, and for a moment I thought the mist would have four more names by morning.

Then the arrow came from the dark, and the one they call Kolyan stepped out of the trees like the forest itself had decided it wasn't finished with them yet. Fire followed his archers, and the wolves seems unbothered.

The travelers live to see the village. Whether that is mercy, or simply a longer road to the same end

I will keep watching.`
    },
    {
      n: 2, date: "27 Sep 2026", title: "Hujan Panah", lang: "id",
      text: `Mereka keluar dari hutan masih bernapas, sesuatu yang tak kuduga.

Serigala-serigala itu mengepung mereka di tepi hutan, jumlahnya jauh lebih banyak dari yang seharusnya dihadapi empat pengembara sendirian, dan sempat kupikir aku akan menambah nama baru ke daftar kabut malam itu juga. Lalu seorang pria menunggang keluar dari kegelapan di tanahnya sendiri seolah memiliki setiap akar dan batu di sana, Kolyan Indirovich, memanggil orang-orang yang tak kusangka masih ia miliki, dan rombongan itu berlari menuju desa dengan pasukannya melindungi punggung mereka. Sesuatu dengan busur dan tak bersisa daging di jarinya menembakkan anak panah ke arah mereka yang kabur menuju desa. Anak buah Kolyan menahan sebagian besar panah itu supaya para pengembara tak perlu menahannya sendiri.

Desa itu sudah kalah saat mereka tiba, dan aku menyaksikan keempatnya memilih tinggal dan ikut kalah bersama desa itu daripada terus berlari. Yang mereka panggil Jane berlari sendiri menuju gereja mencari air suci, sementara yang lain bertahan di garis pertahanan yang tersisa. Semua itu menghabiskan anak buah Kolyan. Dan menghabiskan Kolyan sendiri. Aku menyaksikan mayat hidup mengatupkan gigi mereka padanya, dan aku menyaksikan anak-anaknya menyaksikan itu terjadi, seorang putra dan seorang putri berdiri cukup dekat untuk melihat ayah mereka berhenti menjadi ayah mereka. Begitu tubuhnya diam, makhluk-makhluk yang membunuhnya berbalik dan berjalan kembali ke hutan, seolah mereka memang hanya menginginkan dirinya.

Tak ada lagi tanah di Barovia yang cukup lunak untuk mengubur yang hilang malam itu, jadi mereka membakarnya, satu api demi satu api untuk orang-orang yang dulu punya nama. Kolyan tidak mereka bakar. Mereka membawanya ke dalam hutan, yang memberitahuku bahwa masih ada yang di desa itu ingat bagaimana adat lama seharusnya dijalankan, bahkan sekarang.`
    },
    {
      n: 3, date: "1 Okt 2026", title: "Kesedihan, Kebahagiaan, Ketamakan", lang: "id",
      text: `Kesedihan desa Barovia menanti mereka yang baru saja berjuang mempertahankan tempat yang bahkan bukan rumah. Kondisi rumah-rumah hancur digerus oleh waktu, makhluk bercakar, dan keangkuhan penduduk akan keyakinannya menjaga satu-satunya harta. Perlahan langkah derap kaki terdengar dari desa yang berasal dari pria tua bernama Bildrath Canthemir dan Sepupunya Parriwimple, mereka bertujuan mengambil sisa-sisa dari yang tergeletak hasil pertarungan yang baru saja terjadi. konfrontasi party membuahkan kesimpulan bahwa bildrath adalah bajingan tak berperasaan yang mementingkan dirinya sendiri

Memilih untuk mencari anak lemah itu, Ismark ternyata melepaskan kesedihannya ditemani beberapa Ale dan Mead di Tavern Blood of the Vine. Saat memasuki tavern party disambut hangat bersama alunan cerita dan aroma manis oleh tiga wanita vistani Alenka, Mirabel, dan Sorvia. Bercerita mengenai kebencian mereka terhadap Ismark dan Bildrath.

Ditengah kisah canda tawa yang diberikan vistani terdapat ismark yang sedang berduka, meminta party untuk mengentaskan permintaan Ayahnya.

Semakin malam, semakin larut, party memutuskan untuk bergegas tidur dirumah Burgomaster, sembari berharap Kolyan tidak bangkit kembali`
    },
    {
      n: 4, date: "9 Okt 2026", title: "Burung di jendela", lang: "id", fromTable: true,
      text: `Jurnal tidak mencatat sesi ini. Ini ditulis dari rekaman stream salah satu pemain dan ingatan meja kita. Rekamannya terputus sebelum sesi selesai.

Ismark membawa kita masuk ke rumah burgomaster. Semua jendelanya dipalang: yang di luar tidak bisa masuk, dan yang di dalam tidak bisa keluar. Kita boleh makan dan tidur di lantai dua. Ismark sendiri akan tidur di samping jasad ayahnya.

Kita memeriksa jasad Kolyan di peti yang terbuka. Ia memakai pakaian bangsawan berwarna biru, ada bekas gigitan di lehernya, dan ada bekas tangan berdarah di peti, salah satunya milik Ismark. Jasadnya masih jasad manusia biasa, tapi ada sisa sihir samar di sekitarnya.

Di ruang makan, Jayn menemukan peralatan makan perak untuk enam orang, enam piala, kain linen, dan sepucuk surat bersegel di dekat gelas anggur. Tiga garpu perak diam-diam masuk ke kantongnya. Di dapur ada pintu tingkap dengan gembok sederhana.

Dan Garr mengambil alih masakan Ireena. Katanya dulu ia memasak di tentara, tapi tangannya teriris dan supnya keruh. Duff tiba dan diperkenalkan kepada Ismark saat makan malam. Cha Garr memukul meja: dulu dialah yang selalu memasak untuk orang tua mereka. Ternyata Cha Garr dan Dan Garr kakak-beradik yang baru bertemu lagi setelah bertahun-tahun. Duff dan Cha Garr keracunan sup itu: −2 untuk semua cek dan saving throw selama 24 jam. Ismark pergi dengan marah. Kata Ireena, ia sebenarnya marah pada dirinya sendiri. Jayn yang menenangkan suasana.

Ireena menunjukkan denah rumah. Kita tidur di kamar Ismark. Ireena mengunci pintu depan (Ismark memegang kuncinya) dan meminta kita tetap di dalam. Kita membagi giliran jaga. Jayn dan Dan Garr sempat merencanakan menyelinap ke toko Bildrath untuk mencari ramuan.

Sekitar jam sembilan malam, seekor gagak berkaok di atap. Duff merapal Speak with Animals. Gagak itu bilang ia berbeda dari yang lain. Ia datang untuk daging, menunjuk ke arah mayat-mayat di pintu masuk desa, dan merasa ingin hinggap di rumah ini. Sepertinya ia tidak punya tuan. Ia meminta kita memberikan daging keesokan paginya kepada gagak berbulu biru.

Malamnya, Dan Garr mendengar sesuatu menabrak jendela, sepertinya burung. Saat dicek, tidak ada apa-apa. Dan Garr langsung tidur tanpa menyelidikinya.`
    },
    {
      n: 5, date: "15 Okt 2026", title: "Tengah Malam yang Panjang", lang: "id",
      text: `Giliran jaga pertama berlalu dengan tenang. Terlalu tenang.

Di giliran jaga kedua, Ca Gar, Jayn, dan Duft (baru tiba, seorang paladin yang terikat Sumpah Para Leluhur) menyelinap ke ruang kerja Kolyan. Di belakang mereka, Duft melihat sosok kecil di luar jendela, seorang anak di tempat yang mustahil bagi anak mana pun untuk berdiri. Ia melangkah keluar dan menutup pintu. Ca Gar dan Jayn membobol kunci meja Kolyan dan menemukan apa yang disembunyikan burgomaster tua itu, termasuk sepucuk surat jalan berisi nama-nama yang dikenali salah satu dari mereka.

Saat mereka menggeledah rak-rak, anak itu melayang naik di balik kaca. Ia tidak menatap yang lain. Ia menatap Ca Gar dan menanyakan papanya.

Di akhir giliran jaga itu, lilin-lilin di sepanjang lorong atas mulai berkedip satu per satu, seolah ada seseorang yang berjalan melewatinya. Rombongan itu pun tidur.

Bromli mengambil giliran jaga ketiga sendirian. Ireena turun dari tangga dan bicara padanya. Lalu Ismark juga. Keduanya meminta hal yang sama: "Buka pintunya."`,
      original: `The first watch passed quietly. Too quietly.

On the second watch, Ca Gar, Jayn, and Duft (newly arrived, a paladin sworn to the Oath of the Ancients) slipped into Kolyan's study. Behind them, Duft saw a small figure outside the window, a child where no child could stand. He stepped out and shut the door. Ca Gar and Jayn picked the lock on Kolyan's desk and found what the old burgomaster had hidden, including a writ of passage with names on it that someone in the room recognized.

While they searched the shelves, the child floated up outside the glass. It didn't look at the others. It looked at Ca Gar and asked for its papa.

At the end of the watch, the candles along the upstairs hall began to flicker one by one, as if someone were walking past them. The party went to sleep.

Bromli took the third watch alone. Ireena came down the stairs and talked to him. Then Ismark did. Both of them asked for the same thing: "Open the door."`
    },
    {
      n: 6, date: "22 Okt 2026", title: "Pagi Setelah Malam Panjang", lang: "id", fromTable: true,
      text: `Jurnal tidak mencatat sesi ini. Ini ditulis dari rekaman stream salah satu pemain dan ingatan meja kita.

Yang menepuk pundak Bromli ternyata Ireena. Ia berterima kasih karena Bromli menemaninya sampai pagi, lalu mencoba membuka pintu depan. Bromli mencegahnya dan menutupnya kembali. Ireena naik ke atas dan membangunkan kita semua. Malam itu dihitung sebagai istirahat panjang.

Cha Garr ambruk dan menunjuk Jayn. Jayn mengarang alasan soal memberinya air. Ireena tampak curiga, tapi diam saja.

Di ruangan tempat jasad Kolyan dibaringkan, Cha Garr melihat lewat cermin sesosok besar berdiri di belakangnya. Divine Sense Duff menunjukkan semua yang hadir manusia. Kolyan hanya terasa seperti mayat hidup di sekitar lukanya, Cha Garr terasa samar seperti iblis atau mayat hidup, dan ada sisa mayat hidup di jendela-jendela. Duff juga menangkap tiga nama: Seriach, "the hellhound whisperer", Sykane, "the soul hunger", dan Zantras, "the king's maker". Kata DM, makhluk apa mereka belum diketahui. Menurut Dan Garr, satu dari mereka menginginkan jiwa, satu menginginkan kepala, dan satu adalah kingmaker. Mereka berasal dari domain yang sama tapi saling bermusuhan. Kita semua, termasuk Ismark dan Ireena, terus diawasi dan tidak bisa menyelinap dari ketiganya. Menghubungi mereka butuh mantra tingkat tinggi dan 500 gp. Sejak saat itu Duff selalu merasa ada yang mengawasinya.

Ismark biasa memakai pedang keluarga Indirovich. Di raknya ada dua tempat pedang, dan satunya kosong: pedang cadangan hadiah dari ayah mereka. Ireena bertarung dengan rapier miliknya sendiri, yang ia pakai sejak kecil. Ia memakai simbol Morninglord karena diminta ayahnya, dan marah karena disuruh pergi.

Ismark menyuruh kita ke Vallaki atau Krezk. Di masing-masing ada pendeta yang kuat, dan nama pendeta Vallaki ada di surat yang ditemukan Jayn. Di Vallaki kita harus menemui Danika Martikov, dari keluarga pembuat anggur. Menurut peta di meja Kolyan, Vallaki sekitar 5 jam dari desa, Krezk sekitar 14 jam. Kita memutuskan membawa Ireena ke sana, walau dalam hatinya ia tidak ingin pergi. Ismark tidak mau menulis surat ke Bildrath supaya kita dapat barang gratis, karena Bildrath tidak suka padanya. Untuk senjata, katanya, belilah dengan uang yang ia berikan kemarin, dan mintalah air suci di gereja.

Sekitar jam enam pagi, Ismark membuka pintu depan, menghapus jejak kaki yang mengarah ke rumah, lalu berkeliling desa. Desa aman.

Duff memberi makan gagak dan bicara dengannya lagi. Gagak berbulu biru itu bilang seseorang mengawasi dari jendela lantai atas, dan ia pernah melihat seorang perempuan atau gadis berlari ke hutan di barat, entah berminggu-minggu atau berbulan-bulan lalu. Tujuh sampai sembilan gagak akan ikut kita dengan bayaran satu ransum. Kita menitipkan pencarian anak Mary, warga desa yang menangis semalaman.

Toko Bildrath baru buka jam delapan, jadi dua orang yang ke sana pulang dengan tangan kosong. Empat lainnya pergi ke gereja di atas bukit bersama Ireena. Di pemakaman hanya bangsawan yang dikubur: ada makam keluarga Indirovich, makam keluarga Cantemir (keluarga Bildrath), cincin kawin, dan sebilah longsword berkarat. Pemakaman terakhir terjadi setahun lalu. Sebelum peti ditutup, sebotol air suci ditekankan ke luka di leher Kolyan, berjaga-jaga kalau ia bangkit.

Father Donavich memakamkan Kolyan tanpa merapal mantra apa pun. Dalam doanya ia berjanji menjaga Ismark dan Ireena. Ia tampak sangat kelelahan dan mengaku sudah dua minggu tidak tidur. Cha Garr sadar, dua minggu itu sama dengan lamanya anak Mary menghilang. Setelah pemakaman, Donavich hendak meminta sesuatu dari kita. Di tengah kabut, berdiri sesosok tinggi dan bungkuk.

Di akhir sesi kita sepakat surat jalan dari meja Kolyan tertinggal di rumah burgomaster.`
    },
    {
      n: 7, date: "", title: "Tawaran Bildrath", lang: "id", fromTable: true,
      text: `Jurnal belum menulis sesi ini, dan tidak ada rekamannya. Ini yang diingat meja kita.

Kita mampir ke toko Bildrath. Bildrath menawarkan uang kalau kita mau membunuh Doru, putra Father Donavich. Father Donavich sendiri meminta kita membantu anaknya.

Kita pergi ke gereja di atas bukit, turun ke ruang bawah tanahnya, dan bertarung dengan Doru di sana. Besar imbalan yang dijanjikan Bildrath belum dicatat.`
    },
    {
      n: 8, date: "26 Nov 2026", title: "Satu Dentang Lonceng", lang: "id", fromTable: true,
      text: `Jurnal belum menulis sesi ini. Ini ditulis dari rekaman sesi.

Pertarungan di ruang bawah tanah gereja berlanjut. Dalam satu giliran, cakar dan gigitan Doru (satu di antaranya kritis) membuat HP Duff tinggal 3 dari 25. Cha Garr menyembuhkannya dengan Healing Word sampai 11.

Hanya Cha Garr yang melihat bibir Doru bergerak. Pita suaranya sudah rusak, tapi mulutnya membentuk tiga kata: stop, please, father.

Jayn menyelinap ke sisi Doru, menusuk kakinya dengan Sneak Attack, lalu mundur dengan Cunning Action. Duff menebas dengan longsword dan Divine Smite, 24 damage radiant, lalu memasang Shield of Faith pada dirinya. Doru berhasil menghindari Sacred Flame Cha Garr. Cakar dan gigitannya berikutnya hanya mengenai baju zirah Duff, meninggalkan cairan hitam dari ludahnya. Di atas, Father Donavich berlari ke tengah gereja dan menutup pintu depan. Dan Garr mencoba memancing Doru, tapi Doru hanya menatapnya jijik. Bromli menebas dengan greataxe dari posisi mengapit.

Terakhir, Jayn, dengan dua dagger yang sudah dibasuh air suci, menusuk mata dan leher Doru. Doru mati. Jayn memilih membunuhnya, bukan membuatnya pingsan, demi imbalan dari Bildrath.

Darah Doru berwarna cokelat dan berbau amis, bukan busuk seperti mayat hidup yang kita lawan sebelumnya. Dari lehernya jatuh sebuah kalung: simbol suci Lathander, dewa yang disembah ayahnya, dengan tali sutra mahal yang sudah usang karena sering digenggam. Di dalamnya ada gambar Doru bersama Father Donavich, dengan gereja di belakang mereka. Gayanya sama dengan gambar-gambar di rumah Ismark: Ireena yang menggambarnya.

Jayn sengaja melukai dirinya sendiri supaya kita bisa bilang kita diserang. Lukanya terlalu dalam, dan ia pingsan. Ia akan sadar sendiri dalam satu jam.

Cha Garr memeriksa jasad Doru. Tubuhnya masih segar, beda dengan mayat hidup yang busuk sebelumnya, walau keduanya sama-sama mayat hidup. Yang terjadi padanya biologis, bukan sihir. Lengannya penuh bekas gigitan, dari pergelangan sampai beberapa senti ke atas. Dari lehernya Cha Garr menarik sepotong kulit moose, sedikit yang sempat ia makan. Cha Garr juga merasakan gereja ini tidak lagi dinodai, tapi juga tidak diberkati. Lathander seolah hanya melihat dari jauh. Dan Father Donavich belum pernah merapal satu mantra pun.

Di atas, Donavich duduk di samping altar, menghadap pintu yang tertutup. Kita membaringkan Jayn di bangku. Donavich berdoa dua kali kepada Lathander agar Jayn disembuhkan, dan dua kali tidak terjadi apa-apa. Cha Garr mengajaknya berdoa bersama dengan doa Sylvanus, dan Healing Word-nya bekerja. Tapi hubungannya dengan Sylvanus terasa tipis, seperti harus melewati banyak terowongan untuk sampai. Rasanya sama dengan saat ia melihat cermin: dewanya seperti dijauhkan darinya.

Kita mengembalikan kalung itu. Air mata Donavich membersihkan darah hitam di kalungnya. Lalu ia mengaku. Setahun lalu ia membiarkan Doru pergi ke utara bersama beberapa anak muda desa, ikut pemberontakan yang dibawa seorang pedagang. Mereka disergap makhluk malam dan semuanya mati. Hanya Doru yang pulang, dan Donavich menyembunyikannya di ruang bawah tanah. Ia bertanya pada Dan Garr: kalau Tuhan menawarkan dosa orang tua atau anakmu dipindahkan kepadamu, apa yang akan kamu lakukan? Dan Garr menjawab bahwa ini bukan salahnya, tapi salah makhluk-makhluk di tempat yang Doru datangi.

Lalu kita semua melihat sebuah penglihatan. Doru kecil bermain di sawah yang sekarang sudah mati, bersama Ireena dan Parriwimple yang sudah besar sejak kecil, sementara Donavich, yang waktu itu masih kurus, mengawasi dari jauh. Ireena menggambar di tengah sawah. Mereka tumbuh dewasa. Lalu Doru setahun lalu: desa ini tidak pernah maju, sawah mati, hutan tidak memberi apa-apa, kita tidak bisa dibandingkan dengan Krezk, kita harus melakukan sesuatu yang besar. Kolyan menahan Ireena agar tidak ikut. Ismark mencoba menghentikan Doru. Donavich tidak sanggup melarang anaknya. Seorang pedagang perempuan, ditemani orang Vistani dan seorang pelayan laki-laki, berangkat bersama Doru ke utara. Jayn mengenalinya sebagai rivalnya. Doru tersenyum lebar, tapi kecewa karena Ireena tidak ikut.

Donavich bercerita bahwa semuanya memburuk sejak istrinya meninggal. Doa-doanya tidak lagi bekerja, dan orang-orang yang ia doakan justru bermimpi buruk. Keputusasaannya berubah jadi marah: kenapa bukan Kolyan, Ismark, atau Bildrath? Cha Garr dan yang lain mencoba menenangkannya, mengajaknya beristirahat dan bersama-sama melawan kegelapan di desa ini. Bujukan kita (16, butuh 18) tidak cukup.

Ia menawarkan sekantong 100 gp, uang donasi warga Barovia saat mereka masih percaya pada gereja. Kita menolak dan memintanya menyimpan uang itu untuk membangun Barovia saat cahaya datang. Donavich bilang ia tahu apa yang kita lakukan di bawah, dan menghormatinya. Kalau kita mau melaporkannya pada Ismark, ia akan menerima, tapi ia berharap kita tidak melakukannya. Lalu ia meminta kita pergi.

Saat Cha Garr membuka pintu depan, Ireena berdiri di sana. Ia sudah mendengar semuanya. Ia menangis, menyebut nama Doru, minta maaf, lalu lari ke arah desa. Donavich tersenyum pada kita, senyum perpisahan.

Sekitar lima menit kemudian, kira-kira tengah hari, kita tiba di depan toko Bildrath. Lonceng gereja berdentang satu kali, terdengar ke seluruh desa. Father Donavich menggantung dirinya dengan tali sutra di mekanisme lonceng. Tali itu sudah tersedia di sudut gereja, dan kita bisa saja melihatnya.

Kata DM, membunuh Doru adalah pilihan besar yang akan berdampak ke cerita nanti, begitu juga kematian Donavich. Bildrath akan senang mendengar kabar ini, dan bisa memberi kita imbalan dan informasi. Ireena adalah teman Doru. Ia sekarang marah pada kita, walau belum tentu menyalahkan kita sepenuhnya.`
    },
    {
      n: 9, date: "3 Des 2026", title: "Meninggalkan Desa Barovia", lang: "id", fromTable: true,
      text: `Jurnal belum menulis sesi ini. Ini ditulis dari rekaman sesi.

Sekitar setengah dua siang, kita semua masuk ke toko Bildrath. Ia sedang membereskan barang dan tersenyum lebar melihat kita. Jayn menagih janjinya, dan Bildrath langsung menyerahkan sekantong 100 gp. Tapi ia sempat mendengar lonceng gereja berdentang satu kali.

Kita memberitahunya bahwa Father Donavich mengakhiri hidupnya. Gelas di tangan Bildrath jatuh. Tangannya gemetar, bibirnya bergetar, matanya merah. Ia hanya meminta anaknya, katanya, bukan ayahnya. Kenapa kita tidak menahannya, mengikatnya, atau membujuknya? Kita menjelaskan bahwa Doru menyerang kita habis-habisan, dan bahwa kita tidak tahu seberapa dalam kesedihan Donavich. Kata DM, Bildrath tidak kehilangan seorang pendeta. Ia kehilangan seorang teman, orang yang selalu ia datangi saat punya masalah.

Lalu Bildrath bercerita. Doru pulang sekitar tiga bulan lalu, lusuh dan penuh luka, langsung ke gereja, dan Donavich menerimanya. Bildrath tahu itu bukan manusia lagi: Doru menabrak tembok dan tetap segar. Ia tidak pernah membicarakannya dengan Donavich, karena Donavich pasti akan memohon, bahkan bersujud, dan Bildrath tidak akan tega. Ia menjarah barang orang mati di malam hari supaya punya alasan berpatroli di depan gereja, memastikan Doru tidak lepas. Ia sengaja membuat Donavich dan Ismark membencinya, supaya kalau suatu hari mereka menemukan Doru, kesalahan bisa dialihkan kepadanya. Semua itu sia-sia sekarang. Ia berjanji akan menjaga supaya warga desa tidak menyalahkan kita, dan meminta kita bilang tidak pernah turun ke ruang bawah tanah gereja.

Siapa yang membawa Doru ke utara? Beberapa pedagang, kata Bildrath, ditemani orang Vistani. Vistani memang suka menemani orang asing.

Imbalan Bildrath bukan hanya uang. Ia mengeluarkan short sword perak yang dijatuhkan Doru. Ia menyimpannya karena masih berharap Doru kembali seperti dulu. Bentuknya rumit, dan di bilahnya ada ukiran kecil: Donavich, my father. Taksirannya sekitar 110 gp. Bildrath pernah membaca buku pegangan Van Richten waktu kecil: serigala, dan yang lebih besar dari serigala, membenci perak.

Bildrath juga memberi tahu kita bahwa di Barovia rambut merah dianggap pertanda buruk. Orang tua yang kolot akan meludah untuk menolak sial. Itu sebabnya Ireena tidak punya banyak teman. Kepada Dan Garr ia menyarankan menutup telinga. Vallaki bukan kota yang menerima hal baru, dan di sana "pointy ears" adalah hinaan, dipakai untuk seseorang yang dikucilkan di bagian timur kota, dan untuk Rahadin, tangan kanan Lord Strahd von Zarovich. Keluarga von Zarovich menguasai tanah ini. Jangan cari masalah dengan mereka. Dan Garr menarik tudungnya. Soal jasad Doru dan Donavich, Bildrath akan mengurusnya.

Duff bertanya-tanya apakah Bildrath benar-benar tulus. Ia membaca wajahnya: sedih, dan marah, tapi pada dirinya sendiri, sambil berusaha tetap terlihat profesional.

Lalu Bildrath mengeluarkan tiga botol air suci. Satu langsung ia siramkan ke leher Duff, bekas gigitan Doru. Dua lainnya adalah yang terakhir di desa ini, setara dengan nyawa 180 warganya, dan ia memberikannya kepada kita. Air suci bukan untuk diminum. Donavich butuh sekitar tiga jam untuk membuat satu botol, dan setiap pagi ia memercikkannya ke pintu-pintu rumah. Mulai besok tidak ada lagi yang melakukannya. Bildrath tidak mau menyentuhnya: tangannya terlalu penuh dosa, katanya, airnya akan menghitam.

Ada satu lagi. Setahun lalu seseorang menitipkan surat untuk Jayn kepada Bildrath, dengan 20 gp sebagai uang tutup mulut. Pengirimnya Henric, salah satu yang membawa Doru ke utara bersama pedagang perempuan itu dan banyak orang Vistani, di antaranya Arrigal. Isi suratnya: pedagang itu membuka toko di alun-alun Vallaki atas namanya sendiri. Henric memegang pembukuannya, dan belakangan uangnya mengalir ke utara: bulu, minyak, tali, dan pemandu Vistani untuk sebuah celah gunung. Setiap malam pedagang itu bicara dengan sesuatu yang ia sebut "the Kingmaker". Henric tidak yakin pedagang itu tahu bahwa sesuatu itu menjawab. Orang-orang Arrigal mengawasi tokonya: jangan datang lewat depan, datang ke belakang saat tutup dan minta "the second ledger". Kunci yang ia titipkan membuka kotak di bawah konter, berisi apa yang diambil pedagang itu dari keluarga Jayn dan pembukuan yang asli. Tiga wanita di kedai itu juga Vistani, seperti yang dulu diceritakan Sorvia kepada Bromli.

Soal kendaraan ke Vallaki: satu-satunya kuda di desa milik Ismark. Sekitar dua jam jalan kaki dari desa, lurus lalu ambil kanan di pertigaan dan turun ke arah danau, ada kemah Vistani. Mereka baik di atas kertas, tapi pedagang sejati: baiknya tergantung ke mana uang pergi. Jayn, dibantu Guidance Cha Garr, membujuk Bildrath menyebut harga wajar: kuda tunggang 150 gp, kuda penarik 100 gp, dan kereta 200 gp. Dua kuda memotong perjalanan seperempat sampai setengahnya. Jangan sebut nama Bildrath di sana. Bilang saja kita dikirim keluarga Indirovich, dan perkenalkan Ireena, karena ia pemalu. Bromli mengingat dari perjalanannya bahwa pedagang pengembara seperti itu biasanya memakai sihir abjuration: pelindung, penangkal, dan kutukan.

Terakhir, Bildrath memberi kita surat utang 180 gp atas nama Henrik van der Voort, pembuat peti mati di Vallaki, yang berutang alat, paku, dan upah kepadanya. Tagih uangnya dan serahkan ke gereja di Vallaki. Ini Henrik yang lain, bukan pengirim surat.

Kita juga bertanya soal kata-kata terakhir Doru. Menurut Bildrath, Doru mungkin ingin ayahnya berhenti menjaganya dan berhenti tersiksa. Atau berhenti menjadi pendeta, sesuatu yang dari dulu tidak disukai Doru, apalagi warga desa sudah tidak percaya pada Tuhan.

Kita mengajak Parriwimple menemui Ireena. Ia melirik Bildrath minta izin, lalu ikut sambil membawa setangkai mawar merah. Saat pintu toko tertutup di belakang kita, terdengar Bildrath memukul meja dan gelas-gelas pecah. Ia mengumpat. Ia sudah berjanji pada Donavich untuk menjaga Doru, bahkan rela jadi orang jahat supaya Doru mau ikut dengannya dan belajar berdagang. Sekarang anaknya mati, ayahnya juga. Bagaimana ia minta maaf pada istri Donavich di alam sana? Lalu ia menangis di balik konter, menatap semua barang jarahannya.

Di depan rumahnya, Ireena menggedor pintu dan menampar Ismark: kenapa abangnya memanggil orang-orang seperti kita? Ismark memeluknya. Parriwimple berlari menghampiri dengan mawarnya, dan Ireena memeluknya sambil menangis. Ismark melihat kita, tidak marah, hanya bingung.

Jayn mencoba menjelaskan: Doru mati di tangannya, tapi untuk membela diri, dan ia pingsan sebelum semuanya selesai. Kebohongannya tidak berhasil. Ireena membentak dalam bahasa Inggris: you killed him out of spite. Ia baru pulang dari makam ayahnya dan ingin berterima kasih pada Donavich, lalu mendengar semua pembicaraan kita di gereja. Doru tetap temannya, teman Parriwimple, dan anak Donavich yang selama ini menjaganya. Kita setan, katanya. Duff dan Dan Garr menjelaskan urutan kejadiannya: Donavich meminta tolong, Doru langsung menyerang Duff sampai berdarah, dan kita membela diri. Bujukan kita (18) berhasil, tapi yang luluh Ismark, bukan Ireena.

Ireena menghunus short sword dan menyerang Jayn. Natural 20, 16 damage. Parriwimple memakai reaksinya dan menahan ujung pedang itu dengan tangannya. Tangannya tertusuk. Sambil menahan sakit ia memeluk Ireena dan menurunkan pedangnya: jangan jahat sama mereka, mereka sudah baik sama Paman Bildrath, orang baik kan disayang Tuhan. Duff dan Jayn melihat mata Ireena (Insight 17): marahnya lebih kepada dirinya sendiri. Ia merasa semua ini juga salahnya, karena sesuatu di masa lalu.

Ismark bilang ia sudah bisa menebak. Setiap malam dan pagi ia berjaga, dan kadang mendengar suara Doru samar-samar. Tapi sebagai kepala desa ia tidak akan mendobrak gereja. Kita melakukan apa yang tidak sanggup dilakukan Donavich. All of you did well, katanya. Ia ingin menjenguk Donavich. Kita tidak memberitahunya bahwa Donavich sudah meninggal. Kita bilang Donavich ingin sendiri dan butuh istirahat, dan Ismark setuju membiarkannya.

Jayn membalut tangan Parriwimple dengan healing kit. Parriwimple berterima kasih, lalu dengan polosnya mengusap air mata Ireena dengan mawar itu. Gagak berbulu biru hinggap di bahu salah satu dari kita. Bromli membaca perasaannya: kecewa dan sedih.

Ismark tidak bisa menemani kita ke kemah Vistani; ia harus tetap di desa. Kepada Ireena ia berkata: benci perbuatannya, jangan benci orangnya. Mereka tetap orang yang menyelamatkan kita. Pergilah, belajar dari mereka, dan serahkan desa ini pada abang dan Father Donavich. Parriwimple menambahkan bahwa kita orang baik. Paman Bildrath yang biasanya marah-marah tadi sampai ingin minum gara-gara kita.

Ireena, masih menangis, meminta Parriwimple tinggal dan menjaga desa bersama Doru. Ia akan mengirim surat dari Vallaki. Ismark mengemas bekal untuknya: explorer's pack, pakaian bagus untuk menghadapi kaum bangsawan, dan dua short sword. Ireena memutuskan ikut. Kita menitipkan salam untuk Father Donavich, dan pergi dari desa di bawah langit senja yang jingga.

Penutup dari DM, yang tidak diketahui karakter kita: keesokan paginya Ismark sadar Donavich tidak berdoa dan tidak memercikkan air suci. Bildrath, yang tidak tidur semalaman, sengaja mengajaknya ribut supaya ia tidak masuk gereja. Tapi Ismark masuk, menemukan Donavich tergantung, dan menurunkannya dengan Feather Fall hingga terbaring di atas altar. Bildrath memilih menanggung semua kesalahan. Ia meminta Ismark menjarah tokonya dan membagikan isinya kepada warga sebagai hukuman. Ia dirajam, tapi selamat, dan hatinya sedikit lebih lega. Bildrath ternyata mencintai istri Donavich. Sekarang benteng terakhir desa itu hanya mereka berdua, tanpa pendeta dan tanpa penyembuh. Parriwimple duduk sendirian di sawah, memegang simbol suci Morninglord di tangan kiri dan mawar kesukaan Ireena di tangan kanan, membayangkan teman-temannya masih bermain di sisinya.

Dengan ini babak desa Barovia selesai. Kita kehilangan dua nyawa hari ini, tapi menyelamatkan 180 lainnya. Semua naik ke level 4. Kata DM: fajar yang kita kejar akan selalu didahului malam.`
    }
  ],

  npcs: [
    { name: "Kolyan Indirovich", role: "Burgomaster desa Barovia", status: "dead", fate: "Gugur mempertahankan desa, sesi 2. Dimakamkan di gereja di atas bukit, sesi 6.", img: "img/kolyan.png",
      text: "Ayah Ismark dan Ireena. Ahli pedang dan panah yang setia pada Dewa Morninglord. Ia menyelamatkan kita dari kepungan serigala, lalu gugur mempertahankan desa. Ia meminta agar Ireena dibawa ke tempat yang lebih aman. Pedangnya pusaka keluarga dari kakek buyut, ditempa di Krezk. Ia dimakamkan tanpa mantra atau berkat, dengan sebotol air suci di luka lehernya, dan sesuatu tampaknya tertarik pada jasadnya." },
    { name: "Ireena Kolyana", role: "Putri Kolyan", img: "img/ireena.webp",
      text: "Adik Ismark. Ia menyaksikan ayahnya mati dan tetap berdiri tegak. Lebih suka pedangnya sendiri, yang ia pakai sejak kecil. Teman masa kecil Doru, dan ia yang menggambar Doru bersama ayahnya. Mendengar semuanya dari balik pintu gereja. Menyerang Jayn dengan short sword (natural 20), tapi Parriwimple menahannya. Marahnya lebih pada dirinya sendiri. Akhirnya ikut kita ke Vallaki, membawa dua short sword dan bekal dari Ismark. Umurnya 23. Rambut merahnya dianggap pertanda buruk di Barovia." },
    { name: "Ismark Kolyanovich", role: "Putra Kolyan, kini kepala keluarga", img: "img/ismark.webp",
      text: "Melucu untuk menutupi rasa takutnya. Bukan petarung terbaik, tapi rela melakukan apa saja demi Ireena. Biasa memakai pedang keluarga Indirovich. Warga menjulukinya \"the lesser\". Berjanji membayar 300 gp untuk membawa Ireena pergi: 150 di muka, 150 dari Ireena setibanya di tujuan. Masih berutang 10 gp judi kepada Bildrath. Menyuruh kita menemui Danica di Vallaki. Sudah menduga soal Doru dan tidak menyalahkan kita. Melepas Ireena pergi bersama kita, tapi tetap tinggal menjaga desa. Satu-satunya kuda di desa miliknya." },
    { name: "Father Donavich", role: "Pendeta Lathander di gereja di atas bukit", status: "dead", fate: "Menggantung diri di tali lonceng gerejanya, sesi 8.", img: "img/donavich.png", token: true,
      text: "Ayah Doru. Menyembunyikan Doru di ruang bawah tanah gereja setelah anaknya pulang dari utara, dan meminta kita membantu anaknya. Doanya tidak lagi didengar, dan ia tidak pernah merapal mantra. Mengaku membiarkan Doru pergi, menolak bujukan kita, dan menawarkan 100 gp donasi warga yang kita tolak. Meminta kita tidak melaporkannya pada Ismark. Dulu setiap pagi memercikkan air suci ke pintu-pintu rumah warga." },
    { name: "Doru", role: "Putra Father Donavich", status: "dead", img: "img/doru.webp", placeholder: true, fate: "Dibunuh Jayn di ruang bawah tanah gereja, sesi 8.",
      text: "Teman masa kecil Ireena dan Parriwimple. Setahun lalu pergi ke utara bersama anak-anak muda desa, ikut pemberontakan yang dibawa seorang pedagang. Hanya ia yang pulang, sebagai mayat hidup yang tubuhnya masih segar, dengan banyak bekas gigitan di lengan. Pulang sekitar tiga bulan sebelum kita datang. Kata terakhirnya, tanpa suara: stop, please, father. Pedang peraknya, berukiran \"Donavich, my father\", sekarang dipegang Dan Garr." },
    { name: "Danika Martikov", role: "Di Vallaki, belum kita temui",
      text: "Ditulis juga Danica. Dari keluarga pembuat anggur di Vallaki. Ismark menyuruh kita menemuinya. Belum diketahui apa hubungannya dengan pendeta kuat di Vallaki." },
    { name: "Mary", role: "Warga desa Barovia", img: "img/mary.webp", placeholder: true,
      text: "Menangis semalaman karena putrinya, Gertruda (17 atau 18 tahun), hilang sejak dua minggu lalu. Kita menitipkan pencarian anaknya pada gagak." },
    { name: "Gagak", role: "Teman perjalanan kita", img: "img/gagak.webp", placeholder: true, credit: "Foto: Rhododendrites, Wikimedia Commons, CC BY-SA 4.0",
      text: "Bicara dengan Duff lewat Speak with Animals di sesi 4. Merasa berbeda dari gagak lain dan tidak punya tuan. Melihat seseorang mengawasi dari jendela lantai atas rumah burgomaster, dan seorang perempuan berlari ke hutan di barat. Tujuh sampai sembilan gagak ikut kita, dengan bayaran satu ransum." },
    { name: "Seriach, Sykane, dan Zantras", role: "Tiga kehadiran yang ditangkap Divine Sense",
      text: "Ditemukan di ruangan jasad Kolyan. Julukan dari DM: Seriach \"the hellhound whisperer\", Sykane \"the soul hunger\" (di balik cermin), Zantras \"the king's maker\". Makhluk apa mereka belum diketahui. Kita terus diawasi dan tidak bisa menyelinap dari mereka. Menghubungi mereka butuh mantra tingkat tinggi dan 500 gp. Satu menginginkan jiwa, satu menginginkan kepala, satu adalah kingmaker. Berasal dari domain yang sama tapi saling bermusuhan." },
    { name: "Pedagang perempuan", role: "Rival Jayn, belum kita temui di Barovia",
      text: "Muncul dalam penglihatan di gereja. Ditemani orang Vistani dan seorang pelayan laki-laki, ia membawa Doru dan anak-anak muda desa ke utara setahun lalu. Menurut surat Henric, ia sekarang membuka toko di alun-alun Vallaki atas namanya sendiri, membeli perbekalan untuk celah gunung di utara, dan setiap malam bicara dengan \"the Kingmaker\". Ia mengambil sesuatu dari keluarga Jayn. Namanya belum dicatat." },
    { name: "Henric", img: "img/henric-letter.webp", credit: "Gambar: surat Henric, handout dari DM di sesi 9.", role: "Pemegang buku pedagang perempuan, di Vallaki",
      text: "Mengirim surat kepada Jayn lewat Bildrath setahun lalu, ditandatangani \"H.\". Ikut membawa Doru ke utara. Katanya ia bersama pedagang itu, tapi jangan percaya separuh pertama kalimat itu. Datangi tokonya lewat belakang saat tutup dan minta \"the second ledger\"." },
    { name: "Arrigal", role: "Orang Vistani, belum kita temui",
      text: "Ikut rombongan yang membawa Doru ke utara. Menurut Henric, orang-orangnya mengawasi toko pedagang perempuan di Vallaki." },
    { name: "Henrik van der Voort", img: "img/henrik.webp", placeholder: true, credit: "Ilustrasi Curse of Strahd (Wizards of the Coast), dari Ravenloft Wiki.", role: "Pembuat peti mati di Vallaki, belum kita temui",
      text: "Berutang 180 gp kepada Bildrath untuk alat, paku, dan upah. Kita diminta menagihnya dan menyerahkan uangnya ke gereja di Vallaki. Bukan Henric yang menulis surat." },
    { name: "Strahd von Zarovich dan Rahadin", img: "img/rahadin.webp", placeholder: true, credit: "Gambar: Rahadin. Ilustrasi Wizards of the Coast, dari Ravenloft Wiki.", role: "Penguasa tanah ini dan tangan kanannya, belum kita temui",
      text: "Disebut Bildrath. Keluarga von Zarovich menguasai Barovia, dan Rahadin adalah tangan kanan Lord Strahd. Di Vallaki, Rahadin juga disebut \"pointy ears\". Kata Bildrath: jangan cari masalah dengan mereka." },
    { name: "Bildrath Cantemir", role: "Pemilik toko", img: "img/bildrath.webp",
      text: "Pemilik toko serba ada di desa, mengisi dagangannya dengan barang dari mayat. Baginya, yang hidup berhak mengambil apa pun yang ditinggalkan orang mati. Licik dalam tawar-menawar dan meraup untung dari kepanikan warga. Membayar 100 gp untuk kematian Doru, lalu memberi kita pedang perak Doru, dua botol air suci terakhir di desa, surat dari Henric, dan surat utang Henrik van der Voort. Ternyata selama ini ia berjaga di depan gereja supaya Doru tidak lepas, dan sengaja dibenci supaya kesalahan jatuh padanya. Hancur mendengar kematian Donavich, sahabatnya." },
    { name: "Parriwimple", role: "Sepupu Bildrath", img: "img/parriwimple.webp",
      text: "Besar, kuat, dan pendiam. Baru bergerak kalau disuruh, dan menuruti Bildrath nyaris tanpa bertanya, sering tanpa tahu alasannya. Teman bermain Doru dan Ireena sejak kecil. Menahan pedang Ireena dengan tangannya supaya Jayn tidak terluka, dan membujuknya ikut kita. Belum mengerti bahwa Doru sudah tiada. Tinggal di desa." },
    { name: "Alenka", role: "Vistani, Blood of the Vine", img: "img/alenka.webp",
      text: "Salah satu dari tiga wanita Vistani yang menyambut kita di kedai dengan cerita dan aroma manis. Tidak suka pada Ismark maupun Bildrath. Menurut Sorvia, mereka keluarga pedagang Vistani yang memiliki kedai ini, dan kemah keluarga mereka ada di tepi danau di luar desa." },
    { name: "Mirabel", role: "Vistani, Blood of the Vine", img: "img/mirabel.webp",
      text: "Yang kedua dari tiga wanita itu, umurnya 40. Sambutan yang sama hangatnya, dendam yang sama pada Ismark dan Bildrath." },
    { name: "Sorvia", role: "Vistani, Blood of the Vine", img: "img/sorvia.webp",
      text: "Yang ketiga, umurnya 31. Ia yang menjawab pertanyaan Bromli: bagi orang Vistani, satu cerita dibayar dengan satu cerita. Kenapa mereka membenci putra Burgomaster masih belum diketahui." },
    { name: "Arik", role: "Pelayan bar di Blood of the Vine",
      text: "Menyajikan anggur dan menyewakan kamar di kedai, masing-masing 1 gp. Satu kamar muat tiga sampai empat orang." }
  ]
};
