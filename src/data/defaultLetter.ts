import type { LetterPayload, WaxTone } from '../types/letter';

export interface WaxPalette {
  id: WaxTone;
  label: string;
  base: string;
  rim: string;
  highlight: string;
  ink: string;
  buttonBg: string;
  buttonHover: string;
}

export const WAX_PALETTES: Record<WaxTone, WaxPalette> = {
  blush: {
    id: 'blush',
    label: 'Baby Pink',
    base: '#DF6E97',
    rim: '#B84B73',
    highlight: '#F39AB9',
    ink: '#FFF9FB',
    buttonBg: '#C44D79',
    buttonHover: '#AA3C65',
  },
  berry: {
    id: 'berry',
    label: 'Rose Berry',
    base: '#B93E6C',
    rim: '#8B264C',
    highlight: '#D96490',
    ink: '#FFF7FA',
    buttonBg: '#A6335E',
    buttonHover: '#8C274D',
  },
  pearl: {
    id: 'pearl',
    label: 'Rose Quartz',
    base: '#E89AB6',
    rim: '#C47391',
    highlight: '#F8C4D7',
    ink: '#5E233B',
    buttonBg: '#B85478',
    buttonHover: '#9E4264',
  },
  carmine: {
    id: 'carmine',
    label: 'Velvet Rose',
    base: '#9C2B48',
    rim: '#731B32',
    highlight: '#BF4967',
    ink: '#FDF0F3',
    buttonBg: '#9C2B48',
    buttonHover: '#82203A',
  },
};

export const DEFAULT_LETTER: LetterPayload = {
  recipientName: 'iyashi',
  senderName: 'just because ♡',
  dateLabel: 'just because',
  salutation: 'my dearest iyashi,',
  waxInitial: '♥',
  waxTone: 'blush',
  pages: [
    {
      id: 'page-1',
      chapterLabel: 'just because',
      acrosticLetter: 'I',
      body: `I don't think a letter always needs a special occasion to be written or given. sometimes, i just want to remind someone how much they are appreciated, and i think you deserve to hear that, even on an ordinary day. so here's a little something, just because.`,
    },
    {
      id: 'page-2',
      chapterLabel: 'one month',
      acrosticLetter: 'Y',
      body: `Y'know, i know it's only been a month since we started talking. actually, while writing this, i realized that today marks exactly one month. anw, maybe it hasn't been that long, but i'm genuinely glad that i chose to talk to you haha. tbh, i wasn't sure if i wanted to talk to you back then. you just baited me when you posted a story with softly as a bg song haha. but kidding aside, i may not know every little thing about you yet, but i'm looking forward to discovering more of the person you are.`,
    },
    {
      id: 'page-3',
      chapterLabel: 'appreciation',
      acrosticLetter: 'A',
      body: `And i hope you know how much i appreciate you, iyashi. not just for the way you treat me, but for the kind of person you are. you have such a loving heart, and it's something i really admire about you. the way you care, the way you show affection, and the little things you do without probably realizing how much they mean to someone. i hope you never think that those things go unnoticed, kay makita jud na, not just by me but also by the people around you. and i appreciate every bit of it, even the little things you might think aren't worth noticing.`,
    },
    {
      id: 'page-4',
      chapterLabel: 'for you',
      acrosticLetter: 'S',
      body: `Something i also wish for you is to receive the same kindness and love that you so naturally give to the people around you. you deserve to be cared for, listened to, understood, and appreciated, too. dili lang kay ikaw pirmi ang mohatag og love, you deserve to receive it just as much. i hope you know that you can be soft, vulnerable, and simply yourself around me.`,
    },
    {
      id: 'page-5',
      chapterLabel: 'unhurried',
      acrosticLetter: 'H',
      body: `Honestly, i know we still have a lot to learn about each other, and i don't want to rush through any of it. i'd rather take my time getting to know you, hearing your stories, learning about the little things that make you happy, and making more memories along the way. i'm not saying i have everything figured out, but i'm happy that i get to know you a little more each day. we're going smoothly but idk if surely jud haha.`,
    },
    {
      id: 'page-6',
      chapterLabel: 'always',
      acrosticLetter: 'I',
      body: `I hope you take this letter as a little reminder that someone appreciates having you around. you don't have to do anything extraordinary to deserve kind words or thoughtful gestures. you don't need a special occasion to be reminded that you're wonderful, and i don't need one to tell you how much i appreciate you.\n\nthank you for being you, iyashi. i hope this little letter makes you smile, even just a little. ayaw kalimot nga naa kay someone nga proud and happy to have met you. i'm really glad it's you.`,
    },
  ],
  closingLine: 'with love,',
  postscript: '',
};
