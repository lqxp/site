export type ExpiryTimer = "off" | "min1" | "min5" | "hour1" | "hour8" | "day1" | "week1" | "week4";
export type StatusKind = "online" | "away" | "doNotDisturb" | "invisible";
export type ConversationId = string;
export type MemberRef = string;
export interface ChatFlags { pinned?: boolean; archived?: boolean; markedUnread?: boolean; nickname?: string }
export interface ConversationFlags { conversation: string; flags: ChatFlags }
export const SEARCH_PAGE = 30;
export const SEARCH_MAX_OFFSET = 10_000;
