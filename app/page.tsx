import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Factory,
  Handshake,
  Landmark,
  Mail,
  MapPin,
  Plus,
  Search,
  ShieldCheck,
  Ship,
  TrendingUp,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import InquireLink from "@/components/InquireLink";
import InquiryForm from "@/components/InquiryForm";
import { bookCallHref, founders, legal, site, type ProductValue } from "@/lib/site";

const onRequest: { value: ProductValue; name: string; line: string; img: string; alt: string }[] = [
  {
    value: "coffee",
    name: "Coffee",
    line: "On request. Green coffee is not an active offer today.",
    img: "/images/coffee.webp",
    alt: "Ripe coffee cherries on the branch",
  },
  {
    value: "vanilla",
    name: "Vanilla",
    line: "On request. Cured vanilla beans are not an active offer today.",
    img: "/images/vanilla.webp",
    alt: "Bundle of cured vanilla beans",
  },
  {
    value: "pepper",
    name: "Pepper",
    line: "On request. Whole pepper and spices are not an active offer today.",
    img: "/images/pepper.webp",
    alt: "Black peppercorns and green pepper berries",
  },
];

const cacaoSpecs = [
  { label: "Status", value: "Active offer: Cameroon dry beans" },
  { label: "Export", value: "Our Douala exporter partner" },
  { label: "Terms", value: "FOB Douala" },
  { label: "Grade", value: "Grade II standard; Grade I on request" },
  { label: "Volume", value: "Trial lots from 100 MT; 500 MT or more monthly" },
  { label: "EUDR", value: "Producer and plantation GPS data, once documented" },
];

const faqs = [
  {
    q: "What does Elementum Global do?",
    a: "We connect African cacao producers with international buyers, and coordinate each trade as a single point of contact. Our Douala exporter partner handles export at origin.",
  },
  {
    q: "Which products do you work with?",
    a: "Cameroon dry cacao beans are our current, active offer: FOB Douala, Grade II standard (Grade I on request), trial lots from 100 MT and monthly shipments of 500 MT or more. Green coffee, cured vanilla beans, whole pepper and spices, and metals and minerals are not active offers today. We can look into them on request, and we will say clearly if we do not have a live source.",
  },
  {
    q: "Do you hold your own stock?",
    a: "No. We work with trusted producers and partner exporters at origin and coordinate the trade between them and the buyer.",
  },
  {
    q: "How do specifications, pricing and terms work?",
    a: "Every request is different, so we discuss product details, volumes and terms personally on a call once we understand what you need. First-contact payment is typically by letter of credit (LC/DLC/SBLC) or cash against documents (CAD), in EUR. Pricing follows qualification and a signed NDA. Independent inspection can be arranged at the buyer’s cost.",
  },
  {
    q: "How do KYC and EUDR due diligence work?",
    a: "Before we name our Douala exporter partner or send pricing, we ask for a short NDA and a basic KYC exchange: legal entity details, a named decision-maker, and confirmation of volume, payment instrument and destination. We share a corresponding pack on our side, including our Delaware registration and EIN. On lots destined for the EU, we work with producer and plantation GPS data so that buyers can complete EUDR due diligence. A factual, lot-level file is provided once our Douala exporter partner has documented it; we will not claim a lot is “EUDR-ready” without that file.",
  },
  {
    q: "How do we start?",
    a: "If you are an importer, trader, processor or manufacturer looking at African cacao, or you want to discuss a requirement on request, email agent@elementumglobal.com or use the form. We will come back to you to arrange a short call. Every inquiry is read and answered personally.",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <Reveal />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-media">
            <Image src="/images/hero.webp" alt="Ripening cacao pods on a shaded cacao tree" fill priority sizes="100vw" />
          </div>
          <div className="container hero-inner">
            <span className="eyebrow">Cacao sourcing &amp; trade</span>
            <h1 id="hero-title">
              African cacao, <span className="accent">sourced at origin.</span>
            </h1>
            <p className="hero-sub">
              We connect African cacao producers with international buyers, and coordinate each trade as a single
              point of contact.
            </p>
            <div className="hero-actions">
              <a href={bookCallHref} className="btn btn--gold">
                Book a call <ArrowRight aria-hidden />
              </a>
              <a href="#products" className="btn btn--ghost-light">
                What we source
              </a>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="intro-title">
          <div className="container intro-grid">
            <div className="intro-media" data-reveal>
              <Image
                src="/images/forest.webp"
                alt="Young cacao trees growing under tall shade trees"
                width={1672}
                height={941}
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
            <div className="intro-copy" data-reveal>
              <span className="eyebrow">About us</span>
              <h2 id="intro-title" className="h2">
                Trade built on <span className="accent">relationships.</span>
              </h2>
              <p className="lead">
                Elementum Global LLC is a Delaware limited liability company. We connect African cacao producers with
                international buyers, and coordinate each trade as a single point of contact. Our Douala exporter
                partner handles export at origin. Specifications, roles and the KYC process are set out on this page.
              </p>
            </div>
          </div>
        </section>

        <section id="products" className="section section--sand" aria-labelledby="products-title">
          <div className="container">
            <div className="section-head section-head--center" data-reveal>
              <span className="eyebrow">Products</span>
              <h2 id="products-title" className="h2">
                What we <span className="accent">source.</span>
              </h2>
              <p className="lead">
                Cameroon dry cacao beans are the active offer. Coffee, vanilla, pepper and metals are on request.
              </p>
            </div>

            <article className="product product--lead" data-reveal>
              <div className="product-media">
                <Image
                  src="/images/cacao.webp"
                  alt="Cacao beans drying on a wooden rack"
                  fill
                  sizes="(max-width: 760px) 100vw, 52vw"
                />
                <span className="product-tag">Active offer</span>
              </div>
              <div className="product-body">
                <h3>Cameroon dry cacao beans</h3>
                <p>
                  Cameroon dry cacao beans are our current, active offer, through our Douala exporter partner: FOB
                  Douala, Grade II standard (Grade I on request), trial lots from 100 MT and monthly shipments of 500
                  MT or more. Producer and plantation GPS data can be provided to support EUDR due diligence. Pricing
                  and our Douala exporter partner’s identity are shared with qualified buyers after an introduction
                  and a signed NDA.
                </p>
                <ul className="product-specs">
                  {cacaoSpecs.map((spec) => (
                    <li key={spec.label}>
                      <span>{spec.label}</span>
                      {spec.value}
                    </li>
                  ))}
                </ul>
                <InquireLink product="cacao">Inquire about cacao</InquireLink>
              </div>
            </article>

            <div className="product-follow">
              <div data-reveal>
                <h3>Coffee, vanilla and pepper</h3>
                <p>
                  Green coffee, cured vanilla beans, and whole pepper and spices are not active offers today. We can
                  look into them on request.
                </p>
              </div>
              <div className="simple-products simple-products--3">
                {onRequest.map((p, i) => (
                  <article
                    key={p.value}
                    className="simple-product"
                    data-reveal
                    style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}
                  >
                    <div className="simple-product-media">
                      <Image src={p.img} alt={p.alt} fill sizes="(max-width: 800px) 100vw, 33vw" />
                      <span className="product-tag product-tag--quiet">On request</span>
                    </div>
                    <div className="simple-product-body">
                      <h4>{p.name}</h4>
                      <p>{p.line}</p>
                      <InquireLink product={p.value}>Ask about this</InquireLink>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="expanding">
              <article className="expand-card expand-card--minerals" data-reveal>
                <Image src="/images/minerals.webp" alt="Raw mineral ore samples on slate" fill sizes="(max-width: 760px) 100vw, 60vw" />
                <span className="status-pill status-pill--quiet">Pipeline — on request</span>
                <h3>Metals &amp; minerals</h3>
                <p>Metals and minerals are a possible later line, not current supply. Ask us if you have a specific requirement.</p>
                <InquireLink product="metals-minerals">Ask about a requirement</InquireLink>
              </article>
              <article className="expand-card expand-card--agri" data-reveal style={{ ["--reveal-delay" as string]: "80ms" }}>
                <span className="status-pill status-pill--quiet">On request</span>
                <h3>Other agricultural products</h3>
                <p>We can look into other products on request. We will say clearly if we do not have a live source.</p>
                <InquireLink product="other-agri">Ask about a product</InquireLink>
              </article>
            </div>
          </div>
        </section>

        <section id="services" className="section" aria-labelledby="services-title">
          <div className="container">
            <div className="section-head section-head--center" data-reveal>
              <span className="eyebrow">What we do</span>
              <h2 id="services-title" className="h2">
                From origin <span className="accent">to buyer.</span>
              </h2>
            </div>
            <ul className="services" role="list">
              <li className="service" data-reveal>
                <div className="service-icon">
                  <Search aria-hidden />
                </div>
                <h3>Sourcing</h3>
                <p>Finding reliable supply and the right partners at origin.</p>
              </li>
              <li className="service" data-reveal style={{ ["--reveal-delay" as string]: "80ms" }}>
                <div className="service-icon">
                  <TrendingUp aria-hidden />
                </div>
                <h3>Buyer relationships</h3>
                <p>Building lasting partnerships with buyers worldwide.</p>
              </li>
              <li className="service" data-reveal style={{ ["--reveal-delay" as string]: "160ms" }}>
                <div className="service-icon">
                  <Handshake aria-hidden />
                </div>
                <h3>Trade coordination</h3>
                <p>One point of contact to bring each trade together.</p>
              </li>
            </ul>

            <div className="model" data-reveal>
              <div className="model-media">
                <Image src="/images/port.webp" alt="Container port with cranes at dusk" fill sizes="(max-width: 860px) 100vw, 50vw" />
              </div>
              <div className="model-copy">
                <span className="eyebrow">How we work</span>
                <h3>Clear roles. One point of contact.</h3>
                <p>
                  Our partner exporters handle export at origin. We manage the relationships and keep every trade
                  moving, so buyers and producers always know who to talk to.
                </p>
              </div>
            </div>

            <ul className="audience audience--3" role="list" aria-label="Who we work with">
              <li data-reveal>
                <Building2 aria-hidden />
                <h3>Importers &amp; traders</h3>
              </li>
              <li data-reveal style={{ ["--reveal-delay" as string]: "60ms" }}>
                <Factory aria-hidden />
                <h3>Processors &amp; manufacturers</h3>
              </li>
              <li data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
                <Ship aria-hidden />
                <h3>Trade &amp; logistics partners</h3>
              </li>
            </ul>
          </div>
        </section>

        <section id="compliance" className="section section--dark" aria-labelledby="compliance-title">
          <div className="container">
            <div className="section-head" data-reveal>
              <span className="eyebrow">Compliance &amp; KYC</span>
              <h2 id="compliance-title" className="h2">
                How we work with <span className="accent">counterparties.</span>
              </h2>
              <p className="lead">
                Elementum Global coordinates trade between buyers and partner exporters at origin. We do not hold
                stock. We screen counterparties before sharing sensitive commercial details.
              </p>
            </div>
            <ul className="commitments" role="list">
              <li className="commitment" data-reveal>
                <div className="commitment-icon">
                  <ShieldCheck aria-hidden />
                </div>
                <h3>NDA and KYC before commercial detail</h3>
                <p>
                  Before we name our Douala exporter partner or send pricing, we ask for a short NDA and a basic KYC
                  exchange: legal entity details, a named decision-maker, and confirmation of volume, payment
                  instrument and destination. We share a corresponding pack on our side, including our Delaware
                  registration and EIN.
                </p>
              </li>
              <li className="commitment" data-reveal style={{ ["--reveal-delay" as string]: "80ms" }}>
                <div className="commitment-icon">
                  <MapPin aria-hidden />
                </div>
                <h3>EUDR due diligence, lot by lot</h3>
                <p>
                  On lots destined for the EU, we work with producer and plantation GPS data so that buyers can
                  complete EUDR due diligence. A factual, lot-level file is provided once our Douala exporter partner
                  has documented it; we will not claim a lot is “EUDR-ready” without that file.
                </p>
              </li>
              <li className="commitment" data-reveal style={{ ["--reveal-delay" as string]: "160ms" }}>
                <div className="commitment-icon">
                  <Landmark aria-hidden />
                </div>
                <h3>Letters of credit or cash against documents</h3>
                <p>
                  Payment is typically by letter of credit (LC/DLC/SBLC) or cash against documents (CAD), in EUR.
                  Independent inspection can be arranged at the buyer’s cost.
                </p>
              </li>
            </ul>
          </div>
        </section>

        <section id="team" className="section" aria-labelledby="team-title">
          <div className="container">
            <div className="section-head section-head--center" data-reveal>
              <span className="eyebrow">Team</span>
              <h2 id="team-title" className="h2">
                The <span className="accent">team.</span>
              </h2>
              <p className="lead">Elementum Global is owned and run by its two co-founders.</p>
            </div>
            <ul className="team" role="list">
              {founders.map((person, i) => (
                <li key={person.name} className="team-card" data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                  <div className="avatar" aria-hidden="true">
                    {person.initials}
                  </div>
                  <div className="team-copy">
                    <h3>{person.name}</h3>
                    <p className="team-role">{person.role}</p>
                    <p>{person.bio}</p>
                    {person.linkedIn ? (
                      <a className="team-link" href={person.linkedIn} target="_blank" rel="noopener noreferrer">
                        <span aria-hidden="true">LinkedIn</span>
                        <ArrowUpRight aria-hidden />
                        <span className="sr-only">{person.name} on LinkedIn (opens in a new tab)</span>
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="faq" className="section section--sand" aria-labelledby="faq-title">
          <div className="container faq-wrap">
            <div className="section-head section-head--center" data-reveal>
              <span className="eyebrow">FAQ</span>
              <h2 id="faq-title" className="h2">
                Good <span className="accent">to know.</span>
              </h2>
            </div>
            <div className="faq" data-reveal>
              {faqs.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>
                    {f.q}
                    <Plus aria-hidden />
                  </summary>
                  <p className="answer">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="inquiry" className="section" aria-labelledby="inquiry-title">
          <div className="container inquiry-grid">
            <div className="inquiry-copy" data-reveal>
              <span className="eyebrow">Contact</span>
              <h2 id="inquiry-title" className="h2">
                Book a <span className="accent">call.</span>
              </h2>
              <p className="lead">
                If you are an importer, trader, processor or manufacturer looking at African cacao, or you want to
                discuss a requirement on request, email us or use the form. We will come back to you to arrange a
                short call.
              </p>
              <a href={bookCallHref} className="btn btn--gold">
                Book a call <ArrowRight aria-hidden />
              </a>
              <ul className="contact-list" role="list">
                <li>
                  <span className="contact-icon">
                    <Mail aria-hidden />
                  </span>
                  <div>
                    <small>Email</small>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </div>
                </li>
              </ul>
              <div className="company-note">
                <h3>Company</h3>
                <p>{legal.entity}</p>
                <p>{legal.office}</p>
              </div>
            </div>
            <div data-reveal>
              <InquiryForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
