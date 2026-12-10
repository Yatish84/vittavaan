# Milestone 0 — Foundations

**Status:** In progress (docs written, build not started)
**Goal in one line:** Before any feature exists, prove the project is set up properly and its money maths is correct.

## What you will see

Nothing on screen yet, and that is deliberate. Milestone 0 is the foundations of the house: the repository, the database, and one automatic check. When it is done, you can open the project folder, follow the setup steps in the README, and every check passes. That is the whole milestone.

## The problem it solves

The old repo had a large design and almost no working product. Version 2 had pages and a database but a fake login, two databases that disagreed, and patch scripts instead of proper changes. Milestone 0 exists so none of that happens again: we prove the basics work before building anything on top of them.

## Exact features to be built

### 1. A clean repository

- A git repository in this folder, with a first commit containing the skeleton and these docs.
- A `.gitignore` file that keeps secrets, local database files, and generated files out of git.
- A `develop` branch that work happens on. (The public `vittavaan` repo on GitHub is created by renaming the old repo first; see the decision note at the bottom.)
- No secrets anywhere in the code, including passwords, keys, and tokens.

### 2. A Rails app that runs

- The app is generated with Rails 8 and Postgres as its database: `rails new` with Postgres, Hotwire, and Tailwind.
- The folders already created by hand (`app/models`, `app/controllers`, `app/views`, `app/javascript`, `config`, `db/migrate`, `test/system`, `docs`, `lib/tasks`) are filled in by the generator. Anything the generator adds (`bin/`, `public/`, `log/`, `tmp/`, `Gemfile`) is kept as Rails made it.
- The app starts with `bin/dev` and shows the Rails welcome page.
- The database is created with `bin/rails db:create`. There is exactly one database, Postgres. No SQLite anywhere.

### 3. Money handled in whole paise

- A small plain-Ruby helper, `Money`, that the whole app will use for every amount.
- Money is stored and added as whole paise (integers). Rupees are only a way of displaying a number, never a way of storing it.
- The helper can: turn rupees into paise, turn paise into rupees, add amounts, and format an amount in Indian style (for example, 101100000 paise shows as ₹10,11,000.00).

### 4. The Rao test household and its golden check

- The Rao household is our test family, carried over from version 2. It is made-up data with known correct totals, so it works as an answer sheet: if the code is right, the totals must match exactly.
- Its known totals, as of 31 August 2026. The rupee figures are the source of truth; the paise figures are those rupees times 100.

  | Figure | Amount | In paise |
  | --- | --- | --- |
  | Total assets | ₹10,11,00,000 | 10,110,000,000 |
  | Original loan principals (not what is still owed) | ₹4,10,99,489 | 4,109,948,900 |
  | Total liabilities (still owed) and net worth | Not asserted in this milestone | See the correction note below |

- One automatic test, the golden check, loads the Rao figures and asserts the assets total and the original principals total exactly, in paise. It must pass before Milestone 0 is called done.
- The test uses the `Money` helper, so it checks the money maths and the totals in one go.

### Correction found while building (9 December 2026)

Version 2's fixture stored the Rao amounts as numbers ten times too large: it effectively used 1 rupee = 1000 paise in the fixture, while 1 rupee = 100 paise. Its own money tests expect rupee figures ten times smaller than its code produces, so those tests fail. The rupee figures in the fixture comments are the realistic ones (a Bengaluru flat at ₹2,20,00,000, not ₹22,00,00,000) and they add up exactly to the known assets total, so this project uses the rupee figures, converted properly. Version 2's money code is therefore NOT ported as-is; the `Money` helper here is written fresh from the definition ₹1 = 100 paise.

Version 2 also disagrees with itself on liabilities: its headline says ₹3,64,00,000 still owed, while its own derived figure is ₹3,62,57,563.42 (in its own units, which cannot be rescaled cleanly). What the household still owes can only be settled by porting the loan maths and checking it, which belongs to the liabilities milestone, not this one. Until then, no liabilities total or net worth is asserted anywhere.

### 5. Setup steps that actually work

- The README's setup steps (`bin/setup`, `bin/rails test`, `bin/dev`) are run from scratch and must all work. If a step fails, Milestone 0 is not done, and the step or the docs are fixed until it works.

## Design first: the classes for this milestone

Milestone 0 needs only two small pieces. No database tables yet, no pages, no login. Those come in later milestones.

### `Money` — plain Ruby, no database

| Part | Detail |
| --- | --- |
| What it is | A small helper that represents one amount of money. |
| Where it lives | `app/lib/money.rb` |
| Properties | `paise` — one whole number, the amount in paise. That is its only property. |
| Methods | `from_rupees(rupees)` — makes a Money from a rupee amount. `to_rupees` — gives the amount back in rupees. `+` — adds two Money amounts. `format_inr` — shows the amount in Indian style, e.g. ₹10,11,000.00. |
| Rules | Paise is always a whole number, never negative in this milestone's check. No decimals are ever stored. |

### Rao fixture data — test data, no code

| Part | Detail |
| --- | --- |
| What it is | The Rao household's assets and liabilities as plain data, used only by the golden check. |
| Where it lives | `test/data/rao_household.yml`. It lives in `test/data`, not `test/fixtures`, because Rails treats every file in `test/fixtures` as database test data, and this plain list is not that. |
| Contents | Each asset and liability with a name, a kind (cash, shares, property, loan, and so on), and an amount in paise. The amounts must add up to the totals in the table above. |
| Rules | The figures are fixed. If the totals change, the fixture is wrong, not the expected totals. |

### The golden check — one test

| Part | Detail |
| --- | --- |
| What it is | One automatic test that adds up the Rao fixture with the `Money` helper and checks the assets total and the original loan principals. |
| Where it lives | `test/models/rao_golden_test.rb`. The `Money` checks live in `test/models/money_test.rb`. |
| What it asserts | Assets equal 10,110,000,000 paise (₹10,11,00,000). Original loan principals equal 4,109,948,900 paise (₹4,10,99,489). Liabilities still owed and net worth are not asserted here, see the correction note above. |

## What goes where in the framework

| File or folder | What goes there in this milestone | Why |
| --- | --- | --- |
| `README.md` | Project overview, stack, structure, milestones, setup steps, build rules. | The front door. Anyone opening the repo reads this first. |
| `docs/milestone-0.md` | This file. | The design and acceptance list for this milestone. |
| `Gemfile` | The list of libraries the app uses: Rails 8, the Postgres driver, Hotwire, Tailwind. | One list, so every machine installs the same thing. |
| `config/database.yml` | The one database address, Postgres, for development and test. | One database everywhere. No second database to disagree with the first. |
| `app/lib/money.rb` | The `Money` helper. | Plain Ruby with no database, so it is easy to test on its own. |
| `test/data/rao_household.yml` | The Rao test data. | Fixed answer sheet for the golden check. |
| `test/models/rao_golden_test.rb` | The golden check. | Proves the money maths and the totals before anything is built on them. |
| `test/models/money_test.rb` | The `Money` checks. | Proves one rupee is 100 paise, adding works, and Indian formatting is right. |
| `.gitignore` | Secrets, local database files, generated files. | Keeps private and throwaway files out of git. |
| `db/migrate/` | Empty in this milestone. | No tables yet. The first migration arrives in Milestone 2, when the household is built. |
| `app/models/`, `app/controllers/`, `app/views/` | Empty in this milestone. | No pages or database records yet. Filling them starts in Milestone 1. |

## Steps, in order

1. Check the machine: Ruby 3.2 or newer, Bundler, and Postgres available. (Checked 9 December 2026: `ruby` and `bundle` are present on this Mac; `psql` was not found, so Postgres still needs installing or starting, most likely through Docker, which is already on this Mac.)
2. Generate the Rails app in this folder with Postgres, Hotwire, and Tailwind, keeping the folders already created.
3. Set up git: first commit, `.gitignore`, `develop` branch.
4. Create the database with `bin/rails db:create` and confirm the app starts with `bin/dev`.
5. Write the `Money` helper.
6. Write the Rao fixture data.
7. Write the golden check and run it. It must pass.
8. Run the README setup steps from scratch and fix anything that fails.
9. Update this file to record what was actually built, including exact file names and versions, then mark the milestone done.

## Done when (acceptance checklist)

- [ ] `bin/setup` works from scratch.
- [ ] `bin/rails test` runs and every test passes, including the golden check (assets total and original loan principals exact).
- [ ] `bin/dev` starts the app and the welcome page opens.
- [ ] The database is Postgres only. No SQLite file exists in the project.
- [ ] No secret appears anywhere in the code or in git history.
- [ ] This file has been updated to match what was actually built.

## Out of scope (deliberately not in this milestone)

- No login page and no user accounts. That is Milestone 1.
- No household, holding, or valuation tables. Those start in Milestone 2.
- No pages the user sees, apart from the Rails welcome page.
- No bank connections, no statement uploads, no KYC. None of those are in Slice 1 at all.

## Decisions this milestone depends on

- **Stack:** Ruby on Rails, decided 9 December 2026. Both Rails and React/Next.js were new to Yatish, so Rails was chosen for simplicity: one language, one framework.
- **Auth:** auth-core is ignored entirely. The login in Milestone 1 is built from scratch with Rails' own built-in login.
- **Repo name:** the new repo is called `vittavaan` so the resume link keeps working. The old GitHub repo was renamed to `vittavaan-archive` first, and the new repo was created on 9 December 2026: https://github.com/Yatish84/vittavaan.git. It is empty for now.
- **Slice 1 scope:** cash and listed equity only, one household, manual entry to net worth. Approved by Yatish on 9 December 2026. One household, one person: the person exists as a record, but there is no member management in Slice 1 (no adding members, roles, or joint-ownership allocations — those come later).
- **What is reused from version 2:** the Rao fixture's rupee figures (corrected to proper paise, see the correction note above) and the ledger design. The money maths is written fresh here, because version 2's money code has a factor-of-ten error. What is left behind: the fake login, the patch scripts, the 50-table design, and the bank connection that never worked.
