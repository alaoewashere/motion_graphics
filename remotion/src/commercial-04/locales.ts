export type StoryLocale = 'ar-IQ' | 'tr-TR' | 'en-US';

export const COMMERCIAL_04_COPY: Record<StoryLocale, {
  cafeName: string;
  cardTitle: string;
  cardSubtitle: string;
  progress: string;
  rewardReady: string;
  joinLabel: string;
  scanJoin: string;
  scanPersonal: string;
  captions: {from: number; to: number; text: string}[];
  dialogue: {speaker: 'friend' | 'abu' | 'worker' | 'narrator'; text: string; delivery?: string}[];
  tagline: string;
  endline: string;
}> = {
  'ar-IQ': {
    cafeName: 'قهوة المرسى',
    cardTitle: 'بطاقة الولاء',
    cardSubtitle: 'كل زيارة تقرّبك',
    progress: '4 / 5',
    rewardReady: 'المكافأة جاهزة',
    joinLabel: 'انضم للمقهى',
    scanJoin: 'QR الانضمام',
    scanPersonal: 'QR الزبون الشخصي',
    captions: [
      {from: 0, to: 1.2, text: 'ولك أبو علي،'}, {from: 1.2, to: 2.6, text: 'كل يوم أشوفك'}, {from: 2.6, to: 3.8, text: 'تشرب قهوة بنفس المكان،'}, {from: 3.8, to: 4.2, text: 'ولك'}, {from: 4.2, to: 5.2, text: 'ماكو غير هالقهوة بالمنطقة؟'},
      {from: 5.2, to: 6.32, text: 'أكو هواية،'}, {from: 6.32, to: 8.39, text: 'بس هاي القهوة كل ما أشرب بيها،'}, {from: 8.39, to: 10.08, text: 'تقربني من المكافأة!'},
      {from: 10.4, to: 12.03, text: 'شلون يعني؟'}, {from: 12.03, to: 13.06, text: 'تشتري قهوة'}, {from: 13.06, to: 14.08, text: 'وينطوك فلوس لو شنو؟'},
      {from: 14.7, to: 16.19, text: 'لا حبيبي، شوف تلفوني.'}, {from: 16.19, to: 17.68, text: 'هذا كرت الولاء مال القهوة،'}, {from: 17.68, to: 18.97, text: 'موجود بتلفوني.'}, {from: 18.97, to: 20.36, text: 'كل ما أشتري قهوة،'}, {from: 20.36, to: 21.15, text: 'ينطيني ختم.'}, {from: 21.15, to: 22.14, text: 'ومن أكمل الأختام،'}, {from: 22.14, to: 23.31, text: 'تصير المكافأة جاهزة.'},
      {from: 23.4, to: 24.88, text: 'يعني لازم أنزّل تطبيق'}, {from: 24.88, to: 26.12, text: 'وأسوي حساب؟'}, {from: 26.7, to: 27.99, text: 'لا حبيبي، ما تحتاج تطبيق.'}, {from: 27.99, to: 29.38, text: 'تمسح QR مال المقهى،'}, {from: 29.38, to: 30.37, text: 'تكتب اسمك،'}, {from: 30.37, to: 32.15, text: 'وتضيف الكرت لتلفونك.'}, {from: 32.15, to: 34.33, text: 'شوف، باقيلي ختم واحد.'},
      {from: 34.4, to: 36.72, text: 'تفضل أبو علي، قهوتك جاهزة'},
      {from: 37.45, to: 38.05, text: 'ها!'}, {from: 38.05, to: 40.97, text: 'هسه مكافأتي صارت جاهزة'},
      {from: 41.2, to: 42.7, text: 'زين ليش صاحب قهوتنا'}, {from: 42.7, to: 44, text: 'ما عنده هيچ شي؟'},
      {from: 44.25, to: 46.09, text: 'خليه يتعرّف على وفا'},
      {from: 46.35, to: 49.1, text: 'كل فنجان، خطوة أقرب للولاء'}, {from: 49.1, to: 52.03, text: 'وفا — خلي زبونك يرجعلك.'},
    ],
    dialogue: [
      {speaker: 'friend', delivery: '[curious, friendly]', text: 'ولك أبو علي، كل يوم أشوفك تشرب قهوة بنفس المكان، ولك ماكو غير هالقهوة بالمنطقة؟'},
      {speaker: 'abu', delivery: '[relaxed, amused]', text: 'أكو هواية، بس هاي القهوة كل ما أشرب بيها، تقربني من المكافأة!'},
      {speaker: 'friend', delivery: '[confused, playful]', text: 'شلون يعني؟ تشتري قهوة وينطوك فلوس لو شنو؟'},
      {speaker: 'abu', delivery: '[casual, confident]', text: 'لا حبيبي، شوف تلفوني. هذا كرت الولاء مال القهوة، موجود بتلفوني. كل ما أشتري قهوة، ينطيني ختم. ومن أكمل الأختام، تصير المكافأة جاهزة.'},
      {speaker: 'friend', delivery: '[surprised]', text: 'يعني لازم أنزّل تطبيق وأسوي حساب؟'},
      {speaker: 'abu', delivery: '[reassuring]', text: 'لا حبيبي، ما تحتاج تطبيق. تمسح QR مال المقهى، تكتب اسمك، وتضيف الكرت لتلفونك. شوف، باقيلي ختم واحد.'},
      {speaker: 'worker', delivery: '[warm, welcoming]', text: 'تفضل أبو علي، قهوتك جاهزة.'},
      {speaker: 'abu', delivery: '[pleased, understated]', text: 'ها! هسه مكافأتي صارت جاهزة.'},
      {speaker: 'friend', delivery: '[genuinely puzzled]', text: 'زين ليش صاحب قهوتنا ما عنده هيچ شي؟'},
      {speaker: 'abu', delivery: '[dry, playful]', text: 'خليه يتعرّف على وفا.'},
      {speaker: 'narrator', delivery: '[warm, premium]', text: 'كل فنجان، خطوة أقرب للولاء. وفا، خلي زبونك يرجعلك.'},
    ],
    tagline: 'كل فنجان، خطوة أقرب للولاء.',
    endline: 'وفا — خلي زبونك يرجعلك.',
  },
  'tr-TR': {
    cafeName: 'Kıyı Kahve', cardTitle: 'Sadakat kartı', cardSubtitle: 'Her ziyaret seni ödüle yaklaştırır',
    progress: '4 / 5', rewardReady: 'Ödülün hazır', joinLabel: 'Kafeye katıl', scanJoin: 'Katılım QR kodu', scanPersonal: 'Müşterinin kişisel QR kodu',
    captions: [
      {from: 0, to: 1.57, text: 'Ali, yine mi aynı kahveci?'}, {from: 1.6, to: 2.52, text: 'Her gün buradasın.'}, {from: 2.73, to: 4.04, text: 'Başka kahveci mi yok?'},
      {from: 4.24, to: 4.98, text: 'Var tabii.'}, {from: 5.59, to: 7.49, text: 'Ama burada içtiğim her kahve'}, {from: 7.82, to: 10.46, text: 'beni ödüle biraz daha yaklaştırıyor.'},
      {from: 10.66, to: 11.37, text: 'Nasıl yani?'}, {from: 11.44, to: 12.29, text: 'Kahve alıyorsun,'}, {from: 12.32, to: 13.63, text: 'sana para mı veriyorlar?'},
      {from: 13.83, to: 15.9, text: 'Yok be, telefonuma bak.'}, {from: 16.41, to: 18.32, text: 'Kafenin sadakat kartı burada.'}, {from: 19.02, to: 20.81, text: 'Her kahvede bir damga alıyorum.'}, {from: 21.41, to: 24.46, text: 'Damgalar tamamlanınca ödülüm hazır oluyor.'},
      {from: 24.66, to: 25.8, text: 'Yani uygulama indirip'}, {from: 25.86, to: 27.26, text: 'hesap mı açmam gerekiyor?'}, {from: 27.46, to: 29.92, text: 'Uygulama indirmen gerekmiyor.'}, {from: 30.3, to: 32.59, text: 'Kafenin QR kodunu okut,'}, {from: 32.74, to: 33.53, text: 'adını yaz,'}, {from: 33.68, to: 35.22, text: 'kartı telefonuna ekle.'}, {from: 35.6, to: 37.63, text: 'Bak, bir damgam kaldı.'},
      {from: 37.83, to: 40.24, text: 'Buyurun Ali Bey, kahveniz hazır.'},
      {from: 40.7, to: 41.19, text: 'İşte!'}, {from: 41.51, to: 42.7, text: 'Ödülüm de hazır.'},
      {from: 42.9, to: 44.03, text: 'Bizim kahvecinin neden'}, {from: 44.07, to: 45.36, text: 'böyle bir şeyi yok peki?'},
      {from: 45.56, to: 46.14, text: 'Ona Wafa’yı'}, {from: 46.2, to: 46.86, text: 'anlat.'},
      {from: 47.01, to: 49.18, text: 'Her fincan, sadakate bir adım daha.'}, {from: 49.5, to: 52.81, text: 'Wafa, müşterilerinize geri gelmeleri için bir neden sunar.'},
    ],
    dialogue: [
      {speaker: 'friend', text: 'Ali, yine mi aynı kahveci? Her gün buradasın. Başka kahveci mi yok?'},
      {speaker: 'abu', text: 'Var tabii. Ama burada içtiğim her kahve beni ödüle biraz daha yaklaştırıyor.'},
      {speaker: 'friend', text: 'Nasıl yani? Kahve alıyorsun, sana para mı veriyorlar?'},
      {speaker: 'abu', text: 'Yok be, telefonuma bak. Kafenin sadakat kartı burada. Her kahvede bir damga alıyorum. Damgalar tamamlanınca ödülüm hazır oluyor.'},
      {speaker: 'friend', text: 'Yani uygulama indirip hesap mı açmam gerekiyor?'},
      {speaker: 'abu', text: 'Yok, uygulama indirmen gerekmiyor. Kafenin QR kodunu okut, adını yaz, kartı telefonuna ekle. Bak, bir damgam kaldı.'},
      {speaker: 'worker', text: 'Buyurun Ali Bey, kahveniz hazır.'},
      {speaker: 'abu', text: 'İşte! Ödülüm de hazır.'},
      {speaker: 'friend', text: 'Bizim kahvecinin neden böyle bir şeyi yok peki?'},
      {speaker: 'abu', text: 'Ona Wafa’yı anlat.'},
      {speaker: 'narrator', text: 'Her fincan, sadakate bir adım daha. Wafa, müşterilerinize geri gelmeleri için bir neden sunar.'},
    ],
    tagline: 'Her fincan, sadakate bir adım daha.', endline: 'Wafa — yeniden gelmek için bir neden.',
  },
  'en-US': {
    cafeName: 'Harbor Coffee', cardTitle: 'Loyalty card', cardSubtitle: 'Every visit brings you closer',
    progress: '4 / 5', rewardReady: 'Reward ready', joinLabel: 'Join this café', scanJoin: 'Join QR', scanPersonal: 'Customer’s personal QR',
    captions: [
      {from: 0, to: 1.1, text: 'Ali, I see you here'}, {from: 1.1, to: 2.3, text: 'every day,'}, {from: 2.3, to: 3.3, text: 'drinking coffee.'}, {from: 3.3, to: 4.2, text: 'Is this the only'}, {from: 4.2, to: 5.2, text: 'coffee shop in the neighborhood?'},
      {from: 5.2, to: 6.4, text: 'There are plenty.'}, {from: 6.4, to: 8.6, text: 'But every coffee here'}, {from: 8.6, to: 10.4, text: 'brings me closer to a reward.'},
      {from: 10.4, to: 11.4, text: 'A reward?'}, {from: 11.4, to: 13.2, text: 'Do they pay you'}, {from: 13.2, to: 14.7, text: 'to drink coffee or what?'},
      {from: 14.7, to: 16.2, text: 'Take a look at my phone.'}, {from: 16.2, to: 18, text: 'This is the café’s loyalty card.'}, {from: 18, to: 19.6, text: 'I get a stamp'}, {from: 19.6, to: 21, text: 'with each coffee.'}, {from: 21, to: 22.2, text: 'Once I fill it,'}, {from: 22.2, to: 23.4, text: 'my reward is ready.'},
      {from: 23.4, to: 25, text: 'So I need to download an app'}, {from: 25, to: 26.7, text: 'and create an account?'}, {from: 26.7, to: 28.1, text: 'No app needed.'}, {from: 28.1, to: 29.7, text: 'Scan the café’s QR,'}, {from: 29.7, to: 30.7, text: 'enter your name,'}, {from: 30.7, to: 32.3, text: 'add the card to your phone.'}, {from: 32.3, to: 34.4, text: 'Look, one stamp left.'},
      {from: 34.4, to: 37.2, text: 'Here you go, Ali. Your coffee is ready.'},
      {from: 37.45, to: 38.2, text: 'There we go!'}, {from: 38.2, to: 41.2, text: 'My reward is ready.'},
      {from: 41.2, to: 42.7, text: 'Why doesn’t our usual café'}, {from: 42.7, to: 44.25, text: 'have one of these?'},
      {from: 44.25, to: 46.35, text: 'Tell them about Wafa.'},
      {from: 46.35, to: 49.1, text: 'Every cup, one step closer to loyalty.'}, {from: 49.1, to: 53, text: 'Wafa — Give your customers a reason to return.'},
    ],
    dialogue: [
      {speaker: 'friend', text: 'Ali, I see you here every day. Is this the only coffee shop in the neighborhood?'},
      {speaker: 'abu', text: 'There are plenty. But every coffee here brings me a little closer to a reward.'},
      {speaker: 'friend', text: 'A reward? Do they pay you to drink coffee or what?'},
      {speaker: 'abu', text: 'Take a look at my phone. This is the café’s loyalty card. I get a stamp with each coffee, and once I fill it, my reward is ready.'},
      {speaker: 'friend', text: 'So I need to download an app and make an account?'},
      {speaker: 'abu', text: 'No app needed. Scan the café’s QR, enter your name, and add the card to your phone. Look, one stamp left.'},
      {speaker: 'worker', text: 'Here you go, Ali. Your coffee is ready.'},
      {speaker: 'abu', text: 'There we go. My reward’s ready.'},
      {speaker: 'friend', text: 'Then why doesn’t our usual café have one of these?'},
      {speaker: 'abu', text: 'Tell them about Wafa.'},
      {speaker: 'narrator', text: 'Every cup, one step closer to loyalty. Wafa — give your customers a reason to return.'},
    ],
    tagline: 'Every cup, one step closer to loyalty.', endline: 'Wafa — Give your customers a reason to return.',
  },
};
