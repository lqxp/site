import type { Accent, MemberView, MessageBody, MessageView, ReactionView } from '~/qx/features/chat/types'

/** Today at that time, as the app is given it. */
export const at = (hour: number, minute: number) => new Date().setHours(hour, minute, 0, 0)

export const member = (displayName: string, accent: Accent): MemberView => ({ id: displayName, displayName, avatarSrc: '', accent })

export function message(author: MemberView, own: boolean, body: string | MessageBody, sentAtMs: number, more: Partial<MessageView> = {}): MessageView {
  return {
    id: `${author.id}-${sentAtMs}-${typeof body === 'string' ? body.length : body.kind}`,
    author, own, sentAtMs,
    body: typeof body === 'string' ? { kind: 'text', text: body, format: 'plain' } : body,
    status: own ? 'included' : 'received', edited: false, editable: false, deletable: false,
    reactions: [], replyTo: null, threadReplies: 0,
    ...(own ? { receipt: { tick: 'read', seenBy: null } as const } : {}),
    ...more,
  }
}

export const reaction = (emoji: string, count: number, mine = false): ReactionView => ({ emoji, count, mine })

export const voiceNote = (seconds: number): MessageBody => ({ kind: 'attachment', attachment: { kind: 'voice', name: null, size: seconds * 4000, durationMs: seconds * 1000, full: { phase: 'ready', show: 'voice', url: null }, preview: null } })

export const answering = (to: MessageView): Partial<MessageView> => ({ replyTo: { state: 'text', messageId: to.id, author: to.author.displayName, text: to.body.kind === 'text' ? to.body.text : '', truncated: false } })
