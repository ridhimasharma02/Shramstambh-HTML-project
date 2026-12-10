# Shram Stambh (श्रम स्तंभ)

Shram Stambh means "pillar of labour". It's a small website for daily-wage and contract workers in India (masons, helpers, painters, house workers, farm and factory workers) where they can look for work, check what a fair wage is, learn about their rights and find helpline numbers. Everything is in English and Hindi.

The website itself is built with only HTML and CSS: none of the pages has a `<script>` tag. The job filter, the FAQ, the audio and the form checks all work with plain HTML and CSS. For the JavaScript part of the syllabus there's a separate file, `js/fundamentals.js`, which works on the site's own job data (more on that below).

## Team

- Ridhima Sharma
- Manish Pathak
- Anand Raj

## Running it

The quickest way is to double-click `index.html`. Everything works except the video captions, because browsers block caption files on pages opened straight from the disk.

To get the captions too, open the folder in VS Code, install the **Live Server** extension, then right-click `index.html` and choose **Open with Live Server**. The site opens at http://127.0.0.1:5500.

## The pages

- `index.html`: home page with a short intro, a "What do you need?" list, how it works, and some reminders (never pay for a job, overtime is double pay, etc.)
- `jobs.html`: 9 sample jobs with a filter by type of work and city, a fair daily wage table, and a "before you say yes" checklist
- `rights.html`: 8 basic rights, government schemes (e-Shram, PM-SYM, Ayushman Bharat...), how to get an e-Shram card, and common questions
- `learn.html`: a one-minute safety video with captions, what each piece of safety gear is for, free training courses, and money-safety tips you can listen to
- `register.html`: a "register by speaking" box first, then the full form. If you come here from an Apply button, the job you picked is shown at the top.
- `help.html`: free helpline numbers (tap to call), a form to report a problem by voice or in writing, and a map to the Ministry of Labour
- `thank-you.html`: the page you see after sending a form

## For people who can't read

A lot of the workers this site is meant for can't read well, or at all, so we tried a few things.

**Listen buttons (सुनिए).** Every page has one at the top, and there are more next to each job and section. Tapping one plays a short Hindi recording in the black bar at the bottom of the screen. Each button is just a link to an `.m4a` file with `target="speaker"`, and the bar is an `<iframe name="speaker">`, so the file opens and plays inside it. The bar is black because that's the colour of the browser's own audio player.

**Registering by speaking.** You type your mobile number, tap the mic button, say your name, work and village, and press Send. On a phone, `<input type="file" accept="audio/*" capture>` opens the voice recorder. On a laptop it only lets you pick a recording, because recording inside the page would need JavaScript. The button turns green once there's a recording (that's CSS `:valid`). The Help page has the same box for reporting a problem.

**Other small things.** The full form has big radio buttons with Hindi labels, so it's easier if a friend helps fill it. Helpline numbers are `tel:` links, and the register page mentions that any Common Service Centre (CSC) will register you for free.

The 25 Hindi clips in `media/say/` were made with the Hindi voice on macOS (Lekha). The welcome and money-tips clips also have an English version (voice: Rishi).

## Design

We kept the look plain on purpose, because a lot of the people using it find reading hard: a blue header, a white menu, a grey background with every section in its own white box, Arial at 19px, green buttons, big round radio buttons and a yellow outline when you move around with the keyboard. On the jobs page the filter sits on top and the jobs show in two columns, and the footer is dark grey.

## Files

```
*.html          the 7 pages
css/style.css   the only stylesheet
images/         logo (SVG), 4 photos, video poster
media/          welcome and money-tips audio, the safety video and its captions
media/say/      the Hindi clips for the listen buttons
js/fundamentals.js   JavaScript practice with the job data (not loaded by the pages)
```

48 files in total.

## Syllabus checklist

We kept a list of where each topic from the syllabus shows up, so it's easy to point to them during the viva.

### Unit I: HTML fundamentals

- Document structure and SEO: doctype, `lang`, meta charset and viewport, a different title and description on every page, keywords, Open Graph tags, `noindex` on the thank-you page, one `<h1>` per page
- Text formatting: `strong`, `em`, `mark`, `small`, `abbr`, `sup`, `del`/`ins` (the painter's raised wage), `blockquote` + `cite` (rights page), `q`, `time`, `address`
- Lists: ordered, unordered, nested (learn page) and description lists (job details, safety gear)
- Links: the menu, `#section` links, links into another page (`register.html#apply-mason`), `tel:` links, outside links with `target="_blank" rel="noopener"`, and the listen links that open in a named iframe
- Images and SVG: photos with `alt`, `width` and `height` inside `<figure>`, the SVG favicon, inline SVG icons, and the tick on the thank-you page that draws itself
- Audio, video and iframes: two `<audio controls>` players on the learn page, the audio bar iframe (`name`, `srcdoc`, `allow="autoplay"`), the safety video with English and Hindi captions (`<track>`), and the Google Map on the help page

### Unit II: Semantic HTML and forms

- `header`, `nav`, `main`, `section`, `article` (each job), `aside` (audio bar), `footer`, `figure`, `details`/`summary`
- Accessibility: listen buttons, voice registration, skip link, `aria-label`, `aria-current`, `aria-describedby`, `lang="hi"` on Hindi text, captions, a visible focus outline
- Form controls (register page): text, tel, number, email, date, file, `select` with `optgroup`, `datalist`, radio buttons, checkboxes, `textarea`, `fieldset`/`legend`
- Validation: `required`, `pattern`, `min`/`max`, `minlength`/`maxlength`, `step`, with the error messages shown by CSS (`:user-invalid`)
- Tables: the wage table uses `rowspan`, `colspan`, `caption`, `thead`/`tbody`/`tfoot` and `scope`; there are also schemes, courses and helpline tables

### Unit III: CSS

We kept the CSS simple on purpose, so every rule can be explained in a sentence. `css/style.css` is split into 16 numbered sections with a comment above each part.

- External, internal and inline CSS (internal and inline are on `thank-you.html`)
- Selectors: element, class, id, universal `*`, grouping, descendant, child `>`, adjacent `+` (breadcrumb arrows, the green mic button) and general sibling `~` (error messages)
- Specificity: `.page-head .page-photo` wins over `.page-head:has(.page-photo) > *`, so the photo stays in the first column
- Colours as hex codes and `rgba()`, all kept as CSS variables in `:root`
- Units: `px`, `%` and `fr`; typography with `font-family`, `font-size`, `font-weight` and `line-height`
- Box model: `box-sizing: border-box`, padding, borders, margins, `border-radius` and `box-shadow` on the white boxes
- Positioning: the audio bar is `fixed`, the ✓ / ✗ marks are `absolute`, the skip link waits off screen
- Flexbox (header, menu, buttons, job boxes, and `order` to show the "jobs shown" line above the list), Grid (home banner, tiles, steps, filter, jobs, forms, footer) and a multi-column rights list
- Pseudo-classes: `:hover`, `:focus`, `:checked`, `:has()`, `:not()`, `:first-child`, `:target`, `:valid`, `:user-invalid`
- Pseudo-elements: `::before`, `::after`, `::marker`, `::placeholder`, `::file-selector-button`
- Attribute selectors: `[data-type]` and `[data-city]` for the job filter, plus `[lang="hi"]`, `[aria-current="page"]`, `a[target="_blank"]` and `img[src*="masons"]`
- Form styling: thick-bordered boxes with a yellow focus outline, big blue radio buttons and tick boxes (`width`, `height` and `accent-color`), the ₹ box, the "Choose file" button and red error messages
- A CSS counter numbers the home page steps and counts the jobs that are shown
- Responsive design: media queries at 768px and 640px, plus print styles
- Animation (`@keyframes` draws the tick) and colour transitions on buttons

The job filter was the fun part. Every option is a radio button, and rules like this one hide the jobs that don't match:

```css
main:has(#city-delhi:checked) .ad:not([data-city="delhi"]) { display: none; }
```

A CSS counter then counts how many jobs are still showing ("4 of 9 jobs shown").

### JavaScript fundamentals

`js/fundamentals.js` takes the nine jobs from the jobs page and works with them. Run it in a terminal from the project folder:

```bash
node js/fundamentals.js
```

It prints things like the average daily wage, the highest-paid job, which jobs are urgent, and the same "building work in Mumbai" result that the CSS filter shows on the page.

- Variables and constants: `const SITE_NAME`, `const WORK_DAYS`, `let jobsShown`
- Data types: strings, numbers, booleans, an array of job objects, checked with `typeof` and `Array.isArray`
- Operators and expressions: the ternary in `toDaily` (monthly wage ÷ 26 days), comparisons, `&&`, `||`, `!`
- Strings and string methods: `toUpperCase`, `trim`, `includes`, `padStart`, `join`, template literals
- Numbers and booleans: `toFixed`, `parseInt`, `Number.isInteger`, `toLocaleString("en-IN")` for the ₹ amounts
- Conditional statements: `if / else if / else` in `wageLevel`, `switch` in `typeInHindi`
- Functions: normal functions, arrow functions and default parameters (`filterJobs`)
- Scope: `count` lives only inside `filterJobs`, while `jobsShown` is global and gets updated from inside it
- Arrays and array operations: `filter`, `map`, `reduce`, `sort`, `forEach`, the spread copy `[...jobs]`
- Objects and object manipulation: adding a property, `push` into a nested array, destructuring, the spread copy `{ ...worker }`, `delete`, `Object.keys`

The pages don't load this file, so the website behaves exactly the same with or without it.

## A few notes

- The jobs and wages are made-up sample data. The helpline numbers and government websites are real.
- The forms use `method="get"` and just go to `thank-you.html`, since there's no backend. Nothing is saved or sent anywhere.
- In Safari you might have to press play once in the audio bar. Chrome and Edge start playing straight away.
