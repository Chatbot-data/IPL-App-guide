# IPL Chatbot: Code & App Guide

A companion website for my MSc project, the **IPL Data-Query Chatbot**. It shows every source file of the project as readable HTML and explains how to turn the project into an app. Built with **Tailwind CSS** and published with **GitHub Pages**.

**Live site:** https://chatbot-data.github.io/IPL-chatbot-app-guide/

| Page | File | Content |
|---|---|---|
| Home | `index.html` | What the chatbot does, how a question flows through the code, all links |
| Code | `code.html` | All project files with highlighting, line counts, Copy, Raw and GitHub links |
| Convert to App | `app-guide.html` | Five ways: installable web app (PWA), Android APK, app stores, Capacitor, Streamlit |

Main project: https://github.com/Chatbot-data/IPL-chatbot-site · website https://chatbot-data.github.io/IPL-chatbot-site/

## Files

```
index.html, code.html, app-guide.html   the pages
input.css            Tailwind source (directives, components, code colours)
output.css           compiled Tailwind CSS used by the pages
tailwind.config.js   theme colours, fonts and content paths
site.js              menu, copy buttons, open/close files, "On this page" highlight
favicon.svg, .nojekyll, package.json
```

Every file sits in the top folder, so the site can be uploaded with GitHub's **Add file → Upload files**.

## Changing the styles

```bash
npm install
npm run build      # rebuild output.css
```

## Publishing with GitHub Pages

1. Create a public repository named `IPL-chatbot-app-guide` and upload all the files.
2. Settings → Pages → Source: **Deploy from a branch**, Branch: **main** / **(root)** → Save.
3. After 1–2 minutes the site is live at `https://chatbot-data.github.io/IPL-chatbot-app-guide/`.

---
Mahanandi Reddy · MSc Computer Science · University of East London · 2026
