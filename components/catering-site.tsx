'use client'

import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Clock3, Heart, Menu, MessageCircle, Phone, Sparkles, Utensils, X } from 'lucide-react'
import { heavyMeals, riceBoxes, snacks, whatsappLink, type MenuItem } from '@/lib/menu-data'

const waGeneral = whatsappLink('Halo, saya ingin menanyakan layanan catering untuk acara saya. Boleh minta informasi mengenai menu dan pemesanannya?')

function WhatsAppButton({ children, href = waGeneral, className = '', light = false }: { children: React.ReactNode; href?: string; className?: string; light?: boolean }) {
  return <a className={`button ${light ? 'button-light' : 'button-dark'} ${className}`} href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={16} aria-hidden="true" /></a>
}

function MenuCard({ item }: { item: MenuItem }) {
  const message = item.category === 'Nasi Box'
    ? `Halo, saya tertarik memesan ${item.name}. Boleh minta informasi mengenai pemesanan nasi box tersebut?`
    : item.category === 'Snack'
      ? `Halo, saya tertarik dengan ${item.name}. Saya ingin menanyakan informasi mengenai pemesanan menu tersebut.`
      : `Halo, saya tertarik dengan menu ${item.name}. Boleh minta informasi lebih lanjut mengenai pemesanan menu tersebut?`
  return <article className="menu-card">
    <div className="menu-image-wrap"><img src={item.image} alt={item.name} className="menu-image" loading="lazy" /><span className="menu-tag">{item.category}</span></div>
    <div className="menu-card-body">
      <div className="menu-card-heading"><h3>{item.name}</h3><span className="menu-price">{item.price}</span></div>
      <p className="menu-description">{item.description}</p>
      {item.portion && <p className="menu-portion"><Utensils size={14} aria-hidden="true" />{item.portion}</p>}
      {item.note && <p className="menu-note"><Check size={14} aria-hidden="true" />{item.note}</p>}
      <a className="menu-order" href={whatsappLink(message)} target="_blank" rel="noreferrer">Pesan via WhatsApp <ArrowRight size={15} aria-hidden="true" /></a>
    </div>
  </article>
}

function MenuSection({ id, eyebrow, title, subtitle, items, className = '' }: { id: string; eyebrow: string; title: string; subtitle: string; items: MenuItem[]; className?: string }) {
  return <section className={`section menu-section ${className}`} id={id}>
    <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{subtitle}</p></div>
    <div className="menu-grid">{items.map((item) => <MenuCard key={item.id} item={item} />)}</div>
  </section>
}

export function CateringSite() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeMenu = () => setMobileOpen(false)
  const navItems = [['Home', '#home'], ['Makanan Berat', '#makanan-berat'], ['Nasi Box', '#nasi-box'], ['Snack', '#snack'], ['Tentang Kami', '#tentang'], ['Kontak', '#kontak']]
  const occasions = [
    { icon: Heart, title: 'Acara Keluarga', text: 'Hidangan untuk kumpul keluarga, syukuran, dan acara spesial.' },
    { icon: Clock3, title: 'Meeting & Kantor', text: 'Pilihan makanan berat dan nasi box untuk kebutuhan rapat maupun kantor.' },
    { icon: Utensils, title: 'Arisan & Gathering', text: 'Menu untuk acara berkumpul bersama teman dan komunitas.' },
    { icon: Sparkles, title: 'Acara Spesial', text: 'Catering untuk ulang tahun, perayaan, dan berbagai kebutuhan lainnya.' },
  ]
  return <>
    <header className="site-header">
      <nav className="nav-shell" aria-label="Navigasi utama">
        <a href="#home" className="brand" onClick={closeMenu}><span className="brand-mark"><Utensils size={19} /></span><span>Dapur <b>Astutik</b><small>MASAKAN RUMAHAN</small></span></a>
        <div className={`nav-links ${mobileOpen ? 'nav-open' : ''}`}>
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="mobile-nav-cta" href={waGeneral} target="_blank" rel="noreferrer">Pesan via WhatsApp <ArrowUpRight size={15} /></a>
        </div>
        <a className="nav-cta" href={waGeneral} target="_blank" rel="noreferrer">Pesan via WhatsApp <ArrowUpRight size={15} /></a>
        <button className="mobile-toggle" type="button" aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button>
      </nav>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy"><span className="eyebrow"><span className="eyebrow-dot" /></span><h1>Masakan rumahan,<br />rasa yang selalu <em>dirindukan.</em></h1><p>Beragam pilihan hidangan lezat untuk menemani momen bersama keluarga, kebutuhan kantor, hingga acara spesial Anda.</p><div className="hero-actions"><a className="button button-dark" href="#makanan-berat">Lihat Menu <ArrowDown size={16} /></a><WhatsAppButton>Hubungi Kami</WhatsAppButton></div><div className="hero-note"><span className="note-avatars"><i>♥</i><i>✳</i><i>●</i></span></div></div>
        <div className="hero-visual"><img src="/images/hero-gulai.png" alt="Hidangan rumahan hangat tersaji di meja makan" fetchPriority="high" /><div className="hero-image-caption"><span>RASA RUMAH, DI SETIAP SUAPAN</span><b>Hidangan penuh cerita</b></div><div className="hero-stamp"><span>MASAKAN</span><strong>rumah</strong><span>DENGAN CINTA</span></div></div>
        <span className="hero-index">01 <i /> 04</span>
      </section>

      {/* <div className="trust-strip"><span><Check size={15} /> Dibuat segar sesuai pesanan</span><i /><span><Check size={15} /> Cocok untuk berbagi</span><i /><span><Check size={15} /> Pesan mudah via WhatsApp</span></div> */}

      <MenuSection id="makanan-berat" eyebrow="DARI DAPUR HARIAN" title="Menu Makanan Berat" subtitle="Pilihan hidangan dengan cita rasa khas rumahan, cocok untuk dinikmati bersama keluarga maupun berbagai acara." items={heavyMeals} />

      <section className="section rice-section" id="nasi-box"><div className="section-heading"><span className="eyebrow">PRAKTIS, LENGKAP, LEZAT</span><h2>Nasi Box</h2><p>Praktis, lengkap, dan lezat untuk berbagai kebutuhan. Cocok untuk meeting, acara keluarga, gathering, hingga kebutuhan catering kantor.</p></div><div className="menu-grid">{riceBoxes.map((item) => <MenuCard key={item.id} item={item} />)}</div><div className="wide-cta"><div><span className="eyebrow">UNTUK ACARA ANDA</span><h3>Butuh nasi box untuk acara atau pesanan dalam jumlah banyak?</h3><p>Hubungi kami untuk mendiskusikan kebutuhan catering Anda.</p></div><WhatsAppButton href={whatsappLink('Halo, saya ingin konsultasi nasi box untuk acara dan pesanan dalam jumlah banyak.')}>Konsultasi via WhatsApp</WhatsAppButton></div></section>

      <MenuSection id="snack" eyebrow="TEMAN NGOBROL FAVORIT" title="Snack & Jajanan" subtitle="Pilihan snack dan jajanan untuk teman berkumpul, acara kantor, arisan, hingga snack box." items={snacks} className="snack-section" />

      <section className="occasion-section"><div className="occasion-inner"><div className="section-heading"><span className="eyebrow">MOMEN APA PUN, KAMI TEMANI</span><h2>Temani setiap momen<br />dengan hidangan lezat.</h2><p>Dari pertemuan kecil hingga perayaan penuh cerita, biar hidangan hangat kami ikut melengkapi.</p></div><div className="occasion-grid">{occasions.map(({ icon: Icon, title, text }, index) => <article className="occasion-card" key={title}><span className="occasion-number">0{index + 1}</span><Icon size={23} strokeWidth={1.5} /><h3>{title}</h3><p>{text}</p></article>)}</div><div className="occasion-cta"><span>Ada acara yang ingin disiapkan?</span><a href={whatsappLink('Halo, saya ingin menanyakan layanan catering untuk acara saya. Boleh minta informasi mengenai menu dan pemesanannya?')} target="_blank" rel="noreferrer">Diskusikan bersama kami <ArrowUpRight size={16} /></a></div></div></section>

      <section className="about-section" id="tentang"><div className="about-photo"><img src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1100&q=85" alt="Suasana dapur rumah yang hangat" loading="lazy" /><div className="about-photo-tag">DARI DAPUR KAMI,<br /><b>UNTUK MOMEN ANDA</b></div></div><div className="about-copy"><span className="eyebrow">Astutik</span><h2>Dari dapur kami,<br />untuk <em>momen Anda.</em></h2><p>Kami percaya bahwa makanan bukan sekadar hidangan, tetapi juga bagian dari momen kebersamaan. Dengan pilihan menu masakan rumahan dan hidangan yang beragam, kami hadir untuk menemani keseharian, acara keluarga, hingga berbagai momen spesial Anda.</p><div className="about-signoff"><span className="signoff-line" />Hangat, seperti di rumah.</div><a className="text-link" href="#makanan-berat">Jelajahi pilihan menu <ArrowRight size={16} /></a></div></section>

      <section className="contact-section" id="kontak"><div className="contact-decoration" aria-hidden="true">✳</div><span className="eyebrow">KAMI SIAP MENYAPA</span><h2>Pesan hidangan<br /><em>favorit Anda.</em></h2><p>Untuk informasi menu, pemesanan catering, atau kebutuhan acara, hubungi kami langsung melalui WhatsApp.</p><a className="contact-phone" href="tel:+628561233811"><Phone size={16} />0856-1233-811</a><a className="button button-light contact-button" href={waGeneral} target="_blank" rel="noreferrer"><MessageCircle size={18} />Hubungi Kami via WhatsApp <ArrowUpRight size={16} /></a><div className="contact-services"><span><Check size={14} />Ketersediaan menu</span><span><Check size={14} />Pesanan nasi box</span><span><Check size={14} />Catering acara & jumlah besar</span></div></section>
    </main>

    <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><a href="#home" className="brand brand-footer"><span className="brand-mark"><Utensils size={19} /></span><span>Dapur <b>Astutik</b><small>MASAKAN RUMAHAN</small></span></a><p>Pilihan masakan rumahan dan catering untuk menemani berbagai momen kebersamaan.</p></div><div className="footer-nav"><span>JELAJAHI</span><a href="#makanan-berat">Makanan Berat</a><a href="#nasi-box">Nasi Box</a><a href="#snack">Snack & Jajanan</a><a href="#tentang">Tentang Kami</a></div><div className="footer-contact"><span>SAPA KAMI</span><p>Ingin menyiapkan hidangan untuk momen Anda?</p><a href={waGeneral} target="_blank" rel="noreferrer">0856-1233-811 <ArrowUpRight size={15} /></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Dapur Astutik. Dibuat dengan sepenuh hati.</span><a href="#home">Kembali ke atas ↑</a></div></footer>

    <a className="floating-wa" href={waGeneral} target="_blank" rel="noreferrer" aria-label="Hubungi Dapur Astutik melalui WhatsApp"><MessageCircle size={21} /><span>Pesan sekarang</span></a>
  </>
}
