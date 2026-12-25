# trivial-pursuit-question-deck

Sixes: a swipeable quiz deck of 100 cards and 600 original general knowledge questions, aimed at adults in the UK. Not affiliated with Trivial Pursuit.

Open `index.html` in a browser. Tap a question to show its answer, swipe or use the arrow keys to change card, and press Shuffle for a new order.

The questions are in the `S` array in `index.html`, one `question|answer` per line, 100 lines for each of the six subjects. Card n uses line n from each subject. If you change the number of cards, update `N` too.

To check the page, run `node test/deck.test.js` (needs Playwright).
