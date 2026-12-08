export const COMMERCIAL_06_FPS = 60;
export const COMMERCIAL_06_WIDTH = 1080;
export const COMMERCIAL_06_HEIGHT = 1920;
export type Commercial06Locale = 'ar-IQ' | 'tr-TR';

export const COMMERCIAL_06_SCRIPTS: Record<Commercial06Locale, string> = {
  'ar-IQ': `هذا بيته... وهذا دوامه.\nوهاي مغسلتك، بنص الطريق بينهم.\nكل يوم يمر من يمك رايح وراجع.\nوبحساب توضيحي، ممكن يمر من قدامك أربعين مرة بالشهر.\nبس من يحتاج يغسل سيارته، مو شرط يختارك.\nلحد ما بيوم وقف عندك.\nغسل سيارته، ومسح رمز الانضمام مال وفا.\nوصار كرت الولاء بتلفونه، بدون ما ينزل تطبيق.\nكل غسلة مؤهلة بختم، وكل ختم يقربه للمكافأة.\nبالمرة الجاية من يمر من يمك، يقدر يفتح كرت الولاء بنفسه...\nويصير عنده سبب حتى يوقف.\nهسه فكر بيها: شكد سيارة تمر من يم مغسلتك؟\nوشكد واحد عنده سبب يرجعلك؟\nوفا... مو بس يمر من يمك، خلي يرجعلك.`,
  'tr-TR': `İşte evi... işte işi.\nOto yıkaman da tam ikisinin arasında.\nHer gün önünden geçiyor; giderken de dönerken de.\nSadece temsili bir hesapla, ayda kırk kez yanından geçebilir.\nAma arabasını yıkatacağı zaman seni seçmek zorunda değil.\nTa ki bir gün senin oto yıkamana uğrayana kadar.\nArabası yıkanırken Wafa'nın katılım QR kodunu okutup sadakat kartını telefonuna ekliyor.\nUygulama indirmesine gerek yok.\nHer uygun yıkamada bir damga, her damga da onu ödülüne yaklaştırıyor.\nBir sonraki geçişinde kartını kendi açıp bakabilir...\nVe durmak için bir nedeni olur.\nŞimdi düşün: Her gün önünden kaç araba geçiyor?\nKaçının sana geri gelmek için bir nedeni var?\nWafa. Sadece önünden geçmesin, sana geri gelsin.`,
};

export const COMMERCIAL_06_BEAT_IDS = [
  'daily-route',
  'missed-passes',
  'first-wash-and-join',
  'digital-card',
  'return-journey',
  'owner-question',
  'wafa-signature',
] as const;
