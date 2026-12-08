/** Arabic storyboard windows plus the audio-aligned Turkish cut. */
export const COMMERCIAL_04_DURATION_SECONDS = 53;
export const COMMERCIAL_04_BEATS = [
  {id: '01 · Same café again', from: 0, to: 5.2, shot: 'wide', speaker: 'friend'},
  {id: '02 · The reason', from: 5.2, to: 10.4, shot: 'abu', speaker: 'abu'},
  {id: '03 · Wait, what?', from: 10.4, to: 14.7, shot: 'friend', speaker: 'friend'},
  {id: '04 · The card', from: 14.7, to: 23.4, shot: 'phone', speaker: 'abu'},
  {id: '05 · The simple join flow', from: 23.4, to: 26.7, shot: 'two-shot', speaker: 'abu'},
  {id: '05b · The café join QR', from: 26.7, to: 30.1, shot: 'join', speaker: 'abu'},
  {id: '06 · One stamp left', from: 30.1, to: 34.4, shot: 'card', speaker: 'abu'},
  {id: '07 · Coffee arrives', from: 34.4, to: 36.95, shot: 'worker', speaker: 'worker'},
  {id: '07b · Customer QR scan', from: 36.95, to: 37.45, shot: 'qr', speaker: 'none'},
  {id: '08 · The final stamp', from: 37.45, to: 41.2, shot: 'card', speaker: 'abu'},
  {id: '09 · The realization', from: 41.2, to: 44.25, shot: 'friend', speaker: 'friend'},
  {id: '10 · Tell the owner', from: 44.25, to: 46.35, shot: 'two-shot', speaker: 'abu'},
  {id: '11 · Wafa Stories', from: 46.35, to: 53, shot: 'end', speaker: 'narrator'},
] as const;

/** Turkish voice takes are placed at their natural rate with measured pauses. */
export const COMMERCIAL_04_TR_TIMING = {
  phoneCard: [13.83, 24.46],
  joinQr: [30.3, 32.72],
  joinForm: [32.72, 33.68],
  remainingStamp: [33.68, 37.63],
  worker: [37.83, 40.24],
  personalQr: [40.25, 40.7],
  reward: [40.7, 42.7],
  rewardProgress: [41.513, 42.047],
  friend: [42.9, 45.361],
  abu: [45.56, 46.86],
  end: 47.01,
} as const;

export const COMMERCIAL_04_BEATS_TR = [
  {id: '01 · Same café again', from: 0, to: 4.24, shot: 'wide', speaker: 'friend'},
  {id: '02 · The reason', from: 4.24, to: 10.66, shot: 'abu', speaker: 'abu'},
  {id: '03 · Wait, what?', from: 10.66, to: 13.83, shot: 'friend', speaker: 'friend'},
  {id: '04 · The card', from: 13.83, to: 24.66, shot: 'phone', speaker: 'abu'},
  {id: '05 · The simple join flow', from: 24.66, to: 30.3, shot: 'two-shot', speaker: 'abu'},
  {id: '05b · The café join QR', from: 30.3, to: 32.72, shot: 'join', speaker: 'abu'},
  {id: '05c · Add the card', from: 32.72, to: 33.68, shot: 'join', speaker: 'abu'},
  {id: '06 · One stamp left', from: 33.68, to: 37.83, shot: 'card', speaker: 'abu'},
  {id: '07 · Coffee arrives', from: 37.83, to: 40.25, shot: 'worker', speaker: 'worker'},
  {id: '07b · Customer QR scan', from: 40.25, to: 40.7, shot: 'qr', speaker: 'none'},
  {id: '08 · The final stamp', from: 40.7, to: 42.9, shot: 'card', speaker: 'abu'},
  {id: '09 · The realization', from: 42.9, to: 45.56, shot: 'friend', speaker: 'friend'},
  {id: '10 · Tell the owner', from: 45.56, to: 47.01, shot: 'two-shot', speaker: 'abu'},
  {id: '11 · Wafa Stories', from: 47.01, to: 53, shot: 'end', speaker: 'narrator'},
] as const;

export type Commercial04Shot = (typeof COMMERCIAL_04_BEATS)[number]['shot'] | (typeof COMMERCIAL_04_BEATS_TR)[number]['shot'] | 'worker-wide' | 'wide-phone';
