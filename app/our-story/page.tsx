import type { Metadata } from "next";
import { InnerHero, PageFrame } from "../components";

export const metadata: Metadata = { title: "Our Story", description: "The family-run story of Webb’s Scenic Surf in Cannon Beach." };

export default function StoryPage() {
  return <PageFrame>
    <InnerHero eyebrow="Family hospitality since 1942" title="A long welcome on the Oregon coast." text="Webb’s Scenic Surf is presented on its first-party site as third-generation, family owned and operated—a small oceanfront place built around personal care, quiet stays and returning guests." />
    <section className="section shell storyLead"><div className="storyQuote"><span>“</span><p>Come for the view; stay for the peaceful, cared-for feeling.</p></div><div><p className="eyebrow">The spirit of Webb’s</p><h2>Home-like, not hotel-like.</h2><p>The story is less about grandeur than familiarity: a clean, calm room; a Pacific view; a host who knows the property; and the feeling that Cannon Beach can be yours for a little while.</p><p>This concept stays intentionally careful about current ownership names and roles. Those details should be confirmed and approved by the family before publication.</p></div></section>
    <section className="timelineBand"><div className="shell"><p className="eyebrow light">A legacy in three chapters</p><div className="timeline"><div><strong>1942</strong><h3>The welcome begins</h3><p>Webb’s begins serving Cannon Beach guests, according to its first-party history.</p></div><div><strong>Three generations</strong><h3>Kept in the family</h3><p>The property is publicly described as third-generation family owned and operated.</p></div><div><strong>Today</strong><h3>A story to confirm</h3><p>Current ownership, operator names and an approved family portrait should be confirmed before launch.</p></div></div></div></section>
    <section className="section shell valuesGrid"><div><span>01</span><h3>Personal</h3><p>Warm, direct and grounded in real human hospitality.</p></div><div><span>02</span><h3>Peaceful</h3><p>An unhurried place that lets the ocean set the pace.</p></div><div><span>03</span><h3>Locally rooted</h3><p>A long relationship with Cannon Beach, told without exaggeration.</p></div><div><span>04</span><h3>Well cared for</h3><p>Cleanliness and thoughtful touches over resort-style spectacle.</p></div></section>
  </PageFrame>;
}
