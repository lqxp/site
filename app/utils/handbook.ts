/** The handbook's pages, by part and in reading order. Their titles are in app/words, their texts in content/<language>/<id>.md. */
export const handbookParts = {
  use: ['what-is-qxchat', 'why-qxchat-exists', 'account', 'chats', 'check-a-friend', 'disappearing-messages', 'devices', 'lock-and-backups', 'what-is-protected', 'join-community'],
  server: ['self-hosting', 'install', 'domain', 'invite', 'keep-it-running'],
  inside: ['big-picture', 'envelope', 'groups', 'calls', 'keys', 'tokens', 'public-log', 'what-is-stored', 'check-the-code', 'words'],
} as const

export type HandbookPart = keyof typeof handbookParts
export type HandbookId = typeof handbookParts[HandbookPart][number]

export const handbook: readonly HandbookId[] = Object.values(handbookParts).flat()
export const partOf = (id: HandbookId) => (Object.keys(handbookParts) as HandbookPart[]).find(part => (handbookParts[part] as readonly string[]).includes(id))!
