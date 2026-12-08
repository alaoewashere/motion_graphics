export const COMMERCIAL_05_FPS = 60;
export const COMMERCIAL_05_AR_DURATION_SECONDS = 45;
export const COMMERCIAL_05_TR_DURATION_SECONDS = 45;
export type Commercial05Locale = 'ar-IQ' | 'tr-TR';

export const COMMERCIAL_05_BEATS: Record<Commercial05Locale, {id: string; from: number; to: number}[]> = {
  'ar-IQ': [
    {id: 'hook', from: 0, to: 4.8}, {id: 'remember', from: 4.8, to: 10.4},
    {id: 'turn', from: 10.4, to: 14.2}, {id: 'join', from: 14.2, to: 20.6},
    {id: 'stamps', from: 20.6, to: 25.3}, {id: 'time', from: 25.3, to: 31.3},
    {id: 'return', from: 31.3, to: 37.2}, {id: 'brand', from: 37.2, to: 45},
  ],
  'tr-TR': [
    {id: 'hook', from: 0, to: 4.9}, {id: 'remember', from: 4.9, to: 10.5},
    {id: 'turn', from: 10.5, to: 14.3}, {id: 'join', from: 14.3, to: 20.7},
    {id: 'stamps', from: 20.7, to: 25.4}, {id: 'time', from: 25.4, to: 31.4},
    {id: 'return', from: 31.4, to: 37.3}, {id: 'brand', from: 37.3, to: 45},
  ],
};

export const COMMERCIAL_05_SCRIPTS = {
  'ar-IQ': `شوف هذا الزبون...\nكان راح يدخل للمحل اللي يمك.\nبس تذكّر إن عنده كرت ولاء بمحفظة تلفونه، وباقيله ختمين على مكافأته.\nغيّر طريقه... ورجعلك.\nليش؟\nلأنك خليت عنده سبب يرجع.\nكل اللي يحتاجه، يمسح الـ QR الموجود بمحلك.\nويصير عنده كرت ولاء بتلفونه، بدون ما ينزّل أي تطبيق.\nكل زيارة بختم، وكل ختم يقربه أكثر لمكافأته.\nوحتى لو غاب عنك أسبوع، أسبوعين، أو شهر...\nكرت الولاء يبقى بمحفظة تلفونه، ما دام فعّال وما حذفه.\nالزيارة الأولى ممكن تكون صدفة...\nبس خلي الزيارة الثانية تكون اختيار.\nوفا، خلي زبونك يرجعلك.`,
  'tr-TR': `Şu müşteriye bak...\nTam yanındaki işletmeye girecekti.\nAma telefonunun dijital cüzdanındaki sadakat kartını hatırladı. Ödülüne sadece iki damga kalmıştı.\nYönünü değiştirdi... ve sana geri döndü.\nNeden?\nÇünkü ona geri dönmesi için bir sebep verdin.\nTek yapması gereken, işletmendeki QR kodu okutmak.\nUygulama indirmeden sadakat kartını telefonuna ekleyebiliyor.\nHer ziyarette bir damga, her damgayla ödülüne bir adım daha.\nBir hafta, iki hafta, hatta bir ay boyunca gelmese bile...\nKartı silmediyse ve süresi dolmadıysa, dijital cüzdanında kalır.\nİlk ziyaret tesadüf olabilir.\nAma bir sonraki ziyaret bilinçli bir tercih olsun.\nWafa. Müşterilerine geri dönmeleri için bir neden ver.`,
} as const;
