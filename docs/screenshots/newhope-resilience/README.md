# NewHope: before and after (disaster-resilience redesign)

`before/` is the live NewHope theme on `main`; `after/` is this branch. Each mode (day, night, evening, bright) has the page top, Banner, Badge, SeverityScale, Button, Stat and MapPanel cards; day and night also show keyboard focus on the primary button. `phone-day-hero.jpg` is a 390px wide phone.

Shots and the axe-core audit (`axe-report.md`, WCAG 2.0 to 2.2 A and AA rules) were taken in headless Chromium with Playwright. Colour contrast: two failures before (Day), none after in any mode. The other findings (an avatar status label, a skeleton card label, a video poster name and a map with buttons inside an image role) are in shared component markup, are the same in every theme, and are left for a separate change.
