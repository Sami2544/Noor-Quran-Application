# Noor · 15-line Hafezi Quran reader

Open index.html in a modern browser, or serve the folder as a static site. Keep all files together. No database, credentials, packages, or build step are required. Recitation streams from EveryAyah. Bookmarks, the last page, and settings stay in this browser. The Arabic explanation loads when first selected.

## Deploy on Vercel

Create a separate GitHub repository such as noor-reader. Copy the extracted files into its root with index.html at the top level. Import that repository at https://vercel.com/new. Use the Other preset, no build command and the repository root as the output. Never overwrite an existing unrelated project.

## Navigation

Use the chapter, juz or page controls. Type / for search or use arrow keys to change pages. Link directly with #p42 or #2:255. Tap any Arabic word for a transliteration and contextual English gloss. Tap a verse number for its explanation. Use the expand icon for a larger Arabic view, with horizontal scrolling on narrow screens.

## Sources and limits

- Quran.com API v4, chapters and verses/by_chapter with text_uthmani, word glosses, transliterations and Saheeh International (20). The English translation is shown without footnote markers. Short word glosses are aids to study and should be read in context.
- Quran.com QDC mushaf 6 supplies word-level page and line breaks. Qudratullah 15-line layout via https://github.com/Itqan-community/Unified-Quranic-Syntax-Adapted-Database provided header positions for pages 261, 404, 502, 506, 511. Opening pages have seven text lines including the opening formula, the last page is shorter. Other pages have 15 rows counting headers and basmalahs. Uthmani Arabic lettering with IndoPak line breaks is different from a scanned IndoPak Nastaleeq edition. Check your particular print before using this for exact visual memorization.
- Arabic commentary from Tafsir al-Muyassar via https://github.com/spa5k/tafsir_api (ar-tafsir-muyassar).
- Scheherazade New, Lora, Manrope. Font license files included.
- Text and recitation rights remain with their respective providers. Review their terms and obtain any required permissions before public redistribution. Automated checks cover counts and alignment. This digital layout has not received independent scholarly review.

## Practice
Select an ayah in the reader, open Practice, and choose a starting point and session length. Sessions can continue across pages and surahs. Sequence exercises use consecutive groups of three. Gradual recall is self-rated. Writing uses normalized Arabic spelling without requiring diacritics. First-try results stay in local browser storage. Audio needs internet access. Recording needs a supported browser, HTTPS and microphone permission. Temporary recordings are discarded when leaving an exercise.
