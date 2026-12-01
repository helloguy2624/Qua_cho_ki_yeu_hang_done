# Four Box 4U — A Little Gift for Hằng

A personalized, handmade-style digital scrapbook graduation gift website for Hằng's Grade 12 graduation photoshoot.

## Project Structure

```text
four-box-4u/
  index.html            # Main single-page scrapbook experience
  css/
    style.css           # Core scrapbook theme, typography, layout, responsive rules
    animations.css      # Gentle animations, transitions, hover & floating effects
  js/
    app.js              # App initialization, dynamic rendering of cards/strips/sections
    navigation.js       # Screen & section navigation, modal/drawer transitions
  data/
    content.js          # Structured content (boxes, polaroids, letters, wishes)
    wishes.txt          # Graduation wishes & notes
  assets/
    images/             # Custom photos/images (easy to drop in and replace)
    fonts/              # Optional local fonts (fallback to Google Fonts)
    music/              # Optional background music for future phases
  references/           # Place visual reference screenshots here
  README.md
```

## Running Locally

Because the site uses standard HTML5, CSS3, and vanilla JavaScript (with ES modules or simple script tags), you can run it with any static HTTP server.

Using Python:
```bash
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.
