# Chitthi

A 3D inland letter: type it, fold it, stamp it, post it, share it as a link. Choose a chitthi, a postcard, an invitation or an official letter.

## Host it
Upload everything in this folder to a folder called `chitthi` in the site that serves nishtek.in, so it opens at https://nishtek.in/chitthi/. All paths are relative; there is no server and no build step. If you host it elsewhere, change the `og:image` and `og:url` lines in `index.html` (WhatsApp previews need a full address).

It must be served over http(s). Opening `index.html` straight from disk is not supported.

## Privacy
The letter is compressed into the part of the link after `#`, which browsers do not send to the server. It is compressed, not encrypted: anyone with the link can read it. Drafts and sent letters stay in the sender's own browser.

The television plays a YouTube video. Nothing is loaded from YouTube until the visitor turns the knob; after that YouTube's own privacy terms apply. Turning the TV off or leaving it removes the player.

## Credits
- Sound: made with [earshot](https://github.com/Leonxlnx/earshot) (sounds modelled on public-domain recordings) and the Web Audio API.
- Fonts (SIL OFL 1.1, see `fonts/OFL.txt`): Courier Prime (typed English), Tiro Devanagari Hindi (typed Hindi and interface), Kalam (Hindi handwriting), Damion (English handwriting). The logo and painted boards are lettered in Yatra One (SIL OFL 1.1), stored as drawn shapes.
- Libraries: three.js r188 (MIT), GSAP 3.15.1 (GreenSock standard licence), fflate 0.8.4 (MIT). See `LICENSES.txt`.
- Gate, building, postman and envelope artwork: supplied by Nishkam Bhatia, cut out and repainted with Chitthi's own sign, stamp and marks.
- Room, people, objects, the bicycle stamp, the postmark and the logo are original and made in code.

Vibecoded by Hemal Shah
