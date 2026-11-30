# My Portfolio

A React portfolio built with Vite and Pico. It shows a hero photo with controls, a fortune, and cards for my Level 2 projects.

Live site: https://portfolioross.netlify.app

## Components

| Component | What it shows | Where its values come from | What it remembers | What it receives |
| --- | --- | --- | --- | --- |
| `App` | the whole page | `projects.js` | - | - |
| `Header` | my name | written in the component | - | - |
| `Hero` | my hero photo | a list of photo objects and `heroPhoto`, which calls `imageUrl` | which photo is showing, and whether it is in color | - |
| `PhotoControls` | the hero's buttons | `Hero` | - | `onNext`, `onPrevious`, `onColor`, `onBlackAndWhite` |
| `Fortune` | a random fortune | a list and `randomNumber` | which fortune is showing | - |
| `ProjectCard` | one project: its name, description, details, and two links | `projects.js`, through `App` | its likes, and whether it shows more | `project` |
| `Footer` | © year and my name | `new Date()` | - | - |

## What I've added

- Color and Black and White buttons on my hero
- Next and Previous buttons that start over at the ends
- a New Fortune button
- a Like button and Show More on every card
- one `ProjectCard` for every project, fed from `projects.js`
- the hero's buttons in their own `PhotoControls` component