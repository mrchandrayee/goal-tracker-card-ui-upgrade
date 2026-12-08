# Goal Tracker Card UI Upgrade

A responsive, runnable reconstruction of the supplied 12.13-second video using plain HTML, CSS and JavaScript.

## Screen content transcribed from the video
- Heading: **GOAL TRACKER CARD UI UPGRADE**
- Subtitle: `HTML | CSS | JS`
- Two side-by-side examples: Basic Goal Tracker Card and Premium Goal Tracker Card.
- Goal heading: **My Goal**
- Subtitle: **Build a better future**
- Initial progress: **60% Completed**
- Target: **100 Tasks**
- Completed: **60 Tasks**
- Remaining: **40 Tasks**
- Deadline: **Dec 31, 2025**
- Action: **View Details**
- Premium header gradient and circular gradient progress stroke.
- HTML, CSS and JavaScript source-preview panels.

## Working behavior added
- Circular progress ring reflects the current completion percentage.
- View Details opens a goal details panel.
- Slider lets you change completed tasks from 0 to 100.
- Save progress updates both cards, percentage labels, completed/remaining task counts and ring progress.
- Close button hides the details panel.
- More/options buttons also open the details panel.
- Responsive mobile/desktop layout and reduced-motion support.

## Run locally
No dependencies or build process required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Structure
```text
goal-tracker-card-ui-upgrade/
├── index.html
├── css/styles.css
├── js/app.js
└── README.md
```

## Source fidelity notes
The video clearly shows the card titles, goal name, subtitle, 60% progress, target/completed/remaining counts, deadline, View Details buttons and code-panel snippets. The JavaScript panel visibly animates a premium SVG progress stroke from dash offset 590 to 236 over 1200ms. The code panel is small, so the complete original source cannot be transcribed with confidence. This is a complete runnable reconstruction of the visible design and a practical progress-edit interaction, not a byte-for-byte extraction. The shown deadline is reproduced as displayed (Dec 31, 2025), not updated to the current date. Data is local to the page; there is no account, database or server persistence.
