import type { Metadata } from "next";
import Link from "next/link";
import { InnerHero, PageFrame } from "../components";
import { basePath } from "../data";

export const metadata: Metadata = { title: "Location", description: "Find Webb’s Scenic Surf in Cannon Beach, Oregon." };

export default function LocationPage() {
  return <PageFrame>
    <InnerHero eyebrow="Cannon Beach, Oregon" title="Between the Pacific and the heart of town." text="An oceanfront setting with downtown shops, galleries and restaurants about 1.5 blocks away—close enough to wander, quiet enough to settle in." />
    <section className="section shell locationPageGrid"><div className="mapCard" aria-label="Stylized location diagram"><div className="mapOcean">PACIFIC OCEAN<div className="waveLines" /></div><div className="mapLand"><span className="mapPin">Webb’s<br /><small>255 N Larch St</small></span><span className="mapDowntown">DOWNTOWN<br /><small>about 1.5 blocks</small></span><span className="mapStreet larch">N LARCH ST</span><span className="mapStreet spruce">N SPRUCE ST</span></div></div><div className="addressPanel"><p className="eyebrow">Find your way</p><h2>255 N Larch St</h2><p>Cannon Beach, Oregon 97110</p><a className="button buttonNavy" href="https://www.google.com/maps/search/?api=1&query=255+N+Larch+St+Cannon+Beach+OR+97110" target="_blank" rel="noreferrer">Open in maps ↗</a><dl><div><dt>From the property</dt><dd>Oceanfront setting</dd></div><div><dt>To downtown</dt><dd>Approximately 1.5 blocks</dd></div><div><dt>View context</dt><dd>Pacific Ocean, Crescent Rocks and Tillamook Lighthouse*</dd></div></dl><small>*Exact views vary by room and require confirmation.</small></div></section>
    <section className="section contextBand"><div className="shell contextGrid"><img src={`${basePath}/images/reference-03.jpg`} alt="Pacific beach view from the property area" width={800} height={596} loading="lazy" decoding="async" /><div><p className="eyebrow light">Coast at your own pace</p><h2>Step out slowly. Stay out awhile.</h2><p>The concept keeps location information practical: where the ocean is, how close town feels, and what to confirm before setting out. Specific walking times and room-by-room views are intentionally omitted until verified.</p><Link className="textLink lightLink" href="/contact">Get in touch →</Link></div></div></section>
  </PageFrame>;
}
