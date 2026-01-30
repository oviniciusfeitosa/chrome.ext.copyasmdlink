# CopyAsMdLink 🚀

**Copy selected text and the current page URL as a Markdown link — instantly.**

CopyAsMdLink is a lightweight browser extension for **Brave / Chrome-based browsers** that lets you turn any selected text (or page title) into a Markdown link using a keyboard shortcut.

Perfect for developers, writers, note-takers, and anyone using Markdown daily.

## ✨ Features

- Copy links in Markdown format: `[selected text](current_url)`
- Smart fallback:
- No selection? → Uses the page `<title>`
- Default shortcut: **Shift + Alt + Y**
- Fully customizable shortcut
- Visual feedback with an animated 👍 confirmation
- Works on any website (including YouTube)

## 🧪 Example

On this page <https://www.youtube.com/watch?v=KVGTlV037l8> select the text `Forget Copilot? Run GLM-4.7 in VS Code FREE (Setup in 60s) 🚀`, press **Shift + Alt + Y**, then paste:

```text
[Forget Copilot? Run GLM-4.7 in VS Code FREE (Setup in 60s) 🚀](https://www.youtube.com/watch?v=KVGTlV037l8)
```

## 📦 Installation (Manual / Developer Mode)

This extension is **not published on the Chrome Web Store**.

### Brave / Chrome

1. Clone this repository:

```sh
git clone https://github.com/oviniciusfeitosa/chrome.ext.copyasmdlink.git
```

1. Open: `brave://extensions( or chrome://extensions )`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select the project folder

Done ✅

## ⌨️ Change the Shortcut

1. Open: `brave://extensions/shortcuts`
2. Find **CopyAsMdLink**
3. Set any key combination you prefer

## 🤝 Why this exists

Because copying links as Markdown should be:

- fast
- simple
- offline
- free
- and not require a paid developer account 😄

## 📄 License

MIT — use it, fork it, improve it.

If you like it, give it a ⭐
