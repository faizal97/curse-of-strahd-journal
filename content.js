// Everything the page shows lives here. Add a session, NPC or thread by editing this file.
window.CAMPAIGN = {
  title: "Curse of Strahd",
  table: "Meja kita di Roll20",
  // ISO date-time of the next game, or null when it isn't set yet.
  nextSession: "2026-12-03T21:00:00+07:00",

  // Which session each part was last checked against. Run `node check.mjs` after every update:
  // anything older than the latest session in `sessions` is reported as outdated.
  lastUpdate: { session: 8, date: "26 Nov 2026" },
  reviewed: { leftOff: 8, nextSteps: 8, teamwork: 8, reminders: 8, threads: 8, quest: 8, party: 8, npcs: 8 },

  leftOff: {
    session: 8,
    text: "Tengah hari, di depan toko Bildrath. Doru sudah mati di tangan Jayn. Ireena mendengar semuanya dan lari sambil menangis. Lalu lonceng gereja berdentang satu kali: Father Donavich menggantung dirinya di tali lonceng.",
    quote: "Satu dentang, satu jiwa."
  },

  quest: {
    name: "Antar Ireena ke Vallaki dan temui Danica",
    from: "Permintaan terakhir Kolyan agar Ireena dibawa ke tempat yang lebih aman. Ismark menyuruh kita menemui Danica di Vallaki, sekitar 14 jam jalan kaki. Setelah kematian Doru dan Donavich, Ireena marah pada kita, jadi kita perlu bicara dengannya dulu."
  },

  // What the table could do next, grouped by when. Only uses what we've seen at the table.
  nextSteps: [
    {
      when: "Di awal sesi berikutnya, di depan toko Bildrath",
      steps: [
        "Pastikan Jayn aman. Ia pingsan sekitar satu jam. Medicine DC 10 bisa membangunkannya lebih cepat. Siapa yang membawanya dari gereja belum dicatat.",
        "Ambil imbalan dari Bildrath untuk Doru. Tanya juga apa yang ia tahu tentang pedagang perempuan yang membawa Doru ke utara, dan apa yang ada di sana.",
        "Putuskan bersama: apakah kita memberi tahu Ismark soal Doru dan Donavich, dan siapa yang bicara. Donavich meminta kita tidak melaporkannya, tapi ia sudah meninggal.",
        "Kembali ke gereja: turunkan jasad Donavich, dan putuskan apa yang dilakukan dengan jasad Doru di ruang bawah tanah."
      ]
    },
    {
      when: "Soal Ireena",
      steps: [
        "Cari Ireena. Ia teman Doru sejak kecil dan mendengar semuanya dari balik pintu. Dengarkan dulu, jangan membela diri.",
        "Gambar di kalung Doru dibuat oleh Ireena. Kalung itu masih ada di gereja bersama Donavich. Pertimbangkan untuk memberikannya kepada Ireena.",
        "Jayn sebaiknya tidak ikut bicara dulu. Ireena tahu siapa yang membunuh Doru.",
        "Baru setelah itu bicara soal Vallaki. Ia sejak awal tidak ingin pergi, dan sekarang alasannya bertambah."
      ]
    },
    {
      when: "Sebelum berangkat ke Vallaki",
      steps: [
        "Istirahat dulu. Duff tinggal 11 dari 25 HP, Jayn pingsan, dan slot mantra Duff dan Cha Garr sudah terpakai.",
        "Temui Mary: nama anaknya, ciri-cirinya, dan sejak kapan hilang, supaya gagak tahu apa yang dicari.",
        "Baca surat jalan dari meja Kolyan bersama-sama, dan catat siapa yang menyimpannya.",
        "Tanya Dan Garr: dari Seriach, Sykane, dan Zantras, siapa yang menginginkan jiwa, siapa yang menginginkan kepala, dan siapa sang kingmaker?",
        "Belanja di toko Bildrath, sekarang ia di pihak kita: ransum (juga untuk Ireena dan gagak), bedroll dan waterskin untuk Jayn, bolt untuk Dan Garr, minyak lampu. Tanyakan kuda atau gerobak.",
        "Berangkat sepagi mungkin. 14 jam jalan kaki berarti setidaknya satu malam di jalan. Berkemah sebelum gelap, jaga malam berdua-dua."
      ]
    }
  ],

  // Who to lean on for what, from everyone's character sheet.
  teamwork: [
    { need: "Melawan mayat hidup", who: "Duff memakai Divine Smite, 3d8 radiant melawan mayat hidup. Satu tebasan ke Doru mencapai 24 damage. Cha Garr memakai Turn Undead dan Sacred Flame." },
    { need: "Melawan iblis (fiend)", who: "Duff memakai Turn the Faithless untuk mengusir fey dan iblis dalam 30 ft dan membuka wujud aslinya. Divine Smite juga 3d8 melawan iblis." },
    { need: "Merasakan yang tak terlihat", who: "Duff memakai Divine Sense: mayat hidup, iblis, celestial, dan tempat yang suci atau dinodai dalam 60 ft." },
    { need: "Ada yang tumbang", who: "Cha Garr memakai Healing Word dari jarak 60 ft sebagai bonus action. Duff memakai Lay on Hands, 15 HP per istirahat panjang. Tanpa sihir: Medicine DC 10." },
    { need: "Sneak Attack Jayn", who: "Berdiri di sebelah musuh yang diserang Jayn. Teman dalam 5 ft dari musuh sudah cukup untuk Sneak Attack. Mengapit musuh juga memberi +2 untuk kena (house rule)." },
    { need: "Menjaga Ireena", who: "Duff berdiri di sebelahnya (AC 18, Sentinel). Cha Garr bisa menutup jalan dengan Spike Growth." },
    { need: "Diserang panah dari jauh", who: "Dan Garr bisa menangkis panah dengan Deflect Missiles dan paling cepat mengejar pemanah." },
    { need: "Pintu terkunci atau jebakan", who: "Jayn. Thieves' tools dan Sleight of Hand +7." },
    { need: "Bicara dengan gagak", who: "Cha Garr merapal Speak with Animals sebagai ritual, 10 menit, tanpa memakai slot mantra. Duff juga bisa, tapi memakai slot." },
    { need: "Bertarung dalam gelap", who: "Bromli, Cha Garr, dan Dan Garr punya darkvision. Jayn dan Duff butuh obor." },
    { need: "Bicara dan membujuk", who: "Duff, Persuasion +5. Cha Garr bisa menambah Guidance (+1d4). Yang lain bisa membantu supaya lemparannya dapat advantage." },
    { need: "Belanja di toko Bildrath", who: "Gabungan emas kita sekitar 410 gp menurut sheet: Bromli 130, Duff 110, Dan Garr 100, Jayn 60, Cha Garr 10. Imbalan untuk Doru belum diambil." }
  ],

  // Things the table tends to forget.
  reminders: [
    "Doru sudah mati, dibunuh Jayn. Father Donavich menggantung diri setelahnya. Kata DM, keduanya akan berdampak ke cerita nanti.",
    "Ireena teman Doru sejak kecil, dan ia mendengar semuanya. Ia marah pada kita, walau belum tentu menyalahkan kita sepenuhnya.",
    "Bildrath sekarang di pihak kita. Ia bisa memberi imbalan dan informasi.",
    "Belum ada istirahat panjang sejak pagi. Duff 11 dari 25 HP, Jayn pingsan sampai sekitar satu jam lagi.",
    "Hubungan Cha Garr dengan Sylvanus terasa tipis, seperti dijauhkan. Rasanya sama dengan saat ia melihat cermin.",
    "Gereja tidak lagi dinodai, tapi juga tidak diberkati. Lathander hanya melihat dari jauh.",
    "Seriach (hellhound), Sykane (di balik cermin), dan Zantras ada di sekitar ruangan jasad Kolyan. Satu menginginkan jiwa, satu menginginkan kepala, satu adalah kingmaker. Jangan terima tawaran apa pun dari mereka.",
    "Duff selalu merasa ada yang mengawasinya.",
    "House rule: menyiramkan air suci ke musuh memakai action (improvised attack), bukan bonus action.",
    "House rule: mengapit musuh (flanking) memberi +2 untuk kena.",
    "Divine Smite bukan mantra. Duff boleh memakai Divine Smite dan mantra bonus action seperti Shield of Faith di giliran yang sama.",
    "Gagak ikut kita selama diberi makan. Bawa daging atau ransum ekstra.",
    "Vallaki 14 jam jalan kaki. Kita pasti bermalam di jalan.",
    "Serigala di sini tidak gentar pada api, dan pemanah tanpa daging di jarinya masih berkeliaran di hutan."
  ],

  threads: [
    "Siapa pedagang perempuan yang membawa Doru dan anak-anak muda desa ke utara? Jayn mengenalinya sebagai rivalnya.",
    "Apa yang ada di utara, dan makhluk apa yang menggigit lengan Doru berkali-kali?",
    "Apa maksud kata-kata terakhir Doru: stop, please, father?",
    "Kenapa doa Donavich tidak lagi didengar Lathander, dan kenapa orang-orang yang ia doakan justru bermimpi buruk?",
    "Siapa atau apa yang menjauhkan Sylvanus dari Cha Garr?",
    "Bagaimana sikap Ireena pada kita sekarang? Apakah ia masih mau ke Vallaki?",
    "Apakah kita memberi tahu Ismark tentang Doru dan Donavich?",
    "Apa imbalan dan informasi yang akan diberikan Bildrath?",
    "Siapa Seriach, Sykane, dan Zantras? Mana yang menginginkan jiwa, mana yang menginginkan kepala, dan siapa sang kingmaker?",
    "Siapa yang terus mengawasi Duff, dan apakah ia sama dengan penulis jurnal ini?",
    "Siapa Danica di Vallaki? Apakah ia salah satu dari dua pendeta kuat yang disebut?",
    "Di mana anak Mary?",
    "Apa yang dilihat gagak malam itu, dan apa yang sebenarnya menabrak jendela di sesi 4?",
    "Apa isi surat jalan dari meja Kolyan, siapa yang menyimpannya, dan nama siapa yang dikenali salah satu dari kita?",
    "Siapa anak di balik jendela, dan kenapa ia hanya memanggil Cha Garr untuk mencari papanya?",
    "Apakah yang meminta Bromli membuka pintu malam itu benar-benar Ireena dan Ismark?",
    "Di mana pedang cadangan hadiah dari Kolyan?",
    "Kenapa mayat hidup itu hanya mengincar Kolyan?",
    "Kenapa para wanita Vistani membenci Ismark?"
  ],

  party: [
    { id: "bromli", short: "Bromli", name: "Bromli \"Never Knock\" Beerhammer", img: "img/bromli.webp", cls: "Dwarf Gunung · Barbarian 3 (Path of the Beast)",
      note: "Si pemabuk yang datang lewat gerbang. Dari keluarga penambang Gold and Hammer Company. Berjaga sendirian di giliran ketiga, mencegah Ireena membuka pintu depan pagi itu.",
      role: "Pemukul utama. Rage dan greataxe. Bisa melihat dalam gelap." },
    { id: "cha-garr", short: "Cha Garr", name: "Cha Garr", img: "img/cha-garr.webp", cls: "Half-Elf · Cleric 3 (Nature Domain)",
      note: "Si ulama yang merasakan sihir tua di batu-batu Barovia. Anak di balik jendela hanya bicara padanya. Melihat sosok besar di belakangnya lewat cermin di ruangan jasad Kolyan. Satu-satunya yang membaca kata-kata terakhir Doru. Di gereja Lathander, ia merasakan Sylvanus dijauhkan darinya.",
      role: "Penyembuh dan pengusir mayat hidup. Turn Undead, Healing Word, Spike Growth, bisa bicara dengan hewan." },
    { id: "dan-garr", short: "Dan Garr", name: "Dan Garr", img: "img/dan-garr.webp", cls: "Half-Elf · Monk 3 (Way of the Open Hand)",
      note: "Si biarawan yang seolah sudah berdamai dengan kematian. Mendengar sesuatu menabrak jendela di sesi 4. Tahu sedikit tentang Seriach, Sykane, dan Zantras. Orang yang ditanya Father Donavich soal dosa seorang ayah.",
      role: "Paling cepat (40 ft). Deflect Missiles untuk menangkis panah. Bisa melihat dalam gelap." },
    { id: "jayn", short: "Jayn", name: "Jayn Azza", img: "img/jayn.webp", cls: "Halfling · Rogue 3 (Thief)",
      note: "Si pencuri yang tak percaya siapa pun. Membobol kunci meja Kolyan. Membunuh Doru demi imbalan Bildrath, lalu sengaja melukai diri sampai pingsan.",
      role: "Kunci, jebakan, menyelinap. Sneak Attack. Butuh cahaya, tidak punya darkvision." },
    { id: "duff", short: "Duff", name: "Duff Tareezy", img: "img/duff.webp", cls: "Human · Paladin 3 (Oath of the Ancients)",
      note: "Paladin Evergreen Dawn. Bergabung di malam panjang itu. Divine Sense-nya menemukan tiga nama di ruangan jasad Kolyan, dan sejak itu ia selalu merasa diawasi. Hampir tumbang melawan Doru, lalu membalas dengan Divine Smite 24 damage.",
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
      n: 3, date: "30 Sep 2026", title: "Kesedihan, Kebahagiaan, Ketamakan", lang: "id",
      text: `Kesedihan desa Barovia menanti mereka yang baru saja berjuang mempertahankan tempat yang bahkan bukan rumah. Kondisi rumah-rumah hancur digerus oleh waktu, makhluk bercakar, dan keangkuhan penduduk akan keyakinannya menjaga satu-satunya harta. Perlahan langkah derap kaki terdengar dari desa yang berasal dari pria tua bernama Bildrath Canthemir dan Sepupunya Parriwimple, mereka bertujuan mengambil sisa-sisa dari yang tergeletak hasil pertarungan yang baru saja terjadi. konfrontasi party membuahkan kesimpulan bahwa bildrath adalah bajingan tak berperasaan yang mementingkan dirinya sendiri

Memilih untuk mencari anak lemah itu, Ismark ternyata melepaskan kesedihannya ditemani beberapa Ale dan Mead di Tavern Blood of the Vine. Saat memasuki tavern party disambut hangat bersama alunan cerita dan aroma manis oleh tiga wanita vistani Alenka, Mirabel, dan Sorvia. Bercerita mengenai kebencian mereka terhadap Ismark dan Bildrath.

Ditengah kisah canda tawa yang diberikan vistani terdapat ismark yang sedang berduka, meminta party untuk mengentaskan permintaan Ayahnya.

Semakin malam, semakin larut, party memutuskan untuk bergegas tidur dirumah Burgomaster, sembari berharap Kolyan tidak bangkit kembali`
    },
    {
      n: 4, date: "", title: "Burung di jendela", lang: "id", fromTable: true,
      text: `Jurnal tidak mencatat sesi ini. Ini yang diingat meja kita.

Kita bertemu seekor gagak. Ia meminta kita memberikan daging keesokan paginya kepada gagak berbulu biru.

Malamnya, Dan Garr mendengar sesuatu menabrak jendela, sepertinya burung. Saat dicek, tidak ada apa-apa. Dan Garr langsung tidur tanpa menyelidikinya.`
    },
    {
      n: 5, date: "17 Okt 2026", title: "Tengah Malam yang Panjang", lang: "id",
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
      text: `Jurnal belum menulis sesi ini. Ini yang diingat meja kita.

Yang menepuk pundak Bromli ternyata Ireena. Ia berterima kasih karena Bromli menemaninya sampai pagi, lalu mencoba membuka pintu depan. Bromli mencegahnya dan menutupnya kembali. Ireena naik ke atas dan membangunkan kita semua. Malam itu dihitung sebagai istirahat panjang.

Ismark biasa memakai pedang keluarga Indirovich. Ada satu pedang lagi, pedang cadangan hadiah dari ayah mereka. Ireena lebih suka pedangnya sendiri, yang ia pakai sejak kecil.

Di ruangan tempat jasad Kolyan dibaringkan, Cha Garr melihat lewat cermin sesosok besar berdiri di belakangnya. Divine Sense Duff menangkap tiga nama: Seriach, seekor hellhound, Sykane di balik cermin, dan Zantras. Menurut Dan Garr, satu dari mereka menginginkan jiwa, satu menginginkan kepala, dan satu adalah kingmaker. Mereka berasal dari domain yang sama tapi saling bermusuhan. Sejak saat itu Duff selalu merasa ada yang mengawasinya.

Kita mendengar ada dua pendeta kuat, satu di Vallaki dan satu di Krezk (ejaan belum pasti). Ismark menyuruh kita menemui seseorang bernama Danica di Vallaki, sekitar 14 jam jalan kaki. Kita memutuskan membawa Ireena ke sana, walau dalam hatinya ia tidak ingin pergi.

Duff memberi makan gagak. Gagak itu melihat sesuatu malam itu, tapi tidak melihat burung apa pun menabrak jendela. Kita menitipkan pencarian anak Mary, warga desa yang menangis semalaman. Gagak itu akan menemani kita selama diberi makan.

Duff, Cha Garr, dan Ireena pergi ke gereja di atas bukit. Father Donavich memakamkan Kolyan tanpa merapal mantra apa pun. Ia tampak sangat kelelahan dan mengaku sudah dua minggu tidak tidur. Setelah pemakaman, ia hendak meminta sesuatu dari kita.`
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
    }
  ],

  npcs: [
    { name: "Kolyan Indirovich", role: "Burgomaster desa Barovia", status: "dead", fate: "Gugur mempertahankan desa, sesi 2. Dimakamkan di gereja di atas bukit, sesi 6.", img: "img/kolyan.png",
      text: "Ayah Ismark dan Ireena. Ahli pedang dan panah yang setia pada Dewa Morninglord. Ia menyelamatkan kita dari kepungan serigala, lalu gugur mempertahankan desa. Ia meminta agar Ireena dibawa ke tempat yang lebih aman. Ia dimakamkan tanpa mantra atau berkat, dan sesuatu tampaknya tertarik pada jasadnya." },
    { name: "Ireena Kolyana", role: "Putri Kolyan", img: "img/ireena.webp",
      text: "Adik Ismark. Ia menyaksikan ayahnya mati dan tetap berdiri tegak. Lebih suka pedangnya sendiri, yang ia pakai sejak kecil. Teman masa kecil Doru, dan ia yang menggambar Doru bersama ayahnya. Mendengar semuanya dari balik pintu gereja, lalu lari sambil menangis. Sekarang marah pada kita. Akan kita antar ke Vallaki, walau dalam hatinya ia tidak ingin pergi." },
    { name: "Ismark Kolyanovich", role: "Putra Kolyan, kini kepala keluarga", img: "img/ismark.webp",
      text: "Melucu untuk menutupi rasa takutnya. Bukan petarung terbaik, tapi rela melakukan apa saja demi Ireena. Biasa memakai pedang keluarga Indirovich. Menyuruh kita menemui Danica di Vallaki, dan ingin memeriksa keadaan desa." },
    { name: "Father Donavich", role: "Pendeta Lathander di gereja di atas bukit", status: "dead", fate: "Menggantung diri di tali lonceng gerejanya, sesi 8.", img: "img/donavich.png", token: true,
      text: "Ayah Doru. Menyembunyikan Doru di ruang bawah tanah gereja setelah anaknya pulang dari utara, dan meminta kita membantu anaknya. Doanya tidak lagi didengar, dan ia tidak pernah merapal mantra. Mengaku membiarkan Doru pergi, menolak bujukan kita, dan menawarkan 100 gp donasi warga yang kita tolak. Meminta kita tidak melaporkannya pada Ismark." },
    { name: "Doru", role: "Putra Father Donavich", status: "dead", img: "img/doru.webp", placeholder: true, fate: "Dibunuh Jayn di ruang bawah tanah gereja, sesi 8.",
      text: "Teman masa kecil Ireena dan Parriwimple. Setahun lalu pergi ke utara bersama anak-anak muda desa, ikut pemberontakan yang dibawa seorang pedagang. Hanya ia yang pulang, sebagai mayat hidup yang tubuhnya masih segar, dengan banyak bekas gigitan di lengan. Kata terakhirnya, tanpa suara: stop, please, father." },
    { name: "Danica", role: "Di Vallaki, belum kita temui",
      text: "Ismark menyuruh kita menemuinya di Vallaki. Belum diketahui siapa dia, dan apakah dia salah satu dari dua pendeta kuat yang disebut." },
    { name: "Mary", role: "Warga desa Barovia", img: "img/mary.webp", placeholder: true,
      text: "Menangis semalaman karena anaknya hilang. Kita menitipkan pencarian anaknya pada gagak." },
    { name: "Gagak", role: "Teman perjalanan kita", img: "img/gagak.webp", placeholder: true, credit: "Foto: Rhododendrites, Wikimedia Commons, CC BY-SA 4.0",
      text: "Meminta daging untuk gagak berbulu biru di sesi 4. Sekarang ikut bersama kita selama diberi makan. Melihat sesuatu malam itu, tapi bukan burung yang menabrak jendela." },
    { name: "Seriach, Sykane, dan Zantras", role: "Tiga kehadiran yang ditangkap Divine Sense",
      text: "Ditemukan di ruangan jasad Kolyan. Seriach adalah hellhound, Sykane berada di balik cermin. Satu menginginkan jiwa, satu menginginkan kepala, satu adalah kingmaker. Berasal dari domain yang sama tapi saling bermusuhan." },
    { name: "Pedagang perempuan", role: "Rival Jayn, belum kita temui di Barovia",
      text: "Muncul dalam penglihatan di gereja. Ditemani orang Vistani dan seorang pelayan laki-laki, ia membawa Doru dan anak-anak muda desa ke utara setahun lalu. Namanya belum dicatat." },
    { name: "Bildrath Cantemir", role: "Pemilik toko", img: "img/bildrath.webp",
      text: "Pemilik toko serba ada di desa, mengisi dagangannya dengan barang dari mayat. Baginya, yang hidup berhak mengambil apa pun yang ditinggalkan orang mati. Licik dalam tawar-menawar dan meraup untung dari kepanikan warga. Membayar kita untuk membunuh Doru. Sekarang di pihak kita, dan bisa memberi imbalan dan informasi." },
    { name: "Parriwimple", role: "Sepupu Bildrath", img: "img/parriwimple.webp",
      text: "Besar, kuat, dan pendiam. Baru bergerak kalau disuruh, dan menuruti Bildrath nyaris tanpa bertanya, sering tanpa tahu alasannya. Teman bermain Doru dan Ireena sejak kecil." },
    { name: "Alenka", role: "Vistani, Blood of the Vine", img: "img/alenka.webp",
      text: "Salah satu dari tiga wanita yang menyambut kita di kedai dengan cerita dan aroma manis. Tidak suka pada Ismark maupun Bildrath." },
    { name: "Mirabel", role: "Vistani, Blood of the Vine", img: "img/mirabel.webp",
      text: "Yang kedua dari tiga wanita itu. Sambutan yang sama hangatnya, dendam yang sama pada Ismark dan Bildrath." },
    { name: "Sorvia", role: "Vistani, Blood of the Vine", img: "img/sorvia.webp",
      text: "Yang ketiga. Kenapa mereka membenci putra Burgomaster masih belum diketahui." }
  ]
};
