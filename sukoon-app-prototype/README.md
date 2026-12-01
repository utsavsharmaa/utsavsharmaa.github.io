# Sukoon · App prototype

A clickable, working prototype of **Sukoon**, a concept app that gives young men a private first step toward mental health support, without asking them to talk first.

It is built from the [Sukoon case study](https://helloutsav.work/work/sukoon/) and the app screens designed in Figma. The artwork (feeling circles, mood grid, self-assessment pills, feed cards, logo and gradients) is exported from that Figma file.

## Open it

- **Live:** GitHub Pages link in the repository's About section (once Pages is on).
- **Locally:** open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit `http://localhost:8000`.

On a laptop it shows inside a phone frame, with shortcuts to each flow on the left. On a phone it fills the screen.

## What works

| Flow | What you can do |
|---|---|
| Getting started | Continue anonymously, pick a nickname, age range and goals, set an app lock (or sign in) |
| Check in | Pick a quadrant on the mood grid, choose one feeling from the colour carousel, write it down, save, see your week |
| Safe Feed | Share a check-in anonymously, filter the feed, open a post, send kind words |
| Self-assessment | Anxiety check: instructions, 9 questions, a result that changes with your answers (low, moderate, high) |
| Support groups | Filter and search groups, read the rules, join, enter the live room, raise your hand, message a member |
| Experts | View a profile, pick a day, time and session type, confirm, see it in Appointments |
| Chat | Chat list and a scripted Sukoon AI conversation with quick replies |
| Get help now | Tele-MANAS 14416 and 112 call links, a drafted message to someone you trust, 2-minute breathing, Sukoon AI |
| Safety | Risk words in a check-in, post, reply or chat open Get help now instead of posting |
| Profile | Your check-ins, saved groups, notifications, settings and privacy toggles |

## Notes

- Concept project, not a real service and not an emergency service. In India, call Tele-MANAS 14416 or 112.
- Names, counts, times, ratings and chat messages are sample data.
- Only the Anxiety self-assessment has questions. The other four show a note.
- Only "Hopeful" was named in the Figma file. The other 25 feeling names and meanings are sample copy.
- Assessment score ranges in the prototype (0–7 low, 8–17 moderate, 18–27 high) are placeholders and need review by a qualified professional.
- Nothing you type leaves the page. Refreshing resets the prototype.

Plain HTML, CSS and JavaScript. No build step.

Design: Utsav Sharma.
