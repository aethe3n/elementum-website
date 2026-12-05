import Image from "next/image";
import { bookCallHref, legal, site } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Image src="/images/logo-light.png" alt="Elementum Global" width={775} height={175} />
            <p>African cacao, sourced at origin.</p>
            <p>{legal.entity}</p>
          </div>
          <div className="footer-col">
            <h3>Products</h3>
            <ul role="list">
              <li>
                <a href="/#products">Cacao</a>
                <span className="footer-note">Active offer</span>
              </li>
              <li>
                <a href="/#products">Coffee, vanilla &amp; pepper</a>
                <span className="footer-note">On request</span>
              </li>
              <li>
                <a href="/#products">Metals &amp; minerals</a>
                <span className="footer-note">On request</span>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Company</h3>
            <ul role="list">
              <li><a href="/#team">The team</a></li>
              <li><a href="/#compliance">Compliance &amp; KYC</a></li>
              <li><a href="/#services">What we do</a></li>
              <li><a href="/#faq">FAQ</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Contact</h3>
            <ul role="list">
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={bookCallHref}>Book a call</a></li>
              <li><a href={site.url}>{site.url.replace("https://", "")}</a></li>
              <li>{legal.office}</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} {site.legalName}. All rights reserved.</span>
          <a href="/privacy">Privacy notice</a>
        </div>
      </div>
    </footer>
  );
}
