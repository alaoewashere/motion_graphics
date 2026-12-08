export const COMMERCIAL_03_TR_VOICE_SECONDS = 70.269375;
export const COMMERCIAL_03_TR_DURATION_SECONDS = 70.4;

// Boundaries are placed at the spoken story turns in the supplied Turkish recording.
export const COMMERCIAL_03_TR_SCENES = [
  {id: '01 · No regular barber', from: 0, to: 5.5},
  {id: '02 · Random barber choices', from: 5.5, to: 12.08},
  {id: '03 · The QR invitation', from: 12.08, to: 19.54},
  {id: '04 · Wallet card and first stamp', from: 19.54, to: 28.6},
  {id: '05 · Two weeks later', from: 28.6, to: 36.72},
  {id: '06 · Keep progress or start over', from: 36.72, to: 43.52},
  {id: '07 · Visits that bring him back', from: 43.52, to: 47.4},
  {id: '08 · Owner setup and stamp', from: 47.4, to: 56.6},
  {id: "09 · The customer's choice", from: 56.6, to: 63.36},
  {id: '10 · Wafa ending', from: 63.36, to: COMMERCIAL_03_TR_DURATION_SECONDS},
] as const;
