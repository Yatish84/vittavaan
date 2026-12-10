# Vittavaan

Vittavaan is a website for an Indian household to see, in one place, what it owns and what it owes, and what is left over.

A household records its money by hand at first: bank accounts, cash, and shares. The app adds it all up and shows one clear total, called net worth. Every number carries a note saying where it came from and when it was last checked.

Vittavaan does not buy or sell anything, does not move money, and does not give investment advice.

## The tools we use

| Tool | What it does, in plain words |
| --- | --- |
| Ruby on Rails | One framework that builds the whole website: the pages you see, the login, and the saving of data. One language to learn, one thing to run. |
| Postgres | The database where everything is stored, from day one. No second database, no switching later. |
| Hotwire (Turbo + Stimulus) | Makes pages update smoothly without a separate app. When you add a holding, the total changes on the same page. |
| Tailwind | The styling that keeps the look calm and spacious, matching the approved design: light pages, dark sidebar. |
| Whole paise | Money is always stored as whole paise, never as decimals, so totals never drift by a few paise. |

## What lives where

```
app/models/       The "things": household, person, cash account, share holding.
                  Each one knows its own rules and its own maths.
app/controllers/  The go-betweens. A click comes in, this decides what happens next.
app/views/        The pages themselves, what you see on screen.
app/javascript/   Small bits of interactive behaviour on the pages.
app/lib/          Small plain-Ruby helpers with no database, like money maths.
config/           Settings for the whole app, like which database to use.
db/migrate/       The step-by-step history of how the database was built.
test/             Automatic checks. Unit checks for the maths, system checks
                  that click through the app like a real user would.
docs/             Plans and design notes. One file per milestone.
lib/tasks/        Small helper jobs, like loading test data.
```

## Milestones

Each milestone is designed first, then built, then written up from what was actually built. The full plan is in `docs/`.

| Milestone | What you will be able to do |
| --- | --- |
| 0 — Foundations | Nothing on screen yet. The repo, the database, and one automatic check proving the Rao test household adds up. See `docs/milestone-0.md`. |
| 1 — Signing in | Sign in with the app's own login, built from scratch. No outside login service. |
| 2 — Your household | See and edit one household with one person. |
| 3 — Adding cash | Add a bank account or cash by hand, and see total cash. |
| 4 — Adding shares | Add shares by hand, and see each holding's value and the shares total. |
| 5 — The net worth screen | See one big net worth number, split into cash and shares. |
| 6 — Trust in the numbers | See where each number came from and how sure we are of it, plus who changed what and when. |
| 7 — Ready to show | Open the whole thing on a link and click through it. |

After Slice 1, one at a time: mutual funds, then loans and liabilities, then statement uploads, documents, and goals.

## How to set up (Milestone 0)

You need Ruby 3.2 or newer, Bundler, and Postgres. Then, from this folder:

```
bin/setup        # installs what the app needs and prepares the database
bin/rails test   # runs the automatic checks; they must all pass
bin/dev          # starts the app so you can open it in a browser
```

These steps are verified as part of Milestone 0. If any of them fails on a fresh machine, Milestone 0 is not done.

## Rules for how we build

1. One milestone at a time, checked before moving on.
2. Design a little, build a little, document what was built.
3. No fake features: if something is not built, the page says so or does not show it.
4. Money is always whole paise.
5. No secrets in the code. Passwords and keys live outside the repository.
6. Every database change is a migration, never a script that edits files.
7. The docs describe what the code actually does, not what we wish it did.

## Status

Milestone 0 is in progress. See `docs/milestone-0.md`.
