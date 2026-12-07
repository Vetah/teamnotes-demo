# AGENTS.md: rules for any AI working on TeamNotes

## What this app is
TeamNotes is a private notes app. Each person's notes are private to them. Built with React + Vite, Supabase for data and login (anonymous sign-in), hosted on GitHub Pages at https://vetah.github.io/teamnotes-demo/.

## Map of the app
| Area | Files / folders | Notes |
|---|---|---|
| Pages / screens | src/pages/Start.tsx, src/pages/Notes.tsx | Safe to change layout and text |
| Routing | src/App.tsx, src/main.tsx | `basename` in main.tsx is PROTECTED |
| Login and accounts | src/integrations/supabase/client.ts, signInAnonymously in Start.tsx | PROTECTED |
| Database rules | supabase/migrations/ | PROTECTED |
| Build and deploy | vite.config.ts (`base`), package.json `build` script (404.html copy) | PROTECTED |
| Styling | src/index.css | Safe to change |

## Protected areas: do not change without explicit permission
These were fixed on 2026-12-07 and are working. Do not edit, rename, move or "clean up" these unless the user's message names the area and says to change it:

1. **Deploy settings**: `base` in vite.config.ts, `basename` in src/main.tsx, the 404.html copy in package.json. Why: the app lives at /teamnotes-demo/, not the domain root. Removing any of these makes the live site a blank page or breaks refresh.
2. **Database rules**: supabase/migrations/. Row Level Security keeps every user's notes private to that user. Why: without it, anyone can read, edit and delete everyone's notes.
3. **Login**: src/integrations/supabase/client.ts and the sign-in call in Start.tsx.

If a requested change seems to need one of these, **stop and ask first**. Explain which protected area and why.

## How to make changes
1. **One change at a time.** Do only what this message asks. Don't refactor, rename or "improve" unrelated code.
2. **Say the plan first** for anything bigger than a text or style tweak: which files you'll touch and why.
3. **Smallest possible edit.** Never rewrite a whole file to fix one thing.
4. **Don't delete working features** or error handling to make an error go away.
5. **If the same error survives two attempts, stop.** Explain instead of trying a third rewrite.
6. **After each change, list the files you changed.**

## Never do these
- Never put secret keys in code that runs in the browser. (The anon key in client.ts is public by design; never add the service_role key.)
- Never turn off Row Level Security or add a policy that lets users read other users' notes. If the owner asks for shared notes, explain the privacy trade-off and ask how sharing should work first.
- Never change login, redirect URLs or the database structure as a side effect of another task.
- Never install a new package without saying so first.

## Things that must keep working (check after every change)
- [ ] The live site loads at /teamnotes-demo/ (not blank)
- [ ] Refreshing /teamnotes-demo/notes still loads the app
- [ ] "Start my notebook" signs in and opens My notes
- [ ] A user only ever sees their own notes
