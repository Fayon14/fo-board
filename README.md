# fo-board

An AI whiteboard tutor that draws every step of an explanation. Ask a question, snap your homework, or drop in a PDF, slides or notes, and the tutor talks it through while drawing: handwriting, arrows, diagrams, computed graphs and tables, one step at a time, with voice narration.

## Features
- Three modes: Topic, Homework (hint ladder, not an answer dump), Exam prep (notes to run-through plus quiz)
- Two teaching styles: Interactive (teaches a step, then asks you) and Lecture (plays like a video, interrupt anytime)
- Lesson language picker (11 languages)
- Uploads: photos of homework, PDFs, .pptx slides, .txt/.md notes
- Board engine: zones, handwriting reveal, arrows, shapes, computed graphs (the model gives expressions, code plots them), tables, badges, erase
- Voice narration via browser speech, captions, playback controls (play/pause, step scrub, speed)
- Interrupt anytime: your question goes back to the model with the board state, and the lesson continues
- Quiz at the end with got-it / missed-it marks and re-teach on the misses
- Lessons saved in your browser; demo lesson built in

## AI provider
Works with an Fo API key (called over MCP through a small Cloudflare Worker relay) or a Gemini API key directly. Keys are entered in the app's Settings and stored in that browser's localStorage only; nothing is baked into this repo.

## Run
Static site, served by GitHub Pages from this repo. Demo lesson works with no key.
