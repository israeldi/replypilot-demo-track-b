# ReplyPilot Demo

An AI-built, fictional SaaS landing-page demonstration using React and Vite.

[Open the working demo](https://israeldi.github.io/replypilot-demo-track-b/) · [Browser checks and screenshots](verification/README.md)

The support product, inbox conversation and plan prices are illustrative. This project does not offer an actual AI support service, subscriptions, checkout or customer accounts. The working interactions are the savings calculator, monthly/yearly pricing toggle, responsive navigation and FAQ.

## Run

Use Node.js 24.

    npm ci
    npm run dev

To verify the calculations and build the production site:

    npm test
    npm run build
    npm run preview

The production build is written to docs/ with relative asset URLs for project-site hosting. The included .nojekyll file keeps GitHub Pages on a static-file path. No API keys, paid services, external fonts or server-side secrets are needed.

## Calculator

Monthly hours saved = (monthly tickets × minutes per ticket ÷ 60) × (automation percentage ÷ 100).

Monthly labor-cost savings = hours saved × hourly staff cost.

The estimate describes possible labor capacity. It excludes software costs, setup, monitoring and review time, and is not a guarantee of an actual cost reduction.

See the [worked support savings example](https://israeldi.github.io/projects/support-savings-calculator/) for an estimate that accounts for human review time.

[Try the worked two-group estimate](https://israeldi.github.io/replypilot-demo-track-b/guides/ticket-groups/) in the live calculator. [Follow updates to the example](https://github.com/israeldi/replypilot-demo-track-b/commits/main/public/guides/ticket-groups.atom) in an Atom reader.

Ticket count must be a nonnegative integer. Time and cost support decimals. All values must be finite and nonnegative; automation must be between 0 and 100. Invalid or overflowing input shows a field error rather than a misleading result.

## Illustrative pricing

Yearly billing is twelve monthly payments with a full 20% discount. The interface shows both the monthly equivalent and the total annual charge. No purchase is offered.

## Validation

Nine focused checks cover the required formula, independent numeric fixtures, input boundaries, invalid inputs and annual pricing. The production UI has also been checked in a browser at desktop and phone widths.

Calculator inputs stay in browser memory and are not sent by this application or persisted across reloads. Hosting providers may keep normal request logs.

Runtime dependency license notices are included in public/THIRD_PARTY_NOTICES.txt and in the production site.
