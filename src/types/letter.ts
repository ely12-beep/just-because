export type WaxTone = 'blush' | 'berry' | 'pearl' | 'carmine';

export type LetterStage = 'sealed' | 'opening' | 'reading';

export interface LetterPage {
  id: string;
  chapterLabel: string;
  acrosticLetter?: string;
  heading?: string;
  body: string;
  pullQuote?: string;
}

export interface LetterPayload {
  recipientName: string;
  senderName: string;
  dateLabel: string;
  salutation: string;
  waxInitial: string;
  waxTone: WaxTone;
  pages: LetterPage[];
  closingLine: string;
  postscript: string;
}
