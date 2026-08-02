import Link from "next/link";
import type { Room } from "./data";

export function ConceptNotice() {
  return <div className="conceptNotice" role="note">Private website concept — not the live Webb’s Scenic Surf website.</div>;
}

const nav = [
  ["Rooms", "/rooms"], ["Gallery", "/gallery"], ["Location", "/location"],
  ["Our Story", "/our-story"], ["Policies & FAQs", "/policies"], ["Contact", "/contact"],
];

export function SiteHeader() {
  return (
    <header className="siteHeader">
      <div className="shell navRow">
        <Link className="brand" href="/" aria-label="Webb’s Scenic Surf home"><span>Webb’s</span><small>Scenic Surf · Cannon Beach</small></Link>
        <nav className="desktopNav" aria-label="Primary navigation">{nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
        <Link className="availability" href="/contact#availability">Check availability <span>↗</span></Link>
        <details className="mobileMenu"><summary aria-label="Open navigation">Menu</summary><nav>{nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}<a href="tel:+15034362706">Call</a><a href="mailto:webbsscenicsurf@gmail.com">Email</a></nav></details>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="siteFooter">
      <div className="shell footerGrid">
        <div><Link className="brand footerBrand" href="/"><span>Webb’s</span><small>Scenic Surf · Cannon Beach</small></Link><p>A peaceful, personal oceanfront stay close to downtown Cannon Beach.</p></div>
        <div><h3>Visit</h3><p>255 N Larch St<br />Cannon Beach, OR 97110</p><p className="muted">Mail: PO Box 67<br />Cannon Beach, OR 97110</p></div>
        <div><h3>Contact</h3><p><a href="tel:+15034362706">(503) 436-2706</a><br /><a href="tel:+18003749322">(800) 374-9322</a><br /><a href="mailto:webbsscenicsurf@gmail.com">webbsscenicsurf@gmail.com</a></p></div>
        <div><h3>Explore</h3><div className="footerNav">{nav.slice(0, 5).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</div></div>
      </div>
      <div className="shell footerBottom"><span>Private concept · No reservations or payments are accepted here.</span><span>Family-run hospitality since 1942</span></div>
    </footer>
  );
}

export function PageIntro({ eyebrow, title, text, action }: { eyebrow: string; title: string; text: string; action?: { label: string; href: string } }) {
  return <div className="sectionHead"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div><div><p>{text}</p>{action && <Link className="textLink" href={action.href}>{action.label} <span aria-hidden="true">→</span></Link>}</div></div>;
}

export function RoomCard({ room }: { room: Room }) {
  return (
    <article className="roomCard" id={room.slug}>
      <div className="roomCardTop"><span>{room.numbers}</span><span>{room.view}</span></div>
      <h3>{room.name}</h3>
      <dl><div><dt>Level</dt><dd>{room.floor}</dd></div><div><dt>Beds</dt><dd>{room.beds}</dd></div><div><dt>Kitchen</dt><dd>{room.kitchen}</dd></div><div><dt>Outdoor</dt><dd>{room.outdoor}</dd></div></dl>
      <p className="confirmTag">◌ {room.policy}</p>
    </article>
  );
}

export function InnerHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <section className="innerHero"><div className="shell"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{text}</p></div></section>;
}

export function PageFrame({ children }: { children: React.ReactNode }) {
  return <><ConceptNotice /><SiteHeader /><main>{children}</main><SiteFooter /></>;
}
