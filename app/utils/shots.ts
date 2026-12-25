import type { Language } from './languages'

/** The app's own screens, from public/shots and public/press (scripts/press-kit.ts): which exist for a computer, which for a phone. */
export const shots = {
  pc: { width: 1280, height: 800, names: ['chat', 'group'] },
  phone: { width: 390, height: 844, names: ['chat', 'group', 'list', 'settings', 'stay', 'lock', 'level', 'devices'] },
} as const
export type Device = keyof typeof shots

/** The ones given to the press, in full size. */
export const pressShots = { chat: ['pc', 'phone'], group: ['pc', 'phone'], list: ['phone'], settings: ['phone'], stay: ['phone'], lock: ['phone'] } as const satisfies Record<string, readonly Device[]>
export type PressShot = keyof typeof pressShots
export const themes = ['dark', 'light'] as const
export const pressFile = (name: string, device: Device, theme: typeof themes[number], lang: Language) => `/press/qxchat-${name}-${device}-${theme}-${lang}.png`
