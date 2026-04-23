// Shared navigation and footer injected into every page

const BOOK_URL = "https://clientportal.uk.zandahealth.com/clientportal/northwalesreflections";

function injectNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const links = [
    { href: 'index.html',    label: 'Home' },
    { href: 'about.html',    label: 'About' },
    { href: 'team.html',     label: 'Our Team' },
    { href: 'services.html', label: 'Services' },
    { href: 'prices.html',   label: 'Prices' },
    { href: 'faq.html',      label: 'FAQ' },
    { href: 'contact.html',  label: 'Contact' },
  ];

  const nav = document.createElement('nav');
  nav.id = 'nav';
  nav.innerHTML = `
    <a href="index.html" class="nav-brand">
      <span class="nav-brand-name">North Wales Reflections</span>
      <span class="nav-brand-sub">Counselling Services</span>
    </a>
    <ul class="nav-links">
      ${links.map(l => `<li><a href="${l.href}" ${currentPage === l.href ? 'class="active"' : ''}>${l.label}</a></li>`).join('')}
      <li><a href="${BOOK_URL}" class="nav-cta" target="_blank">Book Now</a></li>
    </ul>
  `;
  document.body.prepend(nav);

  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 10));
}

function injectFooter() {
  const footer = document.createElement('footer');
  footer.innerHTML = `
    <div class="footer-grid">
      <div>
        <div class="footer-brand-name">North Wales Reflections</div>
        <p class="footer-brand-desc">Professional counselling services in Colwyn Bay and across North Wales, delivered in person and online. Established 2015.</p>
        <div class="footer-accred">
          <span class="accred-chip">BACP</span>
          <span class="accred-chip">MBACP</span>
          <span class="accred-chip">Prestige Award 2023/24</span>
        </div>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <ul>
          <li><a href="services.html">Individual Counselling</a></li>
          <li><a href="services.html">Couples Counselling</a></li>
          <li><a href="services.html">Young People (11–18)</a></li>
          <li><a href="services.html">Online Counselling</a></li>
          <li><a href="services.html">Telephone Counselling</a></li>
          <li><a href="services.html">Workplace Wellbeing</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Practice</h4>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="team.html">Meet the Team</a></li>
          <li><a href="prices.html">Prices</a></li>
          <li><a href="faq.html">FAQs</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li><a href="${BOOK_URL}" target="_blank">Book Online</a></li>
          <li><a href="privacy.html">Privacy Policy</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2025 North Wales Reflections · Colwyn Bay, North Wales</p>
      <div class="footer-social">
        <a href="https://www.instagram.com/nwreflectionscounselling/" class="social-link" target="_blank" title="Instagram">IG</a>
        <a href="https://www.facebook.com/northwalesreflections" class="social-link" target="_blank" title="Facebook">FB</a>
      </div>
    </div>
  `;
  document.body.appendChild(footer);
}

function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  injectNav();
  injectFooter();
  initReveal();
});
