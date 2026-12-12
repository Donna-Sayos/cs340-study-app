# CSCI 340 Study Guide

A lightweight, zero-build-step interactive study web application built with plain HTML, CSS, and JavaScript. Designed for fast static hosting (such as Netlify or GitHub Pages) and easy content expansion.

## Features

- **Lecture Flashcards:** Interactive flip cards with keyboard shortcuts (`ArrowLeft` / `ArrowRight` to navigate, `Space` or `Enter` to flip), shuffle support, and custom inline formatting for tables (`{{T:...}}`), Gantt charts (`{{G:...}}`), and resource allocation graphs (`{{R:...}}` / `{{D:...}}`).
- **Per-Lecture Quizzes:** Randomized multi-select quizzes (`QUIZ_N` questions per run) with instant grading and explanations.
- **Custom Multi-Lecture Exams:** Combine any subset of lectures into a balanced practice exam (`EXAM_N` questions per run).
- **In-Class Quizzes (`classquizzes.js`):** Practice with the professor's quizzes individually or combined into a single shuffled session.
- **Midterm & Final Exam Practice (`midterm.js`, `final_guide.js`, `final_practice.js`):**
  - **Midterm Practice Exam:** Configurable multiple-choice count plus optional self-checked written questions.
  - **Spot-the-Trap Game:** Rapid-fire true/false trap-spotting deck with streak tracking.
  - **Topic Bank & Mock Exams:** 160 topic questions and 3 self-scored mock exams.
- **Automatic Acronym Expansion (`acronyms.js`):** Automatically expands recognized OS acronyms inline across cards and questions.
