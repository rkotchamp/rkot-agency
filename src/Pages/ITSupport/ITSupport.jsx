import { useContext, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import NavShowContext from "../../context/NavShowContext";
import ScrollToContactContext from "../../context/ScrollContactContext";
import NavBar from "../../Components/NavBar/NavBar";
import BurgerMenu from "../../Components/OpenBurgerMenu/BurgerMenu";
import Testimony from "../../Components/Testimonials&Contacts/Testimony/Testimony";
import Footer from "../../Components/Footer/Footer";
import SEO from "../../Components/SEO/SEO";
import ChatPhone from "../../Components/ChatPhone/ChatPhone";
import maintenanceImage from "../../assets/Images/maintenancePng.png";
import { AUDIENCES, CONTENT } from "./itSupportContent";
import "./ITSupport.css";

function AudienceSwitch({ audience, onChange, className = "" }) {
  return (
    <div className={`its_toggle ${className}`} role="tablist" aria-label="Who is this for?">
      {AUDIENCES.map((a) => (
        <button
          key={a.id}
          role="tab"
          aria-selected={audience === a.id}
          className={audience === a.id ? "active" : ""}
          onClick={() => onChange(a.id)}
        >
          {a.label}
        </button>
      ))}
    </div>
  );
}

function ITSupport() {
  const { hideNav, showNav } = useContext(NavShowContext);
  const { scrollToContact, setSelectedPlan } = useContext(ScrollToContactContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  // Home is the default; ?for=business opens the business version (use this link in business ads)
  const audience = searchParams.get("for") === "business" ? "business" : "home";
  const c = CONTENT[audience];

  const switchAudience = (id) => {
    setOpenFaq(null);
    setSearchParams(id === "business" ? { for: "business" } : {}, { replace: true });
  };

  return (
    <div className="itSupport__container">
      <SEO
        title="IT Support for Small Businesses & Homes | Rkot Designs"
        companyName="Rkot Designs"
        description="Website care and everyday IT support for small businesses and households. One flat monthly price and a real person who replies fast."
        type="summary"
        imageCoverUrl={maintenanceImage}
        pageUrl="https://www.rkotdesigns.com/it-support"
        canLink="https://www.rkotdesigns.com/it-support"
      />
      {showNav && <BurgerMenu />}
      {hideNav && <NavBar />}

      {/* Hero */}
      <section className="its_hero">
        <div className="its_hero_text">
          <AudienceSwitch
            audience={audience}
            onChange={switchAudience}
            className="its_audience"
          />
          <p className="its_eyebrow">{c.eyebrow}</p>
          <h1>{c.headline}</h1>
          <p className="its_sub">{c.sub}</p>
          <div className="its_hero_actions">
            <button className="its_main_btn" onClick={scrollToContact}>
              {c.cta}
            </button>
            <a href="#plans" className="its_text_link">
              See plans
            </a>
          </div>
          {/* Direct contact: big, tappable, for people who'd rather call than fill a form */}
          <div className="its_contact">
            <span className="its_contact_label">Prefer to talk to a person?</span>
            <div className="its_contact_links">
              <a href="tel:+40756432854" className="its_contact_link is-phone">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
                </svg>
                <span>
                  Call us <strong>+40 756 432 854</strong>
                </span>
              </a>
            </div>
          </div>
          <p className="its_micro">No contract. Cancel anytime.</p>
        </div>
        <div className="its_hero_image">
          <ChatPhone
            key={audience}
            convo={c.chat.convo}
            replyChip={c.chat.replyChip}
            resolvedText={c.chat.resolvedText}
            label={c.chat.label}
          />
        </div>
      </section>

      {/* Problem */}
      <section className="its_dark">
        <div className="its_inner">
          <p className="its_eyebrow">Sound familiar?</p>
          <h2>{c.problemTitle}</h2>
          <ul className="its_problems">
            {c.problems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="its_before_after">
            <div>
              <p className="its_label">Before</p>
              <p>{c.before}</p>
            </div>
            <div>
              <p className="its_label">After</p>
              <p>{c.after}</p>
            </div>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="its_section">
        <div className="its_inner">
          <p className="its_eyebrow">What’s included</p>
          <h2>{c.includedTitle}</h2>
          <div className="its_grid">
            {c.included.map((item) => (
              <div className="its_card" key={item.name}>
                <h4>{item.name}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="its_section its_alt">
        <div className="its_inner">
          <p className="its_eyebrow">How it works</p>
          <h2>Three steps and you’re covered</h2>
          <div className="its_steps">
            {c.steps.map((step, index) => (
              <div className="its_step" key={step.title}>
                <span className="its_step_number">{index + 1}</span>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="its_section">
        <div className="its_inner">
          <p className="its_eyebrow">Why Rkot</p>
          <h2>{c.whyTitle}</h2>
          <div className="its_table_wrap">
            <table className="its_table">
              <thead>
                <tr>
                  <th></th>
                  {c.compare.columns.map((col) => (
                    <th key={col} className={col === "Rkot Care" ? "its_us" : ""}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.compare.rows.map(([label, ...cells]) => (
                  <tr key={label}>
                    <td className="its_row_label">{label}</td>
                    {cells.map((cell, i) => (
                      <td
                        key={i}
                        className={i === cells.length - 1 ? "its_us" : ""}
                        data-label={c.compare.columns[i]}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="its_section its_alt" id="plans">
        <div className="its_inner">
          <p className="its_eyebrow">Plans & pricing</p>
          <h2>{c.plansTitle}</h2>
          <div className="its_plan_switches">
            <AudienceSwitch audience={audience} onChange={switchAudience} />
            <div className="its_toggle">
              <button
                className={!annual ? "active" : ""}
                onClick={() => setAnnual(false)}
              >
                Monthly
              </button>
              <button
                className={annual ? "active" : ""}
                onClick={() => setAnnual(true)}
              >
                Annual: 2 months free
              </button>
            </div>
          </div>
          <div className={`its_plans${c.plans.length > 2 ? " has-3" : ""}`}>
            {c.plans.map((plan) => (
              <div
                className={`its_plan ${plan.popular ? "its_popular" : ""}`}
                key={plan.name}
              >
                {plan.popular && <span className="its_badge">Most popular</span>}
                <h4>{plan.name}</h4>
                <p className="its_price">
                  {annual
                    ? `$${(plan.monthly * 10).toLocaleString()}`
                    : `$${plan.monthly}`}
                  <span>{annual ? "/year" : "/month"}</span>
                </p>
                <p className="its_who">{plan.who}</p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <p className="its_setup">
                  {annual || !plan.setup
                    ? "No setup fee"
                    : `$${plan.setup} one-time setup (waived on annual)`}
                </p>
                <button
                  className="its_plan_btn"
                  onClick={() => {
                    // remember which plan they picked so it goes with the form
                    const price = annual
                      ? `$${(plan.monthly * 10).toLocaleString()}/year`
                      : `$${plan.monthly}/month`;
                    const who = audience === "business" ? "Business" : "Home";
                    setSelectedPlan(`${plan.name} (${who}) – ${price}`);
                    scrollToContact();
                  }}
                >
                  Start with {plan.name}
                </button>
              </div>
            ))}
          </div>
          <p className="its_note">
            Not sure which plan?{" "}
            <button className="its_inline_link" onClick={scrollToContact}>
              {c.cta}
            </button>{" "}
            and we’ll recommend one. Anything outside your plan is quoted before
            we start.
          </p>
        </div>
      </section>

      {/* Guarantee */}
      <section className="its_dark">
        <div className="its_inner its_guarantee">
          <p className="its_eyebrow">Our promise</p>
          <h2>{c.promiseTitle}</h2>
          {c.promise.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="its_section">
        <div className="its_inner">
          <p className="its_eyebrow">Questions</p>
          <h2>Frequently asked questions</h2>
          <div className="its_faq">
            {c.faqs.map((item, index) => (
              <div className="its_faq_item" key={item.q}>
                <button
                  className="its_faq_q"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  aria-expanded={openFaq === index}
                >
                  {item.q}
                  <span>{openFaq === index ? "−" : "+"}</span>
                </button>
                {openFaq === index && <p className="its_faq_a">{item.a}</p>}
              </div>
            ))}
          </div>
          <div className="its_final_cta">
            <h3>{c.finalTitle}</h3>
            <button className="its_main_btn" onClick={scrollToContact}>
              {c.cta}
            </button>
            <p className="its_micro">
              Prefer to look around first? See our{" "}
              <Link to="/portfolio">portfolio</Link>.
            </p>
          </div>
        </div>
      </section>

      <Testimony />
      <Footer />
    </div>
  );
}

export default ITSupport;
