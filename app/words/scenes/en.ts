/** A title, a text, and what the drawing shows, for those who do not see it. */
type Moment = [title: string, text: string, alt: string]

/*
 * Every text of the moving drawings, at the top of six pages of the handbook.
 *
 * Everything can be changed here: the sentence, the names, the titles, the texts.
 * The numbers follow by themselves. Between braces, the site puts the value:
 *   {ana} {leo}      the names below
 *   {count}          "Seven signs, seven bytes", counted in the sentence
 *   {text} {around} {zeros} {signature} {envelope}   the sizes, in bytes
 * In a label of the drawing, **two stars** make it bold.
 * Each moment is written: [title, text, description for those who do not see the drawing].
 */
const en = {
  /** The sentence in the bubble, until the reader writes theirs. 1,024 bytes at most. */
  sentence: 'Free tonight?',
  time: '14:31',
  names: { ana: 'Ana', leo: 'Léo' },

  /** The numbers written in words; above, in digits. */
  numbers: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen'],
  signs: ['{n} character', '{n} characters'] as [string, string],
  bytes: ['{n} byte', '{n} bytes'] as [string, string],
  wide: 'An accent or an emoji takes several.',

  skip: 'Skip to the text',

  /** Page "The path of a message". */
  message: {
    moments: [
      ['{ana} writes to {leo}.', 'Follow the sentence to the end. For now it exists in clear only on {ana}’s device.', 'A large message bubble at the right edge of {ana}’s screen: “{sentence}”.'],
      ['{count}.', 'A byte is a number from 0 to 255, written here with two characters. Your “{first}” becomes {firstBytes}.{wide}', 'The bubble has opened into squares, one for each byte: {hex}.'],
      ['MLS makes them unreadable.', 'Every byte becomes another. The key comes from the chat and serves for this message alone. This is a demonstration: your browser encrypts with the same algorithm and a key drawn at random.', 'The same squares have changed colour and value.'],
      ['{ana}’s device signs.', 'The signature is much longer than the sentence. It tells {leo} that the message comes from {ana} and that nobody touched it.', 'Seen from further away, these squares are a small group in rows of 64. {around} bytes surround them, {signature} bytes of signature follow.'],
      ['Always {envelope} bytes.', 'Zeros fill the room that is left. An “ok” and a text of a thousand letters end up the same size.', 'The square of 64 by 64 is complete: {text} of text, {around} around it, {signature} of signature, {zeros} zeros, {seals} for the two seals.'],
      ['Nothing sticks out.', 'A second encryption covers everything: the sentence, the signature, the zeros and the number of the chat. From outside, one block is left.', 'The colours are gone. What is left is a solid block of a single colour.'],
      ['A token pays for it.', 'The Guichet signed it beforehand without seeing its number, so it cannot recognise it. The label says where to file the block. No name on either.', 'The block travels with a label of {label} bytes above it and a token of {token} bytes below.'],
      ['The Poste files one more block.', 'This is what the server sees: blocks of one size, under labels that change every hour. It cannot read them. It keeps them for seven days at most.', 'Hundreds of identical blocks, one row for each hour. {ana}’s is among them, at 14:00; nothing sets it apart.'],
      ['{leo} asks for labels.', 'Never for a name. Sometimes the block of another chat comes too. The device checks the code on each label and keeps only what is its own.', 'Three blocks have reached {leo}. Only one label carries the right code, the one in the middle.'],
      ['{leo}’s device opens it.', 'It takes off the envelope, checks {ana}’s signature and decrypts. The colours come back, then everything that is not the sentence goes.', 'The block has its colours back: the text, what surrounds it, the signature, the zeros and the seals.'],
      ['{leo} reads the sentence.', 'The same, down to the byte. Between the two devices, the server only had one block among the others.', 'The same bubble, “{sentence}”, at the left edge of {leo}’s screen.'],
    ] as Moment[],
    /** What a screen reader says of the bubble, and the discreet sign under it. */
    field: 'The sentence in the bubble. Write your own.',
    change: 'Write your own in the bubble.',
    hour: '{h}:00',
    top: '**{text}** the sentence, **{around}** around it',
    end: '**{seals}** for two seals',
    signature: 'signature',
    zeros: 'zeros',
    label: '**{label}** label',
    token: '**{token}** token',
  },

  /** Page "Check a friend". The eight words come from the keys of the drawing (app/scenes/model.js): they are not changed here. */
  verify: {
    moments: [
      ['Two keys, one chat.', '{ana} and {leo} each have their own. It says who is writing, and fits in 32 bytes.', 'Two blocks of 32 squares, one byte in each square: {ana}’s key and {leo}’s.'],
      ['Each key gives four words.', 'Nobody reads out 64 bytes over the phone. So the app computes a fingerprint, then four English words for each key.', 'The two blocks have become eight bars with a word on each: {anaWords}, then {leoWords}.'],
      ['{leo} sees the same ones.', 'The other device does the same computation with the same two keys. The order does not depend on who is looking.', 'Two columns, {ana}’s and {leo}’s, with the same eight words.'],
      ['Read them out loud.', 'On the phone or face to face, wherever you recognise each other. A written message is not enough.', 'Row after row, the two columns join: the word is the same on both sides.'],
      ['Somebody is between you.', 'A link was intercepted, and this person gave each of you their own key. Everything is encrypted, but with them.', 'A red band separates the columns. It has replaced four words on each side with its own: {betweenWords}.'],
      ['The words give them away.', 'Their key gives other words. {ana} reads “{anaFirst}”, {leo} reads “{betweenFirst}”: stop there.', 'The two columns no longer line up: no row carries the same word.'],
      ['Eight equal words: nobody between you.', 'Then mark your friend as verified. If their key ever changes, the app warns you.', 'The red band is gone. The eight words are one wall again.'],
    ] as Moment[],
  },

  /** Page "Groups". */
  group: {
    moments: [
      ['Sixteen devices, one key.', 'A cell at the bottom is a device, the one at the top is the key of the group. In between, each key serves all the cells it covers.', 'A wall of five rows. Sixteen cells at the bottom. Each row above has half as many, up to a single one as wide as the wall.'],
      ['Each knows its own column.', 'A device has its own key and all those above it, not those of the others. Here are {leo}’s five.', 'Five cells are lit: {leo}’s and the four above it.'],
      ['{leo} leaves.', 'The five keys {leo} knows must not serve again. That place stays empty, and so do the cells above it.', '{leo}’s column is empty. The five old keys lie below the wall.'],
      ['{ana} makes new ones.', 'Five fresh keys, drawn on {ana}’s device. The last one, at the very top, is the group’s. Everyone must receive it, except {leo}.', '{ana}’s column has changed colour, from the bottom up.'],
      ['Six sendings for fourteen devices.', 'Each is encrypted for a whole branch: four devices, two or a single one. None is encrypted for a key that {leo} knows.', 'Six cells have another colour: two cover four devices, two cover two, two a single one.'],
      ['{leo} only has the old one.', 'What was already read stays. But none of these five keys opens a message written after {leo} left.', 'The whole wall has taken the new colour, except {leo}’s empty place. The five keys below have kept the old one.'],
    ] as Moment[],
    old: 'What {leo} keeps',
  },

  /** Page "What the server stores". */
  stored: {
    moments: [
      ['One sending, three traces.', 'The server files the encrypted envelope. It also notes the number of the sending and that of the token, to refuse duplicates.', 'Three belts of different lengths. At the start of each, a brick of another colour than its neighbours: the traces of one sending.'],
      ['{hours} hours later.', 'The number of the sending is erased. It only served to refuse a sending that arrives twice.', 'This brick has fallen off the end of the shortest belt.'],
      ['On the third day.', 'The number of the token is erased in turn. It did not say who spent it.', 'The one on the second belt has fallen too. One is left.'],
      ['Seven days, no more.', 'The envelope is thrown away, even if nobody came for it.', 'It has left the longest belt too.'],
      ['A week of silence.', 'If nobody writes any more, these belts run empty. One exception: if the operator makes backups, they are encrypted and erased after 30 days.', 'The three belts are empty. Below them, a solid bar has stayed: the account.'],
      ['Your account stays.', 'Until you delete it, or for 180 days without signing in. It holds neither your contacts, nor your groups, nor your messages.', 'The bar of the account fills the whole screen, with what it holds.'],
    ] as Moment[],
    envelope: 'The envelope',
    token: 'The token’s number',
    deposit: 'The sending’s number',
    week: '{week} days',
    days: '{days} days',
    hours: '{hours} h',
    account: 'Your account',
    fields: ['Fingerprint of the identifier', 'Sign-in data', 'Day it was created', 'Week of last sign-in', 'Badges from the server'],
  },

  /** Page "Keys". */
  keys: {
    moments: [
      ['A key of {dh} bytes.', 'X25519 has stood the test of time. This is its public key: one stripe for each byte.', 'Thirty-two tall stripes side by side.'],
      ['The other one has {kem}.', 'ML-KEM-768 is designed to resist a quantum computer. At the same scale, its public key takes {rows} more rows.', 'The first key is now a single row of small squares. Below it, {rows} rows have unrolled.'],
      ['Each gives a secret.', 'With these keys, two devices agree on two secrets. Each is {dh} bytes long, even that of the large key.', 'The {rows} rows have folded into one. Two equal blocks of 32 stripes are left.'],
      ['One key, made of both.', 'QxChat mixes them, with X-Wing. The key of the chat comes from there. If one of the two secrets is missing, it cannot be found again.', 'The two blocks have slid into each other and form a single solid block, 32 bytes long too.'],
      ['A quantum computer would open X25519.', 'None is powerful enough today. But people can record now and wait. ML-KEM-768 would stay shut.', 'The X25519 block has lost its colour. The ML-KEM-768 one has kept it.'],
      ['And if ML-KEM had a flaw?', 'It is recent. X25519 would still protect against today’s computers.', 'The other way round: the ML-KEM-768 block has lost its colour, the X25519 one has kept it.'],
      ['Both have to be opened.', 'Opening only one gives nothing. That is why QxChat joins them instead of choosing.', 'The two blocks form a single solid block again.'],
    ] as Moment[],
    old: '**{dh}** X25519',
    recent: '**{kem}** ML-KEM-768',
    secret: '**{dh}** ML-KEM-768',
    one: '{dh}',
    unit: 'bytes',
  },

  /** Page "Calls". */
  call: {
    moments: [
      ['One second of voice.', '{ana} speaks, stops, then goes on. Follow this second to {leo}’s ear.', 'A sound wave made of bars, with a hole in the middle: the pause.'],
      ['Fifty slices.', 'The device cuts the voice every 20 milliseconds. Loud or soft, each slice weighs {voice} bytes: its size does not give the words away.', 'Each bar has become a column, all of the same height.'],
      ['All the same size.', 'Filling takes them to {slot} bytes, then the encryption adds a seal of 25 to 27.', 'Each column has grown: the voice at the bottom, the filling in the middle, the seal at the top.'],
      ['Encrypted before leaving.', 'The key comes from the chat. Only the devices in the call can compute it.', 'The columns have become solid, in a single colour.'],
      ['The relay copies, unopened.', 'It sends one copy to each person in the call. It does not have the key.', 'The same row of columns, three times: one for {leo}, one for each of the two other people.'],
      ['A silence shows.', 'During a pause, nothing is sent. So the relay knows when somebody speaks, how long the call lasts and from which internet address people connect. Not what is said.', 'The hole of the pause is marked in the three rows.'],
      ['{leo} hears {ana}.', 'The device opens each slice and throws the filling away. A signature, every second, proves that the sound comes from {ana}’s device.', 'The same wave as at the start, with the same pause.'],
    ] as Moment[],
    /** The two other people in the call. */
    people: ['', 'Zoe', 'Noah'],
    voice: '**{voice}** voice',
    filled: '**{fill}** filling',
    sealed: '**{lock}** seal',
    silence: 'nothing',
  },
}

export type SceneWords = typeof en
export default en
