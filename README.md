# 💜 A Special Gift For ARVI — School Sister Appreciation Website

Created with love by **MOHIT SHARMA**.

A futuristic, holographic, mobile-friendly digital surprise built using pure **HTML5**, **CSS3**, and **vanilla JavaScript**—with zero external dependencies or backend required.

---

## 📁 Project Structure

```text
arvi-sister-gift/
├── index.html   # Main structure, welcome gift screen, appreciation cards & letter
├── style.css    # Deep midnight & holographic cyan/violet glassmorphism styling + 3D CSS
├── script.js    # Interactive gift box, sparkle bursts, scroll animations & Web Audio ambience
└── README.md    # Setup, customization & GitHub Pages deployment guide
```

---

## 1. How to Open the Website Locally
1. Download and extract the project folder (`arvi-sister-gift`).
2. Double-click **`index.html`** to open it directly in any web browser (Chrome, Edge, Safari, Firefox).
3. Click **"OPEN YOUR SURPRISE ✨"** to launch the experience!

---

## 2. How to Change the Sister's Name
1. Open **`index.html`** in any text editor (Notepad, VS Code, etc.) and replace **`ARVI`** with the desired name.
2. Open **`script.js`** and update `sisterName` inside `EXPERIENCE_CONFIG` at the top of the file:
   ```js
   const EXPERIENCE_CONFIG = {
     sisterName: "ARVI",
     creatorName: "MOHIT SHARMA",
     ...
   };
   ```

---

## 3. How to Customize Messages and Colors
- **Edit Appreciation Cards & Letter:** Open **`index.html`** and edit the text inside `.appreciate-card`, `#secretMessageCard`, or `.letter-body`.
- **Edit Theme Colors:** Open **`style.css`** and modify the CSS variables inside `:root` at the top of the file:
  ```css
  :root {
    --bg-deep: #040714;
    --accent-cyan: #38bdf8;
    --accent-violet: #a855f7;
    --accent-soft-purple: #d8b4fe;
  }
  ```

---

## 4. How to Upload the Files to GitHub
1. Create a free account or sign in at [github.com](https://github.com).
2. Click the **`+`** icon in the top-right corner and select **New repository**.
3. Name your repository (for example, `for-arvi`), set it to **Public**, and click **Create repository**.
4. Click **uploading an existing file**, drag and drop `index.html`, `style.css`, `script.js`, and `README.md` into the root folder, and click **Commit changes**.

---

## 5. How to Enable GitHub Pages
1. Open your repository on GitHub and click **Settings** (top tab).
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Under **Branch**, select **`main`** and **`/(root)`**, then click **Save**.
5. Wait 1–2 minutes and refresh the page—your live website link will appear at the top!

---

## 6. How to Open the Published Website on a Phone
1. Copy the live GitHub Pages URL (e.g., `https://your-username.github.io/for-arvi/`).
2. Share the link with **ARVI** on WhatsApp, Instagram, or Messages.
3. Tap the link on any Android or iPhone browser—the responsive layout, touch interactions, 3D heart, and Web Audio sound toggle work smoothly on mobile!
