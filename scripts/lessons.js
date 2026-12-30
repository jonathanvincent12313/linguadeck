// Konten pelajaran LinguaDeck — satu sumber data untuk halaman bahasa dan katalog.
// Setiap item punya id unik dan topic; id dipakai untuk menyimpan progres di localStorage.
const LESSONS = {
  english: {
    flashcards: [
      { id: 'en-f1', topic: 'Kata kerja', word: 'Borrow', reading: '/ˈbɒr.əʊ/', meaning: 'Meminjam', example: 'Can I borrow your notebook?' },
      { id: 'en-f2', topic: 'Kata benda', word: 'Decision', reading: '/dɪˈsɪʒ.ən/', meaning: 'Keputusan', example: 'That was a smart decision.' },
      { id: 'en-f3', topic: 'Kata sifat', word: 'Reliable', reading: '/rɪˈlaɪ.ə.bəl/', meaning: 'Dapat diandalkan', example: 'She is a reliable teammate.' },
      { id: 'en-f4', topic: 'Waktu', word: 'Schedule', reading: '/ˈskedʒ.uːl/', meaning: 'Jadwal', example: 'My schedule is full on Monday.' },
      { id: 'en-f5', topic: 'Kata kerja', word: 'Improve', reading: '/ɪmˈpruːv/', meaning: 'Meningkatkan', example: 'Reading daily will improve your vocabulary.' },
      { id: 'en-f6', topic: 'Kata benda', word: 'Advice', reading: '/ədˈvaɪs/', meaning: 'Saran', example: 'She gave me useful advice.' },
      { id: 'en-f7', topic: 'Kata sifat', word: 'Willing', reading: '/ˈwɪl.ɪŋ/', meaning: 'Bersedia', example: 'Are you willing to help me move?' },
      { id: 'en-f8', topic: 'Waktu', word: 'Deadline', reading: '/ˈded.laɪn/', meaning: 'Tenggat waktu', example: 'The deadline is Friday at noon.' },
      { id: 'en-f9', topic: 'Penghubung', word: 'Although', reading: '/ɔːlˈðəʊ/', meaning: 'Meskipun', example: 'Although it was raining, we went out.' },
      { id: 'en-f10', topic: 'Kata benda', word: 'Neighbour', reading: '/ˈneɪ.bər/', meaning: 'Tetangga', example: 'Our neighbour waters our plants.' }
    ],
    fillBlank: [
      { id: 'en-b1', topic: 'Simple present', sentence: 'She ___ to the office every morning.', options: ['go', 'goes', 'going'], answer: 'goes', note: "Subjek orang ketiga tunggal ('She') memakai verb + s." },
      { id: 'en-b2', topic: 'Present perfect', sentence: 'We have lived here ___ 2022.', options: ['for', 'since', 'at'], answer: 'since', note: "'Since' dipakai untuk titik waktu mulai yang spesifik." },
      { id: 'en-b3', topic: 'Conditional', sentence: 'If it rains, we ___ stay home.', options: ['will', 'did', 'were'], answer: 'will', note: "First conditional memakai 'will + verb dasar'." },
      { id: 'en-b4', topic: 'Past tense', sentence: "I ___ my keys yesterday, so I couldn't open the door.", options: ['lose', 'lost', 'losing', 'have lost'], answer: 'lost', note: "Keterangan waktu 'yesterday' menandakan simple past, jadi pakai bentuk kedua 'lost'." },
      { id: 'en-b5', topic: 'Perbandingan', sentence: 'This book is ___ than the one I read last month.', options: ['interesting', 'more interesting', 'most interesting'], answer: 'more interesting', note: "Untuk kata sifat panjang, comparative dibentuk dengan 'more + adjective'." },
      { id: 'en-b6', topic: 'Quantifier', sentence: "There isn't ___ milk left in the fridge.", options: ['some', 'any', 'many', 'a'], answer: 'any', note: "Kalimat negatif memakai 'any' untuk kata benda tak terhitung." },
      { id: 'en-b7', topic: 'Passive voice', sentence: 'The report ___ by the team every Monday.', options: ['checks', 'is checked', 'checking', 'has checked'], answer: 'is checked', note: "Subjek 'the report' dikenai tindakan, jadi pakai passive: is + past participle." },
      { id: 'en-b8', topic: 'Reported speech', sentence: 'She asked me ___ I had finished the assignment.', options: ['if', 'that', 'what', 'which'], answer: 'if', note: "Pertanyaan yes/no dalam reported speech memakai 'if' (atau 'whether')." }
    ],
    sentenceBuilder: [
      { id: 'en-s1', topic: 'Present continuous', prompt: 'Dia sedang membaca buku.', words: ['is', 'a', 'She', 'reading', 'book'], answer: 'She is reading a book' },
      { id: 'en-s2', topic: 'Present perfect', prompt: 'Kami belum menyelesaikan tugasnya.', words: ['finished', 'have', 'We', 'not', 'task', 'the'], answer: 'We have not finished the task' },
      { id: 'en-s3', topic: 'Rutinitas', prompt: 'Aku biasanya bangun jam tujuh.', words: ['up', 'usually', 'I', 'at', 'wake', 'seven'], answer: 'I usually wake up at seven' },
      { id: 'en-s4', topic: 'Negatif', prompt: 'Dia tidak suka kopi tanpa gula.', words: ['like', 'She', 'coffee', 'does', 'without', 'not', 'sugar'], answer: 'She does not like coffee without sugar' },
      { id: 'en-s5', topic: 'Pertanyaan sopan', prompt: 'Bisakah kamu mengirim laporannya sebelum Jumat?', words: ['you', 'send', 'Could', 'the', 'report', 'before', 'Friday'], answer: 'Could you send the report before Friday' }
    ]
  },
  japanese: {
    flashcards: [
      { id: 'jp-f1', topic: 'Kata kerja', word: '食べる (taberu)', reading: 'ta-be-ru', meaning: 'Makan', example: '朝ごはんを食べます。' },
      { id: 'jp-f2', topic: 'Kata benda', word: '駅 (eki)', reading: 'e-ki', meaning: 'Stasiun', example: '駅はどこですか？' },
      { id: 'jp-f3', topic: 'Kata sifat', word: '優しい (yasashii)', reading: 'ya-sa-shii', meaning: 'Ramah / Baik hati', example: 'あの先生はとても優しいです。' },
      { id: 'jp-f4', topic: 'Kata kerja', word: '飲む (nomu)', reading: 'no-mu', meaning: 'Minum', example: '水を飲みます。' },
      { id: 'jp-f5', topic: 'Kata benda', word: '学校 (gakkou)', reading: 'gak-kou', meaning: 'Sekolah', example: '毎日学校へ行きます。' },
      { id: 'jp-f6', topic: 'Kata sifat', word: '大きい (ookii)', reading: 'o-o-kii', meaning: 'Besar', example: 'この部屋は大きいです。' },
      { id: 'jp-f7', topic: 'Kata benda', word: '友達 (tomodachi)', reading: 'to-mo-da-chi', meaning: 'Teman', example: '友達と映画を見ます。' },
      { id: 'jp-f8', topic: 'Kata kerja', word: '行く (iku)', reading: 'i-ku', meaning: 'Pergi', example: '明日東京へ行きます。' },
      { id: 'jp-f9', topic: 'Kata sifat', word: '美味しい (oishii)', reading: 'o-i-shii', meaning: 'Lezat / Enak', example: 'このラーメンは美味しいです。' },
      { id: 'jp-f10', topic: 'Kata benda', word: '電車 (densha)', reading: 'den-sha', meaning: 'Kereta (listrik)', example: '電車で会社へ行きます。' }
    ],
    fillBlank: [
      { id: 'jp-b1', topic: 'Partikel objek', sentence: 'わたしは まいにち 水___ 飲みます。', options: ['を', 'は', 'に'], answer: 'を', note: "Partikel を menandai objek langsung dari kata kerja." },
      { id: 'jp-b2', topic: 'Partikel arah', sentence: '学校___ 行きます。', options: ['へ', 'で', 'から'], answer: 'へ', note: "Partikel へ menunjukkan arah tujuan pergerakan." },
      { id: 'jp-b3', topic: 'Partikel tempat', sentence: '図書館___ 本を読みます。', options: ['で', 'に', 'を'], answer: 'で', note: "Partikel で menandai tempat terjadinya aktivitas." },
      { id: 'jp-b4', topic: 'Partikel topik', sentence: 'わたし___ 学生です。', options: ['は', 'を', 'へ'], answer: 'は', note: "Partikel は menandai topik kalimat." },
      { id: 'jp-b5', topic: 'Partikel sumber', sentence: '友達___ プレゼントをもらいました。', options: ['から', 'まで', 'より'], answer: 'から', note: "Partikel から menandai sumber pemberian, seperti 'dari'." },
      { id: 'jp-b6', topic: 'Perbandingan', sentence: 'コーヒー___ 紅茶のほうが好きです。', options: ['より', 'から', 'まで'], answer: 'より', note: "Pola 'A より B のほうが好き' berarti B lebih disukai daripada A." },
      { id: 'jp-b7', topic: 'Permintaan', sentence: 'ここで写真を撮っ___ ください。', options: ['て', 'た', 'ない'], answer: 'て', note: "Bentuk て + ください dipakai untuk meminta dengan sopan." },
      { id: 'jp-b8', topic: 'Dugaan', sentence: '明日は雨が降る___。', options: ['でしょう', 'ましょう', 'ません'], answer: 'でしょう', note: "でしょう menandakan dugaan pembicara tentang hal yang belum pasti." }
    ],
    sentenceBuilder: [
      { id: 'jp-s1', topic: 'Partikel arah', prompt: 'Saya pergi ke stasiun.', words: ['へ', 'わたしは', '行きます', '駅'], answer: 'わたしは 駅 へ 行きます' },
      { id: 'jp-s2', topic: 'Rutinitas', prompt: 'Saya makan sushi setiap minggu.', words: ['すしを', 'まいしゅう', 'わたしは', '食べます'], answer: 'わたしは まいしゅう すしを 食べます' },
      { id: 'jp-s3', topic: 'Rutinitas', prompt: 'Dia minum teh setiap pagi.', words: ['お茶を', '毎朝', '飲みます', '彼は'], answer: '彼は 毎朝 お茶を 飲みます' },
      { id: 'jp-s4', topic: 'Meminta izin', prompt: 'Boleh saya meminjam pena ini?', words: ['この', 'ペン', 'を', '借りても', 'いいですか'], answer: 'この ペン を 借りても いいですか' },
      { id: 'jp-s5', topic: 'Negatif', prompt: 'Saya tidak suka kopi.', words: ['コーヒーが', 'わたしは', '好きでは', 'ありません'], answer: 'わたしは コーヒーが 好きでは ありません' }
    ]
  },
  korean: {
    flashcards: [
      { id: 'kr-f1', topic: 'Kata benda', word: '학교 (hakgyo)', reading: 'hak-gyo', meaning: 'Sekolah', example: '학교에 가요.' },
      { id: 'kr-f2', topic: 'Kata benda', word: '물 (mul)', reading: 'mul', meaning: 'Air', example: '물 좀 주세요.' },
      { id: 'kr-f3', topic: 'Ungkapan', word: '고맙다 (gomapda)', reading: 'go-map-da', meaning: 'Berterima kasih', example: '도와줘서 고마워요.' },
      { id: 'kr-f4', topic: 'Kata kerja', word: '먹다 (meokda)', reading: 'meok-da', meaning: 'Makan', example: '아침을 먹어요.' },
      { id: 'kr-f5', topic: 'Kata benda', word: '사랑 (sarang)', reading: 'sa-rang', meaning: 'Cinta', example: '가족을 사랑해요.' },
      { id: 'kr-f6', topic: 'Kata benda', word: '친구 (chingu)', reading: 'chin-gu', meaning: 'Teman', example: '친구와 영화를 봐요.' },
      { id: 'kr-f7', topic: 'Kata kerja', word: '가다 (gada)', reading: 'ga-da', meaning: 'Pergi', example: '내일 부산에 가요.' },
      { id: 'kr-f8', topic: 'Kata sifat', word: '예쁘다 (yeppeuda)', reading: 'ye-ppeu-da', meaning: 'Cantik', example: '꽃이 정말 예뻐요.' },
      { id: 'kr-f9', topic: 'Kata benda', word: '책 (chaek)', reading: 'chaek', meaning: 'Buku', example: '책을 읽어요.' },
      { id: 'kr-f10', topic: 'Kata kerja', word: '만나다 (mannada)', reading: 'man-na-da', meaning: 'Bertemu', example: '주말에 친구를 만나요.' }
    ],
    fillBlank: [
      { id: 'kr-b1', topic: 'Partikel objek', sentence: '저는 커피___ 마셔요.', options: ['를', '이', '에서'], answer: '를', note: "Partikel 를 dipakai setelah kata benda berakhiran vokal (커피) sebagai objek." },
      { id: 'kr-b2', topic: 'Partikel tempat', sentence: '도서관___ 공부해요.', options: ['에서', '한테', '보다'], answer: '에서', note: "Partikel 에서 menunjukkan lokasi berlangsungnya aktivitas." },
      { id: 'kr-b3', topic: 'Partikel arah', sentence: '학교___ 가요.', options: ['에', '를', '에서'], answer: '에', note: "Partikel 에 menandai tujuan atau tempat yang dituju." },
      { id: 'kr-b4', topic: 'Partikel subjek', sentence: '이것은 제 책___ 아니에요.', options: ['이', '가', '를'], answer: '이', note: "Pola '이/가 아니에요' berarti 'bukan ...'; setelah konsonan (책) pakai 이." },
      { id: 'kr-b5', topic: 'Partikel objek', sentence: '친구___ 만나요.', options: ['를', '이', '에서'], answer: '를', note: "Partikel 를 dipakai setelah kata benda berakhiran vokal (친구)." },
      { id: 'kr-b6', topic: 'Partikel objek', sentence: '저는 밥___ 먹어요.', options: ['을', '를', '이'], answer: '을', note: "밥 berakhiran konsonan (ㅂ), jadi partikel objeknya 을." },
      { id: 'kr-b7', topic: 'Partikel subjek', sentence: '내일 날씨___ 좋아요.', options: ['가', '를', '에서'], answer: '가', note: "날씨 berakhiran vokal (ㅣ), jadi partikel subjeknya 가." },
      { id: 'kr-b8', topic: 'Partikel tempat', sentence: '여기___ 앉으세요.', options: ['에', '를', '와'], answer: '에', note: "에 menandai lokasi; '여기에 앉으세요' berarti 'silakan duduk di sini'." }
    ],
    sentenceBuilder: [
      { id: 'kr-s1', topic: 'Kalimat dasar', prompt: 'Saya minum air.', words: ['마셔요', '물을', '저는'], answer: '저는 물을 마셔요' },
      { id: 'kr-s2', topic: 'Partikel arah', prompt: 'Saya pergi ke sekolah.', words: ['학교에', '저는', '가요'], answer: '저는 학교에 가요' },
      { id: 'kr-s3', topic: 'Kalimat dasar', prompt: 'Teman saya membaca buku.', words: ['책을', '제', '읽어요', '친구는'], answer: '제 친구는 책을 읽어요' },
      { id: 'kr-s4', topic: 'Rutinitas', prompt: 'Saya makan bibimbap setiap hari.', words: ['매일', '먹어요', '저는', '비빔밥을'], answer: '저는 매일 비빔밥을 먹어요' },
      { id: 'kr-s5', topic: 'Negatif', prompt: 'Saya tidak suka kopi.', words: ['커피를', '좋아해요', '저는', '안'], answer: '저는 커피를 안 좋아해요' }
    ]
  }
};
