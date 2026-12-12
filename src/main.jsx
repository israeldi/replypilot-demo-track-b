import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { calculateEstimate, defaults, fields, plans, planPrice } from "./calculator.mjs";
import "./style.css";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
const hoursFormat = new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
function Icon({ kind = "arrow", size = 22 }) {
  const shapes = {
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    spark: <><path d="m12 3 2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6Z" /></>,
    inbox: <><path d="M4 4h16v16H4zM4 14h5l1.5 3h3l1.5-3h5M8 8h8" /></>,
    hand: <><path d="M4 10v8l5 3h6l5-6-3-2-3 3V6a2 2 0 0 0-4 0v6L7 8a2 2 0 0 0-3 2Z" /></>,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m5 5 14 14M19 5 5 19" />
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[kind]}</svg>;
}
function Brand() {
  return <a className="brand" href="#home" aria-label="ReplyPilot Demo home"><span className="brand-mark"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5h16v11H11l-5 4v-4H4V5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="m8 11 3 2 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span>ReplyPilot<span className="brand-demo">Demo</span></span></a>;
}
function App() {
  const [input, setInput] = useState({ ...defaults });
  const [billing, setBilling] = useState("monthly");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const result = calculateEstimate(input);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <div className="demo-notice">A fictional SaaS demo. Explore the calculator and example plans.</div>
    <header className="site-header" onKeyDown={e => { if (e.key === "Escape" && menuOpen) { setMenuOpen(false); menuButton.current?.focus(); } }}>
      <div className="wrap header-inner">
        <Brand />
        <button ref={menuButton} className="menu-button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}><Icon kind={menuOpen ? "close" : "menu"} /></button>
        <nav id="primary-navigation" className={"nav " + (menuOpen ? "is-open" : "")} aria-label="Main navigation">
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          <a className="button small" href="#calculator" onClick={() => setMenuOpen(false)}>Try the calculator <Icon size={16}/></a>
        </nav>
      </div>
    </header>
    <main id="main" tabIndex="-1">
      <section id="home" className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot"/> A LITTLE LESS INBOX. A LOT MORE HUMAN.</p>
            <h1>Make room for<br/><span>better support.</span></h1>
            <p className="hero-description">A simpler way to imagine AI-assisted customer support. Explore what fewer repetitive tickets could mean for your team's time.</p>
            <div className="hero-actions"><a className="button" href="#calculator">See your potential savings <Icon/></a><a className="text-link" href="#how-it-works">Take a quick look <span aria-hidden="true">↗</span></a></div>
            <p className="quiet-note">Use your own numbers. No signup or API keys.</p>
          </div>
          <div className="product-stage">
            <div className="stage-dots" aria-hidden="true"/>
            <div className="inbox-card">
              <div className="inbox-top"><span><span className="mini-dot"/> Support workspace</span><span className="preview-tag">Illustration</span></div>
              <div className="inbox-body">
                <div className="inbox-title"><span>One conversation.<br/>A thoughtful reply.</span><span className="avatar stack">RP</span></div>
                <div className="conversation"><span className="avatar customer">M</span><div><small>Example customer · Maya</small><p>Where can I find my order's delivery date?</p></div></div>
                <div className="reply-bubble"><span className="draft-label"><Icon kind="spark" size={16}/> SUGGESTED REPLY</span><p>You can find your estimated delivery date in the tracking link in your confirmation email. I can help you locate it.</p><span className="reply-meta"><Icon kind="check" size={14}/> Ready for a teammate to review</span></div>
                <div className="handoff-row"><span className="avatar teammate">J</span><div><strong>People stay in the loop</strong><small>A teammate handles the exceptions.</small></div><span className="round-arrow"><Icon size={17}/></span></div>
              </div>
              <div className="inbox-foot"><span className="status-dot"/> Illustration only · no messages are sent</div>
            </div>
            <div className="floating-note"><span className="note-icon"><Icon kind="spark"/></span><div><strong>{result.valid ? hoursFormat.format(result.hours) + " hours" : "Your team's time"}</strong><small>{result.valid ? "estimated monthly time saved" : "see what your inputs reveal"}</small></div></div>
          </div>
        </div>
        <div className="wrap promise-strip"><span>Built around the work that matters.</span><p><Icon kind="check" size={17}/> Clear answers</p><p><Icon kind="check" size={17}/> Thoughtful handoffs</p><p><Icon kind="check" size={17}/> More room for your team</p></div>
      </section>

      <section id="features" className="section">
        <div className="wrap">
          <div className="section-heading"><p className="eyebrow">SUPPORT WITH A LIGHTER TOUCH</p><h2>Less repetition.<br/>More useful conversations.</h2><p>The ReplyPilot concept puts routine answers, useful context and human judgment in one simple flow.</p></div>
          <div className="feature-grid">
            <article><span className="feature-icon"><Icon kind="inbox" size={27}/></span><h3>A calmer shared inbox</h3><p>Bring common questions into a clear queue, so your team can see what needs attention next.</p><span className="feature-caption">Clarity before complexity</span></article>
            <article><span className="feature-icon peach"><Icon kind="spark" size={27}/></span><h3>Useful first drafts</h3><p>Imagine answers grounded in your help content, ready for your team to check and make their own.</p><span className="feature-caption">A starting point, thoughtfully made</span></article>
            <article><span className="feature-icon lavender"><Icon kind="hand" size={27}/></span><h3>People at the right moments</h3><p>Make the handoff clear when a question needs context, judgment or a little extra care.</p><span className="feature-caption">Human attention where it counts</span></article>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section how-section">
        <div className="wrap how-grid"><div><p className="eyebrow">A SIMPLE WAY TO EXPLORE</p><h2>Start with your<br/>everyday workload.</h2><p className="section-intro">No setup. No connected inbox. Just an estimate you can understand.</p><a className="text-link" href="#calculator">Build your estimate <Icon size={18}/></a></div>
          <ol className="steps"><li><span>01</span><div><h3>Bring your numbers</h3><p>Start with ticket volume, handling time and your team's hourly cost.</p></div></li><li><span>02</span><div><h3>Explore the possibilities</h3><p>Adjust the share of tickets automated and see your estimate change instantly.</p></div></li><li><span>03</span><div><h3>Keep the assumptions visible</h3><p>Use estimated hours and labor savings as a conversation starter for your team.</p></div></li></ol>
        </div>
      </section>

      <section id="calculator" className="section calculator-section">
        <div className="wrap calculator-shell">
          <div className="calculator-heading"><div><p className="eyebrow">PUT A NUMBER ON THE POSSIBILITY</p><h2>What could your team get back?</h2><p>Change any input to explore estimated monthly time and labor savings.</p></div><button className="reset-button" type="button" onClick={() => setInput({ ...defaults })}>Reset example</button></div>
          <div className="calculator-grid">
            <form className="calculator-form" onSubmit={e => e.preventDefault()} aria-label="Support savings calculator" noValidate>
              {fields.map(field => <div className="field" key={field.key}>
                <label htmlFor={field.key}>{field.label}</label>
                <div className={"input-wrap " + (result.errors[field.key] ? "has-error" : "")}><input id={field.key} name={field.key} type="number" inputMode={field.key === "tickets" ? "numeric" : "decimal"} min="0" max={field.key === "automation" ? "100" : undefined} step={field.step} required value={input[field.key]} aria-invalid={Boolean(result.errors[field.key])} aria-describedby={field.key + "-hint"} onChange={e => setInput({ ...input, [field.key]: e.target.value })}/><span>{field.unit}</span></div>
                <p id={field.key + "-hint"} className={result.errors[field.key] ? "field-error" : "field-hint"}>{result.errors[field.key] || field.hint}</p>
              </div>)}
            </form>
            <div className="results" aria-live="polite" aria-atomic="true">
              <span className="results-kicker">YOUR MONTHLY ESTIMATE</span>
              <div className="result-block"><span>Hours saved</span><strong data-testid="hours-saved">{result.valid ? hoursFormat.format(result.hours) : "—"}<small>{result.valid ? " hrs" : ""}</small></strong></div>
              <div className="result-block money-result"><span>Labor-cost savings</span><strong data-testid="labor-savings">{result.valid ? money.format(result.savings) : "—"}</strong></div>
              <p className="result-note">{result.valid ? "An estimate of labor capacity, based on your inputs. Actual outcomes will vary." : "Enter valid values in all four fields to see your estimate."}</p>
            </div>
          </div>
          <details className="formula"><summary>How the estimate works</summary><p>Monthly hours saved = (monthly tickets × minutes per ticket ÷ 60) × (automation percentage ÷ 100). Monthly labor-cost savings = hours saved × hourly staff cost.</p><p>This estimate excludes software costs, setup, monitoring and human review time. It is not a guarantee of reduced staffing costs.</p></details>
        </div>
      </section>

      <section id="pricing" className="section pricing-section">
        <div className="wrap">
          <div className="section-heading centered"><p className="eyebrow">SIMPLE, ILLUSTRATIVE PRICING</p><h2>A little more room<br/>at every stage.</h2><p>Example plans for a fictional product. No checkout or purchase is offered.</p></div>
          <div className="billing-toggle" role="group" aria-label="Billing period"><button aria-pressed={billing === "monthly"} onClick={() => setBilling("monthly")}>Monthly</button><button aria-pressed={billing === "yearly"} onClick={() => setBilling("yearly")}>Yearly <span>Save 20%</span></button></div>
          <div className="pricing-grid">{plans.map(plan => { const price = planPrice(plan.monthlyCents, billing); return <article key={plan.name} className={"price-card " + (plan.featured ? "featured" : "")}>{plan.featured && <span className="plan-tag">Room to grow</span>}<h3>{plan.name}</h3><p className="plan-description">{plan.description}</p><div className="plan-price"><strong data-testid={"price-" + plan.name.toLowerCase()}>{money.format(price.monthly)}</strong><span>/ month</span></div><p className="billed" data-testid={"billed-" + plan.name.toLowerCase()}>{billing === "yearly" ? money.format(price.total) + " billed yearly" : money.format(price.total) + " billed monthly"}</p><a className={"button plan-button " + (plan.featured ? "" : "secondary")} href="#calculator">Explore your estimate <Icon size={17}/></a><ul>{plan.features.map(feature => <li key={feature}><Icon kind="check" size={17}/>{feature}</li>)}</ul></article>; })}</div>
          <p className="price-note">Yearly totals apply a full 20% discount to 12 monthly payments. All example prices are in USD.</p>
        </div>
      </section>

      <section id="faq" className="section faq-section"><div className="wrap faq-grid"><div><p className="eyebrow">A FEW GOOD QUESTIONS</p><h2>Clear answers,<br/>from the start.</h2></div><div className="faq-list">
        <details><summary>Is ReplyPilot a real product?</summary><p>ReplyPilot Demo is a fictional SaaS landing page. Its savings calculator and pricing toggle work, while the inbox illustration shows a product concept. No live AI service or subscription is offered.</p></details>
        <details><summary>Are the estimated savings guaranteed?</summary><p>No. The calculator uses the numbers you enter and the displayed formula. It does not measure a real support operation, include review or setup costs, or guarantee an outcome.</p></details>
        <details><summary>How does the annual discount work?</summary><p>Yearly billing is 20% less than paying the example monthly rate for twelve months. Each card displays the discounted monthly equivalent and the full annual total.</p></details>
        <details><summary>Do I need an account or API key?</summary><p>No. You can explore every feature on this page without signing up, connecting an inbox or supplying credentials.</p></details>
        <details><summary>What happens to the numbers I enter?</summary><p>The calculator runs in your browser. This demo does not send your inputs to a server or save them after you leave or reload the page.</p></details>
      </div></div></section>

      <section className="closing-section"><div className="wrap closing-inner"><div><p className="eyebrow">MAKE SPACE FOR WHAT MATTERS</p><h2>Your team's time<br/>is worth a closer look.</h2></div><div><p>Start with your everyday workload.<br/>See what the numbers have to say.</p><a className="button light" href="#calculator">Try the savings calculator <Icon/></a></div></div></section>
    </main>
    <footer className="wrap footer">
      <Brand/>
      <div>
        <p>Fictional product. Illustrative prices. Working demo.</p>
        <nav className="footer-links" aria-label="ReplyPilot resources">
          <a href="https://israeldi.github.io/projects/support-savings-calculator/">Calculator walkthrough</a>
          <a href="https://github.com/israeldi/replypilot-demo-track-b">Source code</a>
        </nav>
      </div>
      <a href="#home">Back to top ↑</a>
    </footer>
  </>;
}
createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);
