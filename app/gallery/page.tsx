import type { Metadata } from "next";
import { InnerHero, PageFrame } from "../components";
import { galleryImages } from "../data";

export const metadata: Metadata = { title: "Gallery", description: "Private reference gallery for Webb’s Scenic Surf." };

export default function GalleryPage() {
  return <PageFrame>
    <InnerHero eyebrow="Private reference gallery" title="The coast, the rooms, the quiet in between." text="These legacy images help shape the concept’s tone. They are not approved publication assets and must be replaced with current, owner-supplied originals before launch." />
    <section className="rightsNotice"><div className="shell"><strong>Reference-only photography</strong><span>Permission is required before public reuse, advertising or portfolio display.</span></div></section>
    <section className="section shell"><div className="galleryMasonry">{galleryImages.map((image, index) => <figure key={image.src}><img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" /><figcaption><span>Reference {String(index + 1).padStart(2, "0")}</span><span>Private concept only</span></figcaption></figure>)}</div></section>
    <section className="section photoPlan"><div className="shell"><div className="sectionHead"><div><p className="eyebrow">For the finished site</p><h2>A simple, honest photo plan.</h2></div><p>Fresh photography should show guests exactly what they will experience, with consistent light and complete views of each room.</p></div><div className="photoPlanGrid"><div><span>01</span><h3>The defining view</h3><p>Pacific, Crescent Rocks and lighthouse context from the property.</p></div><div><span>02</span><h3>Every room type</h3><p>One wide establishing frame plus beds, kitchen, bath and fireplace details.</p></div><div><span>03</span><h3>Outdoor access</h3><p>Private decks, shared balconies, lawn and the path toward the beach.</p></div><div><span>04</span><h3>Family history</h3><p>One approved archival image and a current portrait, if the family wishes.</p></div></div></div></section>
  </PageFrame>;
}
