# Development plan
 
Finish each phase's "Done when" before starting the next.
 
## Phase 0: Setup
Tools: VS Code, Git, Node.js 22.
 
Folders (Windows PowerShell):
 
    mkdir src, src\reader, src\import, src\storage, src\styles, scripts, test\unit, test\browser, test\fixtures, docs
 
macOS/Linux:
 
    mkdir -p src/{reader,import,storage,styles} scripts test/{unit,browser,fixtures} docs
 
Project:
 
    git init
    npm init -y
    npm pkg set type=module
    npm install -D eslint @eslint/js globals
 
Done when: first commit is made.
 
## Phase 1: Swipe reader
    npm install gsap
 
- [x] `server.js` using Node's built-in http module
- [x] `src/index.html`, `src/app.js`, `src/styles/main.css`
- [x] Vertical swipe and arrow keys over sample passages
 
Done when: you can swipe sample text on a phone-sized screen.
 
## Phase 2: Import and save
    npm install pdfjs-dist fflate
 
- [ ] TXT, then EPUB (fflate unzips it), then PDF
- [ ] Split text into cards at sentence boundaries
- [ ] IndexedDB: books, progress, bookmarks
- [ ] Library screen with "Continue reading"
 
Done when: a reloaded book opens where you left it.
 
## Phase 3: Offline and checks
    npm install -D @playwright/test
    npx playwright install chromium
 
- [ ] Service worker and web app manifest
- [ ] Unit tests with `node --test`, one browser test
- [ ] `scripts/build.js` to create `dist/`
- [ ] GitHub Actions for lint and tests
 
Done when: the app opens and reads offline.
 
## Phase 4: Android
Also install JDK 21 and Android Studio (SDK Platform 36).
 
    npm install @capacitor/core @capacitor/android
    npm install -D @capacitor/cli
    npx cap init "Book Reel" com.example.bookreel --web-dir dist
    npm run build
    npx cap add android
    npx cap sync android
 
Run `npm run build` only after `scripts/build.js` exists and is set as the `build` script.
 
Done when: the debug APK imports and reads a book on a real phone.
 
## Phase 5: Extras, one at a time
- [ ] OCR for scanned PDFs: `npm install tesseract.js`
- [ ] Narration with Web Speech (Android needs a native bridge)
- [ ] Discover and cover lookup through the server
- [ ] Sign-in and sync: `npm install @supabase/supabase-js`
- [ ] Deploy to Vercel
