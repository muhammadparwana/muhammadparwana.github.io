# Muhammad Parwana — Professional Bright Gaming Studio Website

## Ye website kis liye hai?
GitHub Pages ke liye one-page gaming website + separate Privacy Policy aur Terms & Conditions pages.
Color palette bright, blue/orange/white hai. Hero mein actual Google Play game screenshot laga hai aur agar screenshot load na ho to original local illustrated SVG (`assets/driving-world.svg`) nazar ayega. Game cards mein bhi original Play Store screenshots remote URLs se load hoti hain; load issue par local SVG fallbacks hain.

## Upload ka tareeqa
1. ZIP ko **extract** karein.
2. GitHub par ek repository banayein, misaal `username.github.io` (username ko apne exact GitHub username se replace karein).
3. Extracted folder ki **andar wali saari files aur assets folder** repository root mein upload karein. ZIP file direct upload na karein.
4. GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save**.
5. Publish hone ke baad URLs (agar repository `username.github.io` hai):
   - Homepage: `https://username.github.io/`
   - Privacy: `https://username.github.io/privacy.html`
   - Terms: `https://username.github.io/terms.html`
   Agar repository normal project hai, URL mein `/repository-name/` bhi ayega.

## Editing — bohat easy
- `content.js`: studio name, tagline, description, contact email, game cards, screenshots, Google Play links aur social links.
- `privacy.html`: Privacy Policy ke text ko direct edit karein.
- `terms.html`: Terms, trader address, phone, name aur legal text edit karein.
- `style.css`: color palette, sections, typography, mobile view.
- `assets/logo.svg`: placeholder MP logo ko apne original logo se replace karein.
- `assets/driving-world.svg`: local fallback illustration. Agar UI-free actual Unity/Blender render hai to `assets/hero.jpg` daal kar `index.html` mein hero image source change karein.

## New game add/delete
`content.js` mein `games` array mein is tarah naya object add karein:
```js
{
  "title": "Your New Game",
  "category": "Car",
  "desc": "Short game description",
  "url": "https://play.google.com/store/apps/details?id=your.package.id",
  "image": "assets/my-new-game.jpg",
  "fallback": "assets/car-fallback.svg"
}
```
Category ke liye `Car`, `Van`, `Truck`, `Bus` use karein; filter options HTML mein edit kar sakte hain.
Game delete ke liye uska poora object remove karein.

## Privacy Policy aur Trader compliance ke IMPORTANT checks
- `terms.html` mein trader name/address/phone Play Console ke screenshots ke mutabiq type kiye gaye hain; upload se pehle spelling aur phone dobara verify karein.
- `privacy.html` mein 7 ad networks **potential** providers ke taur par listed hain. Yeh sab SDK is console ke har game mein installed hone ki tasdeeq nahi hui. Apni games ke actual Unity SDKs, Google Play Data Safety aur age-targeting ke hisaab se policy ko update karein.
- Firebase Analytics aur Crashlytics sections bhi "where integrated" hain; apne actual game SDKs se match karein.
- Terms mein in-app purchases ka section **conditional** hai; agar aapke sab games ads-only hain, is section ko us hisaab se edit karein.
- Google Play Trader status ko account ke ilawa har relevant game ki App content settings mein check karein, self-certification aur Terms URL bhi complete karein.
- Public terms page par verified contact details sab users ko nazar aayengi. Agar legal privacy concern ho to Play Console ke requirements ko samajh kar hi publish karein.

## Website files
index.html | style.css | content.js | script.js | privacy.html | terms.html | assets/logo.svg | assets/driving-world.svg | assets/*-fallback.svg
