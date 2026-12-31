// Every word on the site lives here. Edit freely; the layout adapts.

export const chapters = [
  { id: 'welcome', label: 'Cover' },
  { id: 'appreciation', label: 'Little things' },
  { id: 'funny', label: 'Funny corner' },
  { id: 'letter', label: 'A letter' },
  { id: 'finale', label: '2027' },
]

export const welcome = {
  title: ['A Little', 'More Us.'],
  subtitle: 'A tiny scrapbook of an unexpected friendship.',
  message: 'Hey Sans, this little surprise is just for you ♡',
  sticker: ['Made', 'just for', 'you'],
  date: 'December 31, 2026',
  envelopeLabel: 'Sans',
  cta: 'Open your little surprise ♡',
  ctaOpening: 'Opening…',
  ctaOpened: 'Turn the page',
  note: {
    greeting: 'Hey Sans,',
    body: 'this little surprise is just for you ♡ There are a few small pages inside. Take your time with them.',
  },
}

export const appreciation = {
  title: "A few things I've come to appreciate...",
  annotation: 'Little things, but they mean a lot.',
  hint: 'flip me',
  // icon: any key of the ICONS map in components/StickyNote.jsx
  notes: [
    { id: 'personality', icon: 'sun', front: 'Your personality', back: 'Never stop being the person you are.' },
    { id: 'conversations', icon: 'chat', front: 'Your conversations', back: 'Some conversations just make the day better.' },
    { id: 'honesty', icon: 'feather', front: 'Your honesty', back: "It's nice to have someone you can be real with." },
    { id: 'craziness', icon: 'zap', front: 'Your craziness', back: 'Please remain a little crazy. It suits you.' },
    { id: 'understanding', icon: 'puzzle', front: 'Your understanding', back: "It's rare to find someone who gets you." },
    { id: 'presence', icon: 'sprout', front: 'Your presence', back: "I'm genuinely glad our paths crossed." },
  ],
}

export const funny = {
  title: "Okay, enough emotions. Let's be normal again.",
  warning: {
    label: 'Warning:',
    text: 'Our conversations may have absolutely no logical direction.',
    action: 'show me the map',
    mapStart: 'start',
    mapEnd: '...what were we saying?',
  },
  sideEffects: {
    label: 'Side effects of this friendship:',
    items: ['random laughter,', 'unexpected discussions,', 'and questionable jokes.'],
    action: 'run a check-up',
    result: 'Diagnosis: all three. No known cure.',
  },
  status: {
    label: 'Friendship status:',
    text: 'Upgraded without any prior notification.',
    action: 'install update',
    result: '100% installed. Cannot be undone.',
  },
  complaint: {
    label: 'Official complaint:',
    text: 'We should have become this close earlier.',
    action: 'submit complaint',
    stamp: 'Approved',
    result: 'Reviewed. We fully agree.',
  },
  moreButton: 'One more thing...',
  popup: "Yes, Sans. You're stuck with this friendship now. No refunds. 😂",
  popupClose: 'Fine, I accept',
}

export const letter = {
  title: "A letter I probably wouldn't say out loud...",
  envelopeLabel: 'For Sans',
  open: 'Open the letter',
  skip: 'Show the whole letter',
  // Three folds of the paper; each fold holds one or more paragraphs.
  folds: [
    [
      'Hey Sans,',
      "It's honestly funny how things work sometimes. We first met back in 12th standard, and over time we just remained normal friends. I never really expected that we'd become this close.",
    ],
    [
      "But somehow, these last couple of months have been different. We've shared so many things, talked about so much, and gotten to know each other in ways I didn't expect.",
      "I just want you to know that I'm genuinely happy we got closer. Sometimes people become an important part of your life without any big announcement or special occasion. They just slowly become someone whose conversations you look forward to.",
    ],
    [
      "And well, congratulations, you've officially become one of those people!",
      'I hope you never lose that smile, that craziness, and all the little things that make you YOU.',
      'Thank you for being a wonderful friend. ❤️',
    ],
  ],
  signature: '— Yash ♡',
}

export const finale = {
  title: 'And now, a brand-new chapter begins...',
  greeting: ['Happy New Year', '2027!'],
  dear: 'Dear Sans ♡',
  paragraphs: [
    'May this year bring you happiness that stays, success that makes you proud, beautiful experiences, unexpected adventures, and countless reasons to smile.',
    'Keep growing, keep shining, keep being yourself.',
    "Here's to more memories together!",
  ],
  calendarNote: 'day one!',
  button: 'Close the scrapbook ♡',
}

export const secret = {
  coverTitle: 'A Little More Us.',
  // Three folds, like the letter.
  folds: [
    ["Some friendships don't need a long history to become special."],
    [
      "I'm genuinely glad that our paths crossed back in 12th standard, and even happier that we got closer when we least expected it.",
    ],
    [
      "Here's to more conversations, more laughter, more random moments, and more memories in 2027.",
      'Stay awesome, Sans. ♡',
    ],
  ],
  footer: 'Made with care, just for you.',
  reopen: 'open the scrapbook again',
}

export const music = {
  src: '/audio/background-music.mp3',
  volume: 0.35,
}
