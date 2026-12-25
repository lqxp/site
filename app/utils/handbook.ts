/** The handbook's pages, in reading order. Their titles are in app/words, their texts in content/<language>/<id>.md. */
export const handbook = ['what-is-qxchat', 'self-hosting'] as const
export type HandbookId = typeof handbook[number]
