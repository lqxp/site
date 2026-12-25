import { languages, localePath } from './languages'

/** Addresses of the older sites that others may still link to, and the page that answers them now. */
const heirs = {
  '/fonctionnalites': '/features',
  '/telechargement': '/download',
  '/wiki/architecture': '/wiki/big-picture',
  '/wiki/how-it-works': '/wiki/big-picture',
  '/wiki/the-technology': '/wiki/check-the-code',
  '/wiki/open-source': '/wiki/check-the-code',
  '/wiki/authentication': '/wiki/account',
  '/wiki/message-transport': '/wiki/envelope',
  '/wiki/phantom-protocol': '/wiki/chats',
  '/wiki/qxcloudsync': '/wiki/devices',
  '/wiki/signature-protocol': '/wiki/keys',
  '/wiki/crypto-primitives': '/wiki/keys',
  '/wiki/anti-abuse': '/wiki/tokens',
  '/wiki/protocol-changes': '/wiki',
}

/** The same in every language. The two addresses that were French words lead to the French page. */
export const moved: [from: string, to: string][] = Object.entries(heirs).flatMap(([from, to]) =>
  languages.map((lang): [string, string] => [localePath(lang, from), localePath(from.startsWith('/wiki') ? lang : 'fr', to)]))
