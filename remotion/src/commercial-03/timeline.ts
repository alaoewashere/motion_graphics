export const COMMERCIAL_03_AR_DURATION_SECONDS = 64;
export const COMMERCIAL_03_AR_VOICE_SECONDS = 63.712625;

// Scene boundaries follow the supplied narration pauses and story beats.
export const COMMERCIAL_03_AR_SCENES = [
  {id: '01 · No regular barber', from: 0, to: 4.6},
  {id: '02 · Random barber choices', from: 4.6, to: 10.58},
  {id: '03 · The QR invitation', from: 10.58, to: 18.04},
  {id: '04 · Wallet card and first stamp', from: 18.04, to: 26.44},
  {id: '05 · Two weeks later', from: 26.44, to: 34.68},
  {id: '06 · Keep progress or start over', from: 34.68, to: 40.62},
  {id: '07 · Visits that bring him back', from: 40.62, to: 45.06},
  {id: '08 · Owner setup and stamp', from: 45.06, to: 50.6},
  {id: "09 · The customer's choice", from: 50.6, to: 58.56},
  {id: '10 · Wafa ending', from: 58.56, to: COMMERCIAL_03_AR_DURATION_SECONDS},
] as const;
