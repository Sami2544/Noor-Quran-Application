# Noor · نور

**Read the Quran in a 15-line Hafezi layout and tap any Arabic word to explore its English meaning and transliteration.**

[Open Noor](https://noor-jade-zeta.vercel.app/) · [Try Ayat al-Kursi](https://noor-jade-zeta.vercel.app/#2:255) · [Report an issue](https://github.com/Sami2544/Noor-Quran-Application/issues)

Noor is a browser-based Quran reader for daily reading, vocabulary study and memorization. It covers all 114 surahs and 30 juz across 610 pages. No account is required.

## Start reading

1. Choose a surah, juz or page. You can also search in Arabic or English, or enter a reference such as `2:255`.
2. Tap an Arabic word for a short English gloss. Read the full ayah alongside it for context.
3. Switch between the Saheeh International English translation and Tafsir al-Muyassar in Arabic.
4. Listen to the recitation, bookmark an ayah or expand the reading area to focus on the Arabic text.

On a keyboard, press **/** to search and use **←** or **→** to turn pages. Share a link to a [page](https://noor-jade-zeta.vercel.app/#p42) or an [ayah](https://noor-jade-zeta.vercel.app/#2:255).

## Run your own copy

Noor uses HTML, CSS and JavaScript. The reader requires no package installation, build step, API key or database.

**Without Git** — Choose **Code → Download ZIP** on GitHub, extract the archive and open `Noor-Hafezi/index.html` in a modern browser. Keep the companion scripts, styles and fonts together.

**With Git and Python 3** — Run these commands in a terminal.

```sh
git clone https://github.com/Sami2544/Noor-Quran-Application.git
cd Noor-Quran-Application/Noor-Hafezi
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). Press **Ctrl+C** in the terminal to stop the server.

## Deploy on Vercel

1. [Fork the repository](https://github.com/Sami2544/Noor-Quran-Application/fork) to your GitHub account.
2. [Create a Vercel project](https://vercel.com/new) and import your fork.
3. Apply the settings below and choose **Deploy**.

| Setting | Value |
| --- | --- |
| Framework Preset | Other |
| Root Directory | `Noor-Hafezi` |
| Build Command | Leave empty |
| Output Directory | `.` |

**Getting a 404?** Check that the selected root directory contains `index.html` directly. The repository stores the reader one folder below the top level. Save any changes and redeploy.

For other static hosts, publish the **contents** of `Noor-Hafezi/` together.

## Privacy and connectivity

Bookmarks, reading position and preferences stay in the current browser. Clearing site data can remove them. They do not sync across devices. Recitation streams from [EveryAyah](https://everyayah.com/) and requires an internet connection.

## Text, layout and credits

- [Quran.com](https://quran.com/) provides the Uthmani Arabic text, word meanings, transliterations, Saheeh International translation and page and line data used by the reader.
- [Itqan’s layout database](https://github.com/Itqan-community/Unified-Quranic-Syntax-Adapted-Database) supplies additional surah heading positions.
- Arabic commentary comes from Tafsir al-Muyassar via the [Tafsir API project](https://github.com/spa5k/tafsir_api).
- The bundled fonts are Scheherazade New, Lora and Manrope. See the accompanying font license files in [Noor-Hafezi](./Noor-Hafezi/).

The layout follows IndoPak Hafezi line breaks using Uthmani lettering. Headings and basmalahs count toward the 15 rows. The opening and final pages are shorter. If you rely on exact visual placement for memorization, compare Noor with your printed mushaf. This digital layout has not received an independent scholarly review.

Before republishing, check the applicable permissions for the code, text, translations, commentary, fonts and audio. Each provider retains its own terms.

## Help improve Noor

[Open an issue](https://github.com/Sami2544/Noor-Quran-Application/issues/new) with the page number, surah and ayah, what appeared and what you expected. For text or translation corrections, please include a reliable source. For display problems, include your device and browser.

Maintained by [Sami2544](https://github.com/Sami2544).
