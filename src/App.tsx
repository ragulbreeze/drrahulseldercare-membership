import { useState } from 'react'
import {
  Activity, ArrowDown, ArrowRight, ArrowUpRight, CalendarCheck, Check,
  ChevronDown, Clock3, Heart, HeartHandshake, House, MapPin, Menu,
  MessageCircle, Phone, Plus, ShieldCheck, Stethoscope, Users, X,
} from 'lucide-react'

type Plan = {
  name: string
  price: string
  label: string
  highlight?: boolean
  checkup: string
  consultations: string
  telemedicine: string
  note: string
}

const plans: Plan[] = [
  { name: 'Clinic', price: '4,500', label: 'Essential clinic care', checkup: 'At the clinic', consultations: '12 clinic consultations', telemedicine: '6 teleconsultations', note: 'A reassuring starting point for active seniors.' },
  { name: 'Home Silver', price: '12,000', label: 'Care at your doorstep', checkup: 'At home', consultations: '6 home consultations', telemedicine: 'Telemedicine consultations', note: 'For those who prefer care in the comfort of home.' },
  { name: 'Home Gold', price: '20,000', label: 'More regular support', highlight: true, checkup: 'At home', consultations: '12 home consultations', telemedicine: '12 teleconsultations', note: 'A balanced plan for consistent, close care.' },
  { name: 'Home Platinum', price: '70,000', label: 'Our closest level of care', checkup: 'At home', consultations: 'Weekly geriatric team consultations', telemedicine: 'Unlimited teleconsultations', note: 'Frequent support for more involved care needs.' },
]

const faqs = [
  { q: 'Is this a substitute for health insurance?', a: 'No. This is a managed care membership, not health insurance. Services outside your chosen plan are billed separately.' },
  { q: 'Who is part of the geriatric team?', a: 'The geriatric team includes a doctor, nurse and physiotherapist.' },
  { q: 'What is the Medical Emergency Response System?', a: 'Members can call the dedicated helpline at any hour and speak with a registered nurse or doctor. When needed, the team can arrange a home visit, ambulance and hospital transfer. Response time depends on location.' },
  { q: 'What if I live away for part of the year?', a: 'If you tell the team ahead of time, your membership can be put on hold while you are away and reactivated when you return, for a total of 12 active months.' },
  { q: 'Are medicines and lab tests included?', a: 'No. The membership covers the services listed in your plan. Medicines, lab tests and some emergency visits are billed separately.' },
  { q: 'Is the membership fee refundable?', a: 'The membership fee is non-refundable.' },
]

const locations = [
  { city: 'Coimbatore', address: 'New No. 33, Old No. 22, Alagesan Rd Number 2, Saibaba Colony, Coimbatore, Tamil Nadu 641011.' },
  { city: 'Madurai', address: '17, Vinayaga Nagar, opposite District Court, KK Nagar, Madurai 625020.' },
  { city: 'Kochi', address: 'No. 52, 4th Cross, Girinagar, Kadavanthara, Kochi 682020.' },
]

const phone = '+917871111247'
const email = 'manager@drrahulseldercare.com'

function Brand() {
  return <a className="brand" href="#top" aria-label="Dr Rahul's Elder Care, home">
    <span className="brand-logo"><img src="/images/dr-rahuls-elder-care-logo.png" alt="Dr Rahul’s Elder Care — The Elder Care Experts" /></span>
  </a>
}

function Button({ children, href, light = false, className = '' }: { children: React.ReactNode, href: string, light?: boolean, className?: string }) {
  return <a className={`button ${light ? 'button-light' : ''} ${className}`} href={href}>{children}<ArrowUpRight size={19} strokeWidth={2.2} /></a>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [largeText, setLargeText] = useState(false)
  const [activeFaq, setActiveFaq] = useState<number | null>(0)
  const [activeLocation, setActiveLocation] = useState(0)
  const [showAllPlans, setShowAllPlans] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', message: '' })

  const sendEnquiry = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Elder care membership enquiry from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nPhone: ${form.phone}\n\nMessage:\n${form.message}`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  return <div id="top" className={largeText ? 'site large-text' : 'site'}>
    <div className="topline"><span><span className="status-dot" /> Geriatrician-led care for your loved ones</span><a href={`tel:${phone}`}><Phone size={14} /> Call us now: +91 78711 11247</a></div>
    <header className="header">
      <div className="container nav-wrap">
        <Brand />
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          <a href="#care" onClick={() => setMenuOpen(false)}>Our care</a>
          <a href="#plans" onClick={() => setMenuOpen(false)}>Membership plans</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQs</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <button className="text-size" type="button" onClick={() => setLargeText(!largeText)} aria-pressed={largeText} aria-label={largeText ? 'Use standard text size' : 'Make text larger'}>A<span>A</span></button>
        </nav>
        <div className="nav-actions"><a className="header-call" href={`tel:${phone}`} aria-label="Call us now at +91 78711 11247"><span className="header-call-icon"><Phone size={20} /></span><span><small>CALL US NOW</small><strong>+91 78711 11247</strong></span></a><button className="menu-button" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>
      </div>
    </header>

    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-bg" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> CARE THAT FEELS LIKE FAMILY</div>
            <h1 id="hero-title">Growing older, <em>living better.</em></h1>
            <p>Thoughtful health care for older adults, guided by geriatricians and built around the life they love.</p>
            <div className="hero-buttons"><a className="button hero-call" href={`tel:${phone}`} aria-label="Call us now at +91 78711 11247"><Phone size={22} /><span><small>CALL US NOW</small><strong>+91 78711 11247</strong></span><ArrowUpRight size={19} /></a><a className="link-arrow" href="#plans">Explore memberships <ArrowRight size={18} /></a></div>
            <div className="hero-trust"><span className="trust-icon"><ShieldCheck size={21} /></span><span>Support day and night<br /><strong>for you and your family</strong></span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo"><img src="/images/elder-care-hero.jpg" alt="Older woman smiling with a caring healthcare professional at home" /></div>
            <div className="floating-card floating-card-one"><span className="floating-icon"><Heart size={20} fill="currentColor" /></span><span><strong>Care with heart</strong><small>Personal. Present. Always.</small></span></div>
            <div className="floating-card floating-card-two"><span className="floating-icon green"><Clock3 size={22} /></span><span><strong>24/7 assistance</strong><small>Someone to turn to, anytime</small></span></div>
            <div className="hero-flower flower-one">✳</div><div className="hero-flower flower-two">✳</div>
          </div>
        </div>
        <a className="scroll-cue" href="#care"><span>SCROLL TO EXPLORE</span><ArrowDown size={17} /></a>
      </section>

      <section className="care-strip" aria-label="Care highlights"><div className="container strip-grid">
        <div><Stethoscope /><span><strong>Geriatrician guided</strong><small>Specialist led care</small></span></div>
        <div><House /><span><strong>At home or clinic</strong><small>Care where you’re comfortable</small></span></div>
        <div><Clock3 /><span><strong>Here, day and night</strong><small>24/7 emergency response access</small></span></div>
        <div><HeartHandshake /><span><strong>Made for you</strong><small>A personal care plan</small></span></div>
      </div></section>

      <section className="section care-section" id="care"><div className="container">
        <div className="section-head two-col-head"><div><div className="eyebrow">THE CARE YOU DESERVE</div><h2>Good care means<br /><em>being there.</em></h2></div><p>From everyday check-ins to the moments that matter most, our team makes it easier to feel supported, safe and independent.</p></div>
        <div className="care-grid">
          <article className="feature-card feature-primary"><div className="feature-top"><span className="feature-icon"><Activity size={27} /></span><span className="feature-number">01 / 04</span></div><div className="feature-graphic pulse-graphic"><span /><span /><span /></div><h3>Know your health, better</h3><p>A comprehensive health check-up and an individualized plan designed for older adults.</p></article>
          <article className="feature-card"><div className="feature-top"><span className="feature-icon"><Users size={27} /></span><span className="feature-number">02 / 04</span></div><div className="mini-visual avatar-visual"><span>DR</span><span>RN</span><span>PT</span></div><h3>A team by your side</h3><p>A geriatrician, nurse and physiotherapist working together around your needs.</p></article>
          <article className="feature-card"><div className="feature-top"><span className="feature-icon"><CalendarCheck size={27} /></span><span className="feature-number">03 / 04</span></div><div className="mini-visual calendar-visual"><span>MON</span><span>✓</span><span>THU</span><span>✓</span><span>SAT</span><span>✓</span></div><h3>The little things, handled</h3><p>A dedicated health manager helps with visits, medicines, vaccinations and specialists.</p></article>
          <article className="feature-card"><div className="feature-top"><span className="feature-icon"><ShieldCheck size={27} /></span><span className="feature-number">04 / 04</span></div><div className="mini-visual orbit-visual"><ShieldCheck size={36} /><i /><i /></div><h3>Reassurance at any hour</h3><p>Round-the-clock teleconsultation access and emergency response when help is needed.</p></article>
        </div>
      </div></section>

      <section className="quote-band"><div className="container quote-inner"><div className="quote-symbol">“</div><p>For independent seniors, we make everyday living <em>a little easier.</em></p><div className="quote-flower">✳</div></div></section>

      <section className="section plans-section" id="plans"><div className="container">
        <div className="section-head plans-head"><div><div className="eyebrow">MEMBERSHIPS MADE SIMPLE</div><h2>Find your kind<br />of <em>support.</em></h2></div><div className="plans-intro"><p>Choose the level of care that fits your life. All four plans run for one year.</p><span className="pricing-note"><Check size={15} /> Transparent annual pricing</span></div></div>
        <div className="plan-grid">{plans.map((plan, index) => <article className={`plan-card ${plan.highlight ? 'featured-plan' : ''}`} key={plan.name}>
          {plan.highlight && <div className="popular-label">MOST POPULAR <span>✳</span></div>}
          <div className="plan-top"><div className="plan-icon">{index === 0 ? <Stethoscope /> : <House />}</div><h3>{plan.name}</h3><p>{plan.label}</p></div>
          <div className="plan-price"><span>₹</span>{plan.price}<small>/ year</small></div>
          <p className="plan-note">{plan.note}</p>
          <div className="plan-rule" />
          <ul><li><Check /> Master health check-up {plan.checkup.toLowerCase()}</li><li><Check /> {plan.consultations}</li><li><Check /> {plan.telemedicine}</li><li><Check /> 24/7 emergency response access</li>{showAllPlans && <><li><Check /> Facilitated emergency hospital admission</li><li><Check /> Discounts on selected services</li><li><Check /> Free safety device and support</li>{index > 0 && <li><Check /> Priority access to allied services</li>}</>}</ul>
          <a className="plan-link" href="#contact">Ask about {plan.name} <ArrowUpRight size={18} /></a>
        </article>)}</div>
        <button className="compare-button" type="button" aria-expanded={showAllPlans} onClick={() => setShowAllPlans(!showAllPlans)}>{showAllPlans ? 'Show fewer details' : 'Compare more plan benefits'} <ChevronDown className={showAllPlans ? 'rotate' : ''} size={18} /></button>
        <p className="plan-disclaimer">Services outside your selected plan, including medicines and lab tests, may be billed separately. Contact the team to confirm the current plan details and availability in your city.</p>
      </div></section>

      <section className="section journey-section" id="how-it-works"><div className="container journey-grid"><div className="journey-copy"><div className="eyebrow">A SIMPLE START</div><h2>Care begins<br />with a <em>conversation.</em></h2><p>We’ll listen first, understand what matters to you, and help you choose care that feels right.</p><Button href="#contact">Let’s talk about care</Button></div><div className="steps"><div className="step"><span>01</span><div><h3>Tell us about your needs</h3><p>Share your questions and where you or your loved one lives.</p></div><MessageCircle /></div><div className="step"><span>02</span><div><h3>Choose your membership</h3><p>Explore the clinic and home care plans with our team.</p></div><Heart /></div><div className="step"><span>03</span><div><h3>Feel supported every day</h3><p>Get your check-up, care plan and ongoing access to help.</p></div><ShieldCheck /></div></div></div></section>

      <section className="section faq-section" id="faq"><div className="container faq-grid"><div><div className="eyebrow">GOOD TO KNOW</div><h2>Questions?<br /><em>We’re here.</em></h2><p>Clear answers help you make the right choice for your family.</p><a className="faq-contact" href={`tel:${phone}`}><Phone size={19} /> Prefer to talk? Call us <ArrowUpRight size={17} /></a></div><div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item ${activeFaq === index ? 'faq-open' : ''}`} key={faq.q}><button type="button" aria-expanded={activeFaq === index} onClick={() => setActiveFaq(activeFaq === index ? null : index)}><span>{faq.q}</span><Plus size={20} /></button>{activeFaq === index && <p>{faq.a}</p>}</div>)}</div></div></section>

      <section className="contact-section" id="contact"><div className="container contact-grid"><div className="contact-copy"><div className="eyebrow">WE’RE HERE TO HELP</div><h2>Let’s make care<br /><em>feel easier.</em></h2><p>Tell us a little about your needs. A member of our team can help you understand your options.</p><div className="contact-methods"><a href={`tel:${phone}`}><span><Phone size={23} /></span><span><small>CALL OUR TEAM</small><strong>+91 78711 11247</strong></span><ArrowUpRight size={20} /></a><a href={`mailto:${email}`}><span><MessageCircle size={23} /></span><span><small>EMAIL US</small><strong>{email}</strong></span><ArrowUpRight size={20} /></a><a href={`https://wa.me/${phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer"><span><MessageCircle size={23} /></span><span><small>CHAT ON WHATSAPP</small><strong>+91 78711 11247</strong></span><ArrowUpRight size={20} /></a></div></div><form className="contact-form" onSubmit={sendEnquiry}><div className="form-heading"><span className="form-icon"><Heart size={21} fill="currentColor" /></span><h3>Send us an enquiry</h3><p>We’ll open your email app with your message ready to send.</p></div><label htmlFor="name">Your name</label><input id="name" name="name" required autoComplete="name" placeholder="How should we address you?" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /><label htmlFor="phone">Phone number</label><input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="Your contact number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /><label htmlFor="message">How can we help?</label><textarea id="message" name="message" required rows={4} placeholder="Tell us what kind of support you’re looking for" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} /><button className="button form-submit" type="submit">Continue in email <ArrowUpRight size={19} /></button></form></div></section>
    </main>

    <footer className="footer"><div className="container"><div className="footer-top"><div className="footer-brand"><Brand /><p>Thoughtful care. More confident days.</p></div><div className="footer-links"><div><h4>Explore</h4><a href="#care">Our care</a><a href="#plans">Membership plans</a><a href="#how-it-works">How it works</a><a href="#faq">Questions</a></div><div><h4>Our locations</h4>{locations.map((loc, index) => <button type="button" className={activeLocation === index ? 'active-location' : ''} onClick={() => setActiveLocation(index)} key={loc.city}>{loc.city}</button>)}</div></div><div className="footer-address"><span><MapPin size={19} /> {locations[activeLocation].city}</span><p>{locations[activeLocation].address}</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Dr Rahul’s Elder Care. All rights reserved.</span><span>Made with care, for every generation <Heart size={14} fill="currentColor" /></span></div></div></footer>
    <a className="mobile-call-bar" href={`tel:${phone}`} aria-label="Call us now at +91 78711 11247"><span className="mobile-call-icon"><Phone size={22} /></span><span><small>CALL US NOW</small><strong>+91 78711 11247</strong></span><ArrowUpRight size={21} /></a>
  </div>
}

export default App
