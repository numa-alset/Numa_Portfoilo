# Numa Alset Developer Folio ⚡️
## A clean, beautiful and responsive website to expose my self

## Portfolio Sections
✔️ Summary and About me\
✔️ My Skills\
✔️ Education\
✔️ My Work Experience\
✔️ My Projects\
✔️ Achievements And Certifications 🏆\
✔️ Contact me\
✔️ GitHub Profile

To view a live example, **[click here](https://numa-alset.vercel.app/)**.

### Docker Commands

```
1) BUILD IMAGE : docker build -t developerfolio:latest .
2) RUN IMAGE: docker run -t -p 3000:3000 developerfolio:latest
```


## Languages (English / Deutsch)

The site is available in English and German. Visitors can switch with the **EN | DE** toggle in the header.

- English content: `src/portfolio.js`
- German content: `src/portfolio.de.js` (only text; images, links and settings are reused from `portfolio.js`)
- Share a direct link in a language with `?lang=de` or `?lang=en`
- Without a parameter, the visitor's last choice or browser language is used

When you add a new job, project or achievement to `portfolio.js`, add its German text to `portfolio.de.js` too — entries without a translation fall back to English.
