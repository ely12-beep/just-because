import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Eye,
  Plus,
  RotateCcw,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { WAX_PALETTES } from '../data/defaultLetter';
import type { LetterPage, LetterPayload, WaxTone } from '../types/letter';

interface LetterEditorDrawerProps {
  isOpen: boolean;
  letter: LetterPayload;
  copied: boolean;
  shareUrl: string;
  onChange: (next: LetterPayload) => void;
  onClose: () => void;
  onPreviewEnvelope: () => void;
  onCopyLink: () => void;
  onResetDefault: () => void;
}

const WAX_OPTIONS: WaxTone[] = ['blush', 'berry', 'pearl', 'carmine'];

export function LetterEditorDrawer({
  isOpen,
  letter,
  copied,
  shareUrl,
  onChange,
  onClose,
  onPreviewEnvelope,
  onCopyLink,
  onResetDefault,
}: LetterEditorDrawerProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setConfirmReset(false);
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const updateField = <K extends keyof LetterPayload>(
    key: K,
    value: LetterPayload[K]
  ) => {
    onChange({ ...letter, [key]: value });
  };

  const updatePage = (index: number, patch: Partial<LetterPage>) => {
    const nextPages = letter.pages.map((page, idx) =>
      idx === index ? { ...page, ...patch } : page
    );
    updateField('pages', nextPages);
  };

  const addPage = () => {
    const nextPage: LetterPage = {
      id: `page-${Date.now()}`,
      chapterLabel: `Sheet ${letter.pages.length + 1}`,
      body: 'Write another sweet note or favorite memory here.',
    };
    updateField('pages', [...letter.pages, nextPage]);
  };

  const removePage = (index: number) => {
    if (letter.pages.length <= 1) return;
    updateField(
      'pages',
      letter.pages.filter((_, idx) => idx !== index)
    );
  };

  const movePage = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= letter.pages.length) return;
    const nextPages = [...letter.pages];
    const [moved] = nextPages.splice(index, 1);
    nextPages.splice(target, 0, moved);
    updateField('pages', nextPages);
  };

  const activePalette = WAX_PALETTES[letter.waxTone] ?? WAX_PALETTES.blush;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Letter Editor"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#3D1828]/30 backdrop-blur-[2px]"
          />

          {/* Slide-over Studio Panel */}
          <motion.aside
            initial={reducedMotion ? { opacity: 0 } : { x: '100%' }}
            animate={reducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: reducedMotion ? 0.15 : 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[#F0C4D6] bg-[#FFFCFD] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#F4D5E2] bg-[#FFF6FA] px-6 py-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#4A152B]">
                  Letter Studio
                </h2>
                <p className="font-serif text-xs text-[#7D4C60]">
                  Customize your just-because letter and copy a share link
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close letter editor"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#EBC2D3] bg-white text-[#5A243A] transition-colors hover:bg-[#FCE6EF] hover:text-[#3D1828] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A152B]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Form Fields */}
            <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
              {/* Recipient, Sender & Envelope Details */}
              <section className="space-y-4">
                <h3 className="font-display text-lg font-semibold text-[#4A152B]">
                  01. Envelope &amp; Seal
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="block font-serif text-xs font-medium text-[#5A243A]">
                      Recipient Name
                    </span>
                    <input
                      type="text"
                      value={letter.recipientName}
                      onChange={(e) => updateField('recipientName', e.target.value)}
                      maxLength={80}
                      className="w-full rounded-md border border-[#EBC2D3] bg-white px-3 py-2 font-serif text-sm text-[#3D1828] focus:border-[#B93E6C] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="block font-serif text-xs font-medium text-[#5A243A]">
                      Sender Name
                    </span>
                    <input
                      type="text"
                      value={letter.senderName}
                      onChange={(e) => updateField('senderName', e.target.value)}
                      maxLength={80}
                      className="w-full rounded-md border border-[#EBC2D3] bg-white px-3 py-2 font-serif text-sm text-[#3D1828] focus:border-[#B93E6C] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="block font-serif text-xs font-medium text-[#5A243A]">
                      Header Note
                    </span>
                    <input
                      type="text"
                      value={letter.dateLabel}
                      onChange={(e) => updateField('dateLabel', e.target.value)}
                      maxLength={80}
                      className="w-full rounded-md border border-[#EBC2D3] bg-white px-3 py-2 font-serif text-sm text-[#3D1828] focus:border-[#B93E6C] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="block font-serif text-xs font-medium text-[#5A243A]">
                      Seal Stamp (♥ or 1–2 letters)
                    </span>
                    <input
                      type="text"
                      value={letter.waxInitial}
                      onChange={(e) =>
                        updateField('waxInitial', e.target.value.slice(0, 2).toUpperCase())
                      }
                      maxLength={2}
                      className="w-full rounded-md border border-[#EBC2D3] bg-white px-3 py-2 font-display text-base font-semibold tracking-wider text-[#3D1828] uppercase focus:border-[#B93E6C] focus:outline-none"
                    />
                  </label>
                </div>

                {/* Wax Shade Picker */}
                <div className="space-y-2">
                  <span className="block font-serif text-xs font-medium text-[#5A243A]">
                    Wax Seal Shade
                  </span>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {WAX_OPTIONS.map((tone) => {
                      const opt = WAX_PALETTES[tone];
                      const selected = letter.waxTone === tone;
                      return (
                        <button
                          key={tone}
                          type="button"
                          onClick={() => updateField('waxTone', tone)}
                          className={`flex min-h-[40px] cursor-pointer items-center gap-2 rounded-md border px-2.5 py-1.5 font-serif text-xs whitespace-nowrap transition-colors ${
                            selected
                              ? 'border-[#B93E6C] bg-[#FCE6EF] font-medium text-[#4A152B]'
                              : 'border-[#EBC2D3] bg-white text-[#5A243A] hover:border-[#D984A6]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/10"
                            style={{ backgroundColor: opt.base }}
                          />
                          <span className="truncate">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              <hr className="border-[#F4D5E2]" />

              {/* Opening & Pages */}
              <section className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold text-[#4A152B]">
                    02. Letter Pages
                  </h3>
                  <button
                    type="button"
                    onClick={addPage}
                    className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border border-[#E6B5C9] bg-white px-3 py-1.5 font-serif text-xs font-medium text-[#4A152B] whitespace-nowrap transition-colors hover:bg-[#FCE6EF]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add Page</span>
                  </button>
                </div>

                <label className="block space-y-1.5">
                  <span className="block font-serif text-xs font-medium text-[#5A243A]">
                    Opening Salutation
                  </span>
                  <input
                    type="text"
                    value={letter.salutation}
                    onChange={(e) => updateField('salutation', e.target.value)}
                    maxLength={120}
                    className="w-full rounded-md border border-[#EBC2D3] bg-white px-3 py-2 font-display text-lg italic text-[#3D1828] focus:border-[#B93E6C] focus:outline-none"
                  />
                </label>

                <div className="space-y-5">
                  {letter.pages.map((page, idx) => (
                    <div
                      key={page.id}
                      className="space-y-3 rounded-md border border-[#F0C4D6] bg-[#FFF9FB] p-4"
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-[#F4D5E2] pb-2.5">
                        <span className="font-serif text-xs font-medium tabular-nums text-[#5A243A]">
                          Page {String(idx + 1).padStart(2, '0')} of{' '}
                          {String(letter.pages.length).padStart(2, '0')}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => movePage(idx, -1)}
                            disabled={idx === 0}
                            aria-label={`Move page ${idx + 1} up`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#6B3349] transition-colors hover:bg-[#FCE6EF] disabled:cursor-not-allowed disabled:opacity-35"
                          >
                            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => movePage(idx, 1)}
                            disabled={idx === letter.pages.length - 1}
                            aria-label={`Move page ${idx + 1} down`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#6B3349] transition-colors hover:bg-[#FCE6EF] disabled:cursor-not-allowed disabled:opacity-35"
                          >
                            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removePage(idx)}
                            disabled={letter.pages.length <= 1}
                            aria-label={`Delete page ${idx + 1}`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#6B3349] transition-colors hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-35"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <label className="block space-y-1">
                          <span className="block font-serif text-xs text-[#6B3349]">
                            Page Subtitle
                          </span>
                          <input
                            type="text"
                            value={page.chapterLabel}
                            onChange={(e) =>
                              updatePage(idx, { chapterLabel: e.target.value })
                            }
                            className="w-full rounded border border-[#EBC2D3] bg-white px-2.5 py-1.5 font-serif text-xs text-[#3D1828] focus:border-[#B93E6C] focus:outline-none"
                          />
                        </label>

                        <label className="block space-y-1">
                          <span className="block font-serif text-xs text-[#6B3349]">
                            Optional Heading
                          </span>
                          <input
                            type="text"
                            value={page.heading ?? ''}
                            placeholder="Leave blank for prose only"
                            onChange={(e) =>
                              updatePage(idx, {
                                heading: e.target.value || undefined,
                              })
                            }
                            className="w-full rounded border border-[#EBC2D3] bg-white px-2.5 py-1.5 font-serif text-xs text-[#3D1828] placeholder:text-[#B88C9E] focus:border-[#B93E6C] focus:outline-none"
                          />
                        </label>
                      </div>

                      <label className="block space-y-1">
                        <span className="block font-serif text-xs text-[#6B3349]">
                          Message Prose (separate paragraphs with a blank line)
                        </span>
                        <textarea
                          rows={5}
                          value={page.body}
                          onChange={(e) => updatePage(idx, { body: e.target.value })}
                          className="w-full rounded border border-[#EBC2D3] bg-white px-3 py-2 font-serif text-sm leading-relaxed text-[#3D1828] focus:border-[#B93E6C] focus:outline-none"
                        />
                      </label>

                      <label className="block space-y-1">
                        <span className="block font-serif text-xs text-[#6B3349]">
                          Optional Highlighted Quote
                        </span>
                        <input
                          type="text"
                          value={page.pullQuote ?? ''}
                          placeholder="Centered pull quote for this sheet"
                          onChange={(e) =>
                            updatePage(idx, {
                              pullQuote: e.target.value || undefined,
                            })
                          }
                          className="w-full rounded border border-[#EBC2D3] bg-white px-2.5 py-1.5 font-serif text-xs italic text-[#3D1828] placeholder:text-[#B88C9E] focus:border-[#B93E6C] focus:outline-none"
                        />
                      </label>
                    </div>
                  ))}
                </div>
              </section>

              <hr className="border-[#F4D5E2]" />

              {/* Closing & Share URL */}
              <section className="space-y-4">
                <h3 className="font-display text-lg font-semibold text-[#4A152B]">
                  03. Sign-Off &amp; Postscript
                </h3>

                <label className="block space-y-1.5">
                  <span className="block font-serif text-xs font-medium text-[#5A243A]">
                    Closing Line
                  </span>
                  <input
                    type="text"
                    value={letter.closingLine}
                    onChange={(e) => updateField('closingLine', e.target.value)}
                    maxLength={120}
                    className="w-full rounded-md border border-[#EBC2D3] bg-white px-3 py-2 font-serif text-sm italic text-[#3D1828] focus:border-[#B93E6C] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="block font-serif text-xs font-medium text-[#5A243A]">
                    Optional P.S. Note
                  </span>
                  <textarea
                    rows={2}
                    value={letter.postscript}
                    onChange={(e) => updateField('postscript', e.target.value)}
                    maxLength={400}
                    className="w-full rounded-md border border-[#EBC2D3] bg-white px-3 py-2 font-serif text-sm text-[#3D1828] focus:border-[#B93E6C] focus:outline-none"
                  />
                </label>

                <div className="space-y-1.5 pt-2">
                  <span className="block font-serif text-xs font-medium text-[#5A243A]">
                    Direct Shareable Link
                  </span>
                  <input
                    type="text"
                    readOnly
                    value={shareUrl}
                    onFocus={(e) => e.currentTarget.select()}
                    aria-label="Shareable letter URL"
                    className="w-full rounded-md border border-[#EBC2D3] bg-[#FFF5F9] px-3 py-2 font-serif text-xs text-[#6B3349] focus:outline-none"
                  />
                </div>
              </section>
            </div>

            {/* Sticky Studio Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F4D5E2] bg-[#FFF6FA] px-6 py-4">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-2 font-serif text-xs text-[#7D4C60] whitespace-nowrap transition-colors hover:text-[#3D1828]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Default</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetDefault();
                      setConfirmReset(false);
                    }}
                    className="min-h-[36px] cursor-pointer rounded-md bg-[#4A152B] px-3 py-1.5 font-serif text-xs font-medium text-white whitespace-nowrap"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="min-h-[36px] cursor-pointer rounded-md px-2.5 py-1.5 font-serif text-xs text-[#7D4C60] whitespace-nowrap hover:text-[#3D1828]"
                  >
                    Cancel
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onPreviewEnvelope}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-md border border-[#E6B5C9] bg-white px-3.5 py-2 font-serif text-xs font-medium text-[#4A152B] whitespace-nowrap transition-colors hover:bg-[#FCE6EF]"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Preview Envelope</span>
                </button>

                <button
                  type="button"
                  onClick={onCopyLink}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-md px-4 py-2 font-serif text-xs font-medium text-white whitespace-nowrap transition-opacity hover:opacity-92"
                  style={{ backgroundColor: activePalette.buttonBg }}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Share Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
