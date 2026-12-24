# A Kingdom of Thorns

A dark faerie romance for phone and computer. Eighteen chapters, six courts, four love stories, twelve endings, and optional evenings of side quests, dates and gifts.

![The masked ball](art/preview/ball.webp)

## Play it

**On the web (GitHub Pages)**
1. Upload everything in this folder to a repository. GitHub's upload page takes 100 files at a time, so send the `art` and `audio` folders as separate uploads.
2. Open **Settings → Pages**, choose **Deploy from a branch**, then **main** and **/ (root)**, and save.
3. After a minute or two the game is at `https://YOUR-NAME.github.io/YOUR-REPO/`.

**One-file version:** run `node build-single-file.js` to make `A-Kingdom-of-Thorns.html`, which holds the whole game.

**Install on a phone:** open the web link, then *Share → Add to Home Screen* (iPhone) or *Install app* (Android). It then plays offline.

**On a computer without the internet:** double-click `index.html` or `A-Kingdom-of-Thorns.html`.

## Controls

| | Phone | Computer |
|---|---|---|
| Next line | Tap | Click, Space, Enter or → |
| Choose | Tap | Click or 1 to 6 |
| Menu | ☰ | Esc |

## Changing the story

The script is plain text in `js/story/arc1.js` to `arc6.js`, and the optional evenings are in `side.js`:

```
auren(smile): You can breathe now.        a character speaks, with an expression
> I should be frightened.                 the heroine's thoughts
? He's waiting for an answer.             a choice
* "I trust you." {auren.t+5} -> label     an option, its effect, where it goes
@bg garden     @music romance     @cg kiss_auren
```

After editing, run `node build-single-file.js` to rebuild the one-file version, and change `thorns-2` in `sw.js` so that installed copies update.

## Optional evenings

After chapters 4, 7, 8, 9 and 15, choose **Stay a while**. You have time for two things: a side quest or a date. Quests can turn up gifts, which you give from the **Bonds** screen. All of this moves a separate closeness score (the rose), so it never changes the main story or its endings.

## Credits

Original story, characters, music and sound, created for this game. Character and background paintings were made with AI image tools for this project. Fonts: Crimson Text (SIL Open Font License) and Latin Modern (GUST Font License).
All characters in romances are adults. Contains dark romance and sensual scenes (non-graphic), fantasy violence and grief.
