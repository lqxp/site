import type { HandbookId } from '~/utils/handbook'

/** Who, the words (none: a voice note), the minute, a reaction. */
type Line = ['ana' | 'leo', string, number, string?]
type Repository = 'server' | 'client' | 'appRepo' | 'site' | 'issues'

/** All the site's words. Every language has a file of this shape. */
const en = {
  name: 'English',
  nav: { handbook: 'Handbook', security: 'Security', code: 'Code', theme: 'Change theme', skip: 'Skip to content', menu: 'Menu', languages: 'Languages' },
  hero: {
    title: ['It stays', 'between you.'],
    text: 'QxChat is a free, open source messenger. Nobody else reads your messages, not even the server.',
    go: { alpha: 'Follow the alpha', released: 'Download' },
    state: { alpha: 'Alpha, by invitation', released: '' },
    alt: 'The same chat between Ana and Léo, on a computer and on a phone.',
  },
  colours: { title: ['Every chat', 'has its colour.'] },
  group: { title: ['Everyone', 'is here.'], alt: 'A group picks a date with a poll.' },
  call: { title: ['Out', 'loud.'], text: 'Two of you or the whole group, with or without a camera.', alt: 'A group call of five. Sofia is speaking.' },
  verify: { title: 'Eight words to be sure.', text: 'Read them out loud with Ana, on a call. The same on both screens? It really is Ana.' },
  timer: { title: ['And then', 'nothing.'], text: 'Your messages go after the time you choose.', times: ['1 minute', '5 minutes', '1 hour', '8 hours', '1 day', '1 week', '4 weeks'] },
  server: { title: 'Your server, if you like.', lines: [['setup', 'Install'], ['doctor', 'Check'], ['backup', 'Back up'], ['upgrade', 'Update']] },
  why: {
    title: 'Why a second version?',
    text: ['The first one was there to learn.', 'You said what you wanted.', 'Here it is.'],
    thanks: 'Thank you to those who were there.',
    audit: 'No outside team has checked QxChat 2.0 yet. When one has, it will be written here.',
  },
  end: { title: { alpha: 'In alpha, by invitation.', released: 'QxChat 2.0 is here.' }, discord: 'Follow the alpha', code: 'Read the code', handbook: 'Open the handbook' },
  foot: { links: [['Download', '/download'], ['Privacy', '/privacy'], ['Terms', '/terms'], ['Legal notice', '/legal'], ['Contribute', '/contribute'], ['Compare', '/compare'], ['Press', '/press']], note: 'This site loads nothing from elsewhere and sets no cookie.' },
  chat: {
    ana: 'Ana', leo: 'Léo',
    pair: [
      ['ana', '', 5, '😂'], ['leo', 'Heard you laugh', 9],
      ['ana', 'Seen v2 yet?', 20], ['ana', 'It’s so clean', 20, '❤️'], ['ana', 'Free tonight?', 31], ['leo', 'On my way', 32], ['ana', 'Making pancakes', 33],
    ] as Line[],
    rows: [
      ['LAN party', 'Yann: Leave it to me', 'amber', 'group'], ['Sofia', 'Voice message · 0:42', 'rose', ''], ['Ivan', 'Thanks, it works', 'blue', ''], ['Family', 'Mum: Photo', 'olive', 'group'], ['Noah', 'the cat still sleeps on the keyboard', 'green', ''], ['Yann', 'the server holds', 'slate', ''],
    ],
    poll: { question: 'Which date for the LAN?', options: ['12 April', '19 April', '26 April'] },
    replies: { date: 'The 19th, no question', cable: 'I’ll bring the cable', long: 'The long one this time?', pizza: 'And the pizzas?', mine: 'Leave it to me' },
  },
  security: {
    page: ['Security', 'What QxChat protects, what it does not, and how to report a vulnerability.'],
    title: ['What is', 'protected.'],
    kept: [
      ['Your messages', 'They are encrypted on your device before they leave. The server cannot read them.'],
      ['Your calls', 'Voice, camera and shared screen are encrypted between you.'],
      ['Your files', 'A photo leaves encrypted, like everything else. The server holds a box it cannot open.'],
      ['Who talks to whom', 'We keep no record of it.'],
      ['And in twenty years', 'The encryption already reckons with quantum computers: a message copied today should stay shut.'],
    ],
    open: ['And what', 'is not.'],
    not: [
      ['An unlocked phone.', 'Whoever holds it reads what you read.'],
      ['What they do with it.', 'Once read, a message can be copied, photographed, retold.'],
      ['Being online.', 'The server sees a device connect, and its internet address if nothing hides it.'],
      ['The web page.', 'In a browser, the code comes from the server on every visit. The installed app asks for less trust.'],
      ['Lost recovery words.', 'We cannot make them again. Give them to nobody, not even to us.'],
    ],
    audit: ['Not checked by an', 'outside team yet.'],
    auditText: 'When it has been, it will be written here.',
    report: { title: ['Found a hole?', 'Tell us.'], text: 'Write to us before you speak about it elsewhere. In English or in French.', go: 'Write to contact@qxch.at', rules: 'The rules, in full' },
  },
  download: {
    page: ['Download', 'QxChat 2.0 is in alpha, by invitation. How to get in, and where it runs.'],
    title: { alpha: ['By invitation,', 'for now.'], released: ['QxChat 2.0', 'is here.'] },
    text: { alpha: 'QxChat 2.0 is in alpha. There is nothing to download here yet.', released: 'Free, open source, and in the browser if you would rather install nothing.' },
    go: { alpha: 'Follow the alpha', released: 'See the files' },
    steps: [['Come to the Discord.', 'The alpha is run from there.'], ['Receive an invitation.', 'It is free.'], ['Create your account.', 'A name, a password. No phone number, no email.']],
    where: ['Anywhere,', 'almost.'],
    places: ['Browser', 'Android', 'Windows', 'Linux'],
    note: 'On an iPhone or a Mac, the alpha runs in the browser.',
  },
  contribute: {
    page: ['Contribute', 'QxChat has been open source from the start. Code, translate, try, write: where to begin.'],
    title: ['Make it', 'with us.'],
    text: 'QxChat has been open source from the start, and volunteers make it. You need not know how to code.',
    ways: [['Translate', 'One file a language.', 'client'], ['Try', 'Say what breaks, where, and how.', 'issues'], ['Write', 'The handbook and this site live together.', 'site'], ['Code', 'Rust for the server, Vue for the app.', 'issues']] as [string, string, Repository][],
    where: ['Four repositories.'],
    repos: [['lqxp', 'The server', 'server'], ['client', 'The app', 'client'], ['app', 'On computers and phones', 'appRepo'], ['site', 'This site and the handbook', 'site']] as [string, string, Repository][],
    start: ['The app,', 'at home.'],
    startText: 'You need Bun, and a server to connect to.',
    hello: ['Where', 'to start?'],
    helloText: 'Come and say what you like doing.',
    go: 'Open the Discord',
  },
  press: {
    page: ['Press', 'The QxChat logo, its colours, its typefaces, and what to say about it.'],
    title: ['Writing', 'about QxChat.'],
    text: 'QxChat is a free, open source messenger. Messages are encrypted on the device, and the server cannot read them. Anyone can run their own server. Version 2.0 is in alpha, by invitation.',
    go: 'Take it all (ZIP)',
    logos: { white: 'On a colour', blue: 'On a light ground', black: 'In one colour', icon: 'The icon' },
    rules: 'Leave room around it. Do not stretch it or change its colour. It is there to talk about QxChat, not to pass another service off as it.',
    colours: ['Blue', 'comes first.'],
    names: ['QxChat blue', 'Deep blue', 'Light blue', 'Black', 'White'],
    fonts: 'Two typefaces, both free.',
    who: ['Who makes it.'],
    people: [['kisakay', 'Main owner'], ['Snayz', 'Owner']],
    ask: 'A question? contact@qxch.at',
  },
  compare: {
    page: ['Compare', 'What Discord, Element, Signal, Telegram and WhatsApp say about themselves, with the page where they say it.'],
    title: ['In their', 'own words.'],
    text: 'Each line leads to the service’s own page. Read on 25 December 2026, in alphabetical order.',
    facts: {
      Discord: ['Voice and video calls are end-to-end encrypted, except stage channels.', 'Text messages are not, and there is no plan to.'],
      Element: ['New private rooms are end-to-end encrypted by default.', 'You can run your own server.'],
      QxChat: ['Messages are end-to-end encrypted, with no phone number and no email.', 'You can run your own server.', 'No outside team has checked it yet.'],
      Signal: ['Messages and calls are end-to-end encrypted.', 'You need a phone number to sign up.', 'The server’s code is public.'],
      Telegram: ['Only secret chats, one to one, are end-to-end encrypted.', 'An account is tied to a phone number.'],
      WhatsApp: ['The service offers end-to-end encryption.', 'You need a phone number to sign up.', 'An undelivered message is kept encrypted for up to 30 days.'],
    },
    note: 'Is a line no longer true? Write to contact@qxch.at.',
  },
  documents: {
    privacy: ['Privacy', 'What QxChat knows about you, what it does with it, and what you can change.', 'Text of 1 October 2026, corrected on 25 December 2026'],
    terms: ['Terms', 'The rules of the public server qxch.at. As few as the law allows.', 'Text of 31 October 2026, corrected on 25 December 2026'],
    legal: ['Legal notice', 'Who publishes this site and the public server, and where they are hosted.', 'Text of 31 October 2026, corrected on 25 December 2026'],
    report: ['Report a vulnerability', 'How to tell us, and what we promise in return.', 'Text of 31 October 2026, corrected on 25 December 2026'],
  },
  handbook: {
    page: ['Handbook', 'How QxChat works, and how to run your own server.'],
    text: 'How QxChat works, for those who want to check.',
    search: 'Search the handbook',
    none: 'Nothing like that in the handbook.',
    contents: 'On this page',
    copy: 'Copy',
    previous: 'Before',
    next: 'Next',
    english: 'This page only exists in English for now.',
    pages: {
      'what-is-qxchat': ['What QxChat is', 'The account, rooms, friends, devices, and what the server sees.'],
      'self-hosting': ['Run your own server', 'One program, one settings file, one database.'],
    } satisfies Record<HandbookId, [string, string]>,
  },
  lost: { title: ['Nothing', 'here.'], text: 'This page does not exist, or no longer does.', go: 'Back to the start' },
}

export type Words = typeof en
export default en
