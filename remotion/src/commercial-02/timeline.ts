export const COMMERCIAL_02_DURATION_SECONDS = 50;
export const COMMERCIAL_02_TURKISH_DURATION_SECONDS = 61.5;

export const COMMERCIAL_02_SCENES = [
  {id: '01 · Two hundred customers', from: 0, to: 3.64},
  {id: '02 · Only ten are known', from: 3.64, to: 7.72},
  {id: '03 · Wafa QR', from: 7.72, to: 12.72},
  {id: '04 · Wallet and stamps', from: 12.72, to: 21.83},
  {id: '05 · The customer returns', from: 21.83, to: 31.35},
  {id: '06 · More than a loyalty card', from: 31.35, to: 34.39},
  {id: '07 · Customer knowledge', from: 34.39, to: 40.87},
  {id: '08 · The question', from: 40.87, to: 46.46},
  {id: '09 · Wafa reveal', from: 46.46, to: COMMERCIAL_02_DURATION_SECONDS},
] as const;

export const COMMERCIAL_02_TURKISH_SCENES = [
  {id: '01 · Berber koltuğu', from: 0, to: 3.385},
  {id: '02 · İsimsiz müşteriler', from: 3.385, to: 7.245},
  {id: '03 · Müşteri çıkışı', from: 7.245, to: 11.917},
  {id: '04 · Wafa QR', from: 11.917, to: 16.566},
  {id: '05 · Dijital cüzdan ve damgalar', from: 16.566, to: 28.249},
  {id: '06 · Müşteri geri dönüyor', from: 28.249, to: 39.995},
  {id: '07 · Sadakat kartından fazlası', from: 39.995, to: 44.112},
  {id: '08 · Müşteri bilgileri', from: 44.112, to: 53.057},
  {id: '09 · Soru', from: 53.057, to: 57.986},
  {id: '10 · Wafa marka finali', from: 57.986, to: COMMERCIAL_02_TURKISH_DURATION_SECONDS},
] as const;

