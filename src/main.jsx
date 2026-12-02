import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, ArrowUpRight, Heart, Menu, X, Instagram, MessageCircle, Sparkles, Gift, HandHeart, ChevronLeft, ChevronRight, Plus, Minus, Check } from 'lucide-react';
import './styles.css';

const IMG = '/images/';
const products = [
  { id: 1, name: 'Christmas Tic-Tac-Toe', category: 'Festive keepsakes', tag: 'Festive favourite', description: 'A little festive fun, handmade in clay. A playful keepsake for Christmas gifting, family game nights and holiday décor.', images: ['product-01-christmas-1.png', 'product-01-christmas-2.png', 'product-01-christmas-3.png'], customization: 'Ask about colour and festive design variations.' },
  { id: 2, name: 'Floral Initial Bag Charms', category: 'Bag charms & keychains', tag: 'Personalised', description: 'A sweet little charm with hand-painted florals, a heart and your chosen initial. Made to add a personal touch to your everyday bag.', images: ['product-02-floral-charms-1.png', 'product-02-floral-charms-2.png', 'product-02-floral-charms-3.png'], customization: 'Choose your initial and ask about colour or flower details.' },
  { id: 3, name: 'Cricket Jersey Keychains', category: 'Sports keepsakes', tag: 'Custom name & number', description: 'Tiny jersey-inspired keepsakes for cricket lovers, finished with custom name and number details.', images: ['product-03-cricket-jersey-1.png', 'product-03-cricket-jersey-2.png'], customization: 'Share the jersey colour, name and number you would like.' },
  { id: 4, name: 'Custom Team Jersey Keychains', category: 'Sports keepsakes', tag: 'Made for fans', description: 'A miniature team-inspired jersey charm, handmade with bold colours and personalised details.', images: ['product-04-team-jersey-1.png', 'product-04-team-jersey-2.png'], customization: 'Ask about your favourite team colours, name and number.' },
  { id: 5, name: 'Football Jersey Keychains', category: 'Sports keepsakes', tag: 'Personalised', description: 'Carry your love for the game with a tiny custom football jersey keychain made just for you.', images: ['product-05-football-jersey.png'], customization: 'Personalise it with a name, number and jersey colour.' },
  { id: 6, name: 'Cute Mini Clay Charms', category: 'Mini clay art', tag: 'Cute little things', description: 'A cheerful collection of tiny handmade designs — from flowers and stars to playful characters and food-inspired keepsakes.', images: ['product-06-mini-charms-1.png', 'product-06-mini-charms-2.png'], customization: 'Ask about available designs or share an idea for a custom mini.' },
  { id: 7, name: 'Miniature Clay Art', category: 'Mini clay art', tag: 'Hand-painted', description: 'Small pieces with lots of personality. These hand-painted mini clay keepsakes make thoughtful little gifts and collectibles.', images: ['product-07-mini-art-1.png', 'product-07-mini-art-2.png'], customization: 'Custom themes and colour ideas can be discussed.' },
];
const categories = ['All pieces', 'Bag charms & keychains', 'Sports keepsakes', 'Mini clay art', 'Festive keepsakes'];

// Add the business WhatsApp number here in international format, digits only (example: 919876543210).
// Leave blank to open WhatsApp's share/contact chooser with the prepared message.
const WHATSAPP_NUMBER = '';
const INSTAGRAM_URL = 'https://www.instagram.com/'; // Replace with the brand's Instagram profile URL.
function whatsapp(message) {
  const base = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : 'https://wa.me/';
  window.open(`${base}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
}

function App() {
  const [activeCategory, setActiveCategory] = useState('All pieces');
  const [selected, setSelected] = useState(null);
  const [imageIndex, setImageIndex] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [form, setForm] = useState({ name: '', idea: '', occasion: '' });
  const visibleProducts = useMemo(() => activeCategory === 'All pieces' ? products : products.filter(p => p.category === activeCategory), [activeCategory]);

  const openProduct = (product) => { setSelected(product); setImageIndex(0); };
  const nextImage = (direction) => setImageIndex(i => (i + direction + selected.images.length) % selected.images.length);
  const submitCustom = (e) => {
    e.preventDefault();
    const message = `Hi SoftHeart Clay Co.! I'd love to enquire about a custom keepsake.\nName: ${form.name || 'Not provided'}\nOccasion: ${form.occasion || 'Not specified'}\nMy idea: ${form.idea || 'I would love to discuss ideas.'}`;
    whatsapp(message);
  };
  const goTo = (id) => { setMobileMenu(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

  return <>
    <div className="announcement"><span>Little things, made with a lot of love</span><span className="announce-heart">♡</span><span>Customisation available</span></div>
    <header className="header">
      <a className="brand" href="#top" aria-label="SoftHeart Clay Co home"><img src={`${IMG}brand-logo.png`} alt="Softheart Clay Co — Handmade with love" /></a>
      <nav className={mobileMenu ? 'nav nav-open' : 'nav'}>
        <button onClick={() => goTo('shop')}>Shop</button><button onClick={() => goTo('story')}>Our story</button><button onClick={() => goTo('custom')}>Custom orders</button><button onClick={() => goTo('contact')}>Contact</button>
      </nav>
      <div className="header-actions"><button className="header-order" onClick={() => goTo('custom')}>Make it yours <ArrowUpRight size={15} /></button><button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X /> : <Menu />}</button></div>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> THE LITTLE ART OF MAKING YOU SMILE</div>
          <h1>Handmade keepsakes,<br /><em>made with all heart.</em></h1>
          <p className="hero-lede">Tiny treasures, thoughtful details and one-of-a-kind pieces — lovingly shaped by hand, just for you.</p>
          <div className="hero-buttons"><button className="btn btn-dark" onClick={() => goTo('shop')}>Explore the collection <ArrowRight size={17} /></button><button className="text-link" onClick={() => goTo('custom')}>Create something custom <ArrowUpRight size={16} /></button></div>
          <div className="hero-note"><span className="note-icon"><Heart size={15} /></span><span>Cute <b>·</b> Custom <b>·</b> Handmade</span></div>
        </div>
        <div className="hero-art">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="hero-photo photo-main"><img src={`${IMG}product-02-floral-charms-3.png`} alt="Handmade floral clay bag charm" /></div>
          <div className="hero-photo photo-small"><img src={`${IMG}product-06-mini-charms-1.png`} alt="Colourful miniature handmade clay charms" /></div>
          <div className="hero-sticker"><span>made</span><strong>with<br />love</strong><Heart size={18} fill="currentColor" /></div>
          <span className="sparkle sparkle-a">✳</span><span className="sparkle sparkle-b">✧</span>
        </div>
        <div className="hero-bottom">A little handmade happiness <span>✳</span> For you, or someone you love</div>
      </section>

      <section className="values-strip" aria-label="Our values"><div><HandHeart /><span>Made by hand</span></div><div><Sparkles /><span>Thoughtful details</span></div><div><Gift /><span>Made for gifting</span></div><div><Heart /><span>Made with love</span></div></section>

      <section className="shop-section section-pad" id="shop">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> THE SOFTHEART COLLECTION</div><h2>Little things to <em>love.</em></h2><p>Meet the handmade pieces that bring a little joy to the everyday.</p></div><div className="collection-count">07 <span>collections<br />to explore</span></div></div>
        <div className="filters" role="group" aria-label="Filter products">{categories.map(c => <button key={c} className={activeCategory === c ? 'filter active' : 'filter'} onClick={() => setActiveCategory(c)}>{c}</button>)}</div>
        <div className="product-grid">{visibleProducts.map((p, i) => <article className="product-card" key={p.id} style={{ '--delay': `${i * 55}ms` }}>
          <button className="product-image" onClick={() => openProduct(p)} aria-label={`View ${p.name}`}><img src={`${IMG}${p.images[0]}`} alt={p.name} /><span className="product-tag">{p.tag}</span><span className="quick-view">Quick view <ArrowUpRight size={14} /></span></button>
          <div className="product-meta"><div><span className="product-category">{p.category}</span><h3>{p.name}</h3></div><button className="round-arrow" onClick={() => openProduct(p)} aria-label={`View ${p.name}`}><ArrowUpRight size={18} /></button></div>
          <button className="enquire-link" onClick={() => whatsapp(`Hi SoftHeart Clay Co.! I'm interested in ${p.name}. Could you share the details and pricing?`)}>Enquire for details <ArrowRight size={14} /></button>
        </article>)}</div>
        {visibleProducts.length === 0 && <p className="empty-state">More handmade pieces coming soon.</p>}
        <div className="shop-footnote"><span>♡</span> Every piece is handmade, so tiny variations make yours special.</div>
      </section>

      <section className="story-section" id="story"><div className="story-image"><img src={`${IMG}product-06-mini-charms-1.png`} alt="A handful of colourful handmade clay miniatures" /><span className="image-caption">A little colour, a lot of heart.</span></div><div className="story-copy"><div className="eyebrow"><span className="eyebrow-line" /> A LITTLE ABOUT US</div><h2>Made slowly.<br /><em>Loved forever.</em></h2><p>At SoftHeart Clay Co., we believe the smallest things can hold the biggest feelings. Each keepsake is shaped and finished by hand, with playful details and plenty of love.</p><p>From a charm that feels like <i>you</i> to a tiny gift that says “I thought of you”, we're here to make everyday moments a little more meaningful.</p><div className="signature">Handmade with love <span>♡</span></div><button className="text-link" onClick={() => goTo('custom')}>Let's make something special <ArrowUpRight size={16} /></button></div></section>

      <section className="custom-section section-pad" id="custom"><div className="custom-intro"><div className="eyebrow"><span className="eyebrow-line" /> YOUR IDEA, OUR LITTLE CLAY MAGIC</div><h2>Have something<br /><em>in mind?</em></h2><p>Names, numbers, favourite colours or a tiny idea you've been dreaming about — tell us what you'd love and let's make it personal.</p><div className="custom-perks"><div><Check size={15} /> Personalised details</div><div><Check size={15} /> Thoughtful gifting</div><div><Check size={15} /> Made just for you</div></div></div>
        <form className="custom-form" onSubmit={submitCustom}><div className="form-top"><span>LET'S CREATE TOGETHER</span><Heart size={19} /></div><label>Your name<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="What should we call you?" /></label><label>What's the occasion? <select value={form.occasion} onChange={e => setForm({ ...form, occasion: e.target.value })}><option value="">Choose an occasion</option><option>Just because</option><option>Birthday</option><option>Anniversary</option><option>Festive gifting</option><option>Personal keepsake</option><option>Other</option></select></label><label>Tell us your idea<textarea rows="3" value={form.idea} onChange={e => setForm({ ...form, idea: e.target.value })} placeholder="A name, a colour, a tiny idea..." /></label><button className="btn btn-dark form-submit" type="submit">Send your idea on WhatsApp <ArrowUpRight size={17} /></button><p className="form-small">No idea is too tiny. We'd love to hear it.</p></form>
      </section>

      <section className="quote-band"><span className="quote-mark">“</span><p>It's not just clay.<br /><em>It's a little piece of someone's heart.</em></p><span className="quote-flower">✳</span></section>

      <section className="contact-section section-pad" id="contact"><div><div className="eyebrow"><span className="eyebrow-line" /> SAY HELLO</div><h2>Let's make<br /><em>someone smile.</em></h2><p>Have a question, a custom idea or just want to say hi? We'd love to hear from you.</p></div><div className="contact-actions"><button className="btn btn-dark" onClick={() => whatsapp('Hi SoftHeart Clay Co.! I would love to know more about your handmade products.')}> <MessageCircle size={17} /> Chat with us <ArrowUpRight size={16} /></button><a className="social-link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram size={18} /> Find us on Instagram <ArrowUpRight size={15} /></a><span className="contact-note">For orders, custom requests and all things handmade ♡</span></div></section>
    </main>

    <footer className="footer"><div className="footer-main"><div className="footer-brand"><img src={`${IMG}brand-logo.png`} alt="Softheart Clay Co" /><p>Handcrafted keepsakes,<br />made with all heart. 🤍</p></div><div className="footer-links"><span>EXPLORE</span><button onClick={() => goTo('shop')}>Shop the collection</button><button onClick={() => goTo('story')}>Our story</button><button onClick={() => goTo('custom')}>Custom orders</button></div><div className="footer-links"><span>LET'S CONNECT</span><button onClick={() => goTo('contact')}>Contact us</button><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} /></a></div><div className="footer-signoff">A tiny bit of magic,<br /><em>made by hand.</em> <span>♡</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} SoftHeart Clay Co.</span><span>Made with love, one little piece at a time.</span><a href="#top">Back to top ↑</a></div></footer>

    {selected && <div className="modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setSelected(null); }}><div className="product-modal" role="dialog" aria-modal="true" aria-label={selected.name}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close"><X /></button><div className="modal-gallery"><img src={`${IMG}${selected.images[imageIndex]}`} alt={`${selected.name} image ${imageIndex + 1}`} />{selected.images.length > 1 && <><button className="gallery-arrow left" onClick={() => nextImage(-1)} aria-label="Previous image"><ChevronLeft /></button><button className="gallery-arrow right" onClick={() => nextImage(1)} aria-label="Next image"><ChevronRight /></button><div className="gallery-dots">{selected.images.map((_, i) => <button key={i} className={i === imageIndex ? 'dot current' : 'dot'} onClick={() => setImageIndex(i)} aria-label={`Image ${i + 1}`} />)}</div></>}</div><div className="modal-info"><span className="product-category">{selected.category}</span><h2>{selected.name}</h2><p>{selected.description}</p><div className="custom-detail"><Sparkles size={17} /><span>{selected.customization}</span></div><div className="modal-note">Handmade with love · Customisation available</div><button className="btn btn-dark modal-cta" onClick={() => whatsapp(`Hi SoftHeart Clay Co.! I'm interested in ${selected.name}. ${selected.customization} Could you please share pricing and details?`)}>Enquire on WhatsApp <ArrowUpRight size={17} /></button></div></div></div>}
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
