# Math Games 🧮

**ألعاب الرياضيات** — seven educational Arabic math games in one site, ready for any teacher to use.

Students pick a game by topic from the home page. Teachers can change the questions of every game without code and share them by link.

**▶ Play it:** https://math-games-hazel.vercel.app/

## Games 🎮

| Game | Topic | Folder |
| --- | --- | --- |
| كنز القيمة المنزلية | Place value and patterns | `games/place-value` |
| لعبة جمع عددين | Addition | `games/balloons` |
| خلية النحل | Addition properties | `games/beehive` |
| اجمعي العسل | Subtraction and fact families | `games/honey` |
| مترو الرياض | Two-digit subtraction | `games/metro` |
| شجرة الأصدقاء | Data displays and probability | `games/friends-tree` |
| لعبة المتاهة | Mixed review | `games/maze` |

## Features💡

- **For any teacher:** no school name, logo, teacher name, account or login.
- **Girls / boys wording:** one switch on the home page changes how all the games speak to students. Shared links carry the choice.
- **Fully Arabic, right-to-left:** Eastern Arabic digits and equations that read right to left.
- **No-code question editor:** for each game, add, delete, reorder and duplicate questions, and pick the correct answer, all from the browser.
- **Share by link:** the link carries only what the teacher changed, so it stays short and needs no server.
- **Save and load question sets** as JSON files to reuse them across lessons or move them to another device.
- **Responsive:** works on classroom projectors, laptops and phones.

## Project structure🛠️

| File | Description |
| --- | --- |
| `index.html` | Home page, with the list of games (`GAMES`) |
| `games/<name>/index.html` | The game |
| `games/<name>/edit.html` | Question editor |
| `games/<name>/questions.js` | Default questions, plus saving and link-sharing helpers |
| `games/<name>/link-base.js` | Dictionary for the short links. Do not change it after publishing, or old links stop working |
| `shared/short-link.js` | Makes and reads the short share links |
| `shared/voice.js` | Girls / boys wording, with the word list (`WORDS`) |
| `shared/` | Styles, icon and sounds used by all the games |

**To add a game:** put its folder in `games/`, then add one line to `GAMES` in `index.html`.

## Screenshot 📲

<!-- Add screenshots by uploading them on GitHub -->

## Tech💻

Plain HTML, CSS and JavaScript: no frameworks and no dependencies.
