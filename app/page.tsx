import Link from "next/link";
import { ConceptNotice, PageIntro, RoomCard, SiteFooter, SiteHeader } from "./components";
import { basePath, galleryImages, rooms } from "./data";

export default function Home() {
  return (
    <>
      <ConceptNotice />
      <SiteHeader />
      <main>
        <section className="hero">
          <img className="heroImage" src={`${basePath}/images/reference-01.jpg`} alt="Pacific Ocean and beach viewed from the property grounds" width={800} height={600} loading="eager" fetchPriority="high" decoding="async" />
          <div className="heroShade" />
          <div className="heroContent shell">
            <p className="eyebrow light">Family-run in Cannon Beach since 1942</p>
            <h1>Stay oceanfront. Walk to downtown Cannon Beach.</h1>
            <p className="heroCopy">Pacific views, a quiet coastal setting, and third-generation family hospitality.</p>
            <div className="buttonRow">
              <Link className="button buttonSand" href="/rooms">Compare Rooms <span aria-hidden="true">↗</span></Link>
              <a className="button buttonGhost" href="tel:+15034362706">Call for Availability</a>
            </div>
            <p className="imageCredit">Reference image · private concept only</p>
          </div>
        </section>

        <section className="facts shell" aria-label="Property highlights">
          <div><span className="factNumber">01</span><strong>Oceanfront setting</strong><p>Oceanfront and ocean-view room options.</p></div>
          <div><span className="factNumber">02</span><strong>Six room styles</strong><p>Across 14 numbered rooms, pending confirmation.</p></div>
          <div><span className="factNumber">03</span><strong>Close to downtown</strong><p>About 1.5 blocks to shops, galleries and restaurants.</p></div>
          <div><span className="factNumber">04</span><strong>Here since 1942</strong><p>Third-generation family hospitality.</p></div>
        </section>

        <section className="section shell">
          <PageIntro eyebrow="Find your room" title="A stay for every pace of the coast." text="Compare the legacy room categories at a glance. All room details shown in this private concept remain subject to owner confirmation." action={{label:"Compare all rooms", href:"/rooms"}} />
          <div className="roomGrid">
            {rooms.map((room) => <RoomCard key={room.slug} room={room} />)}
          </div>
        </section>

        <section className="heritageBand">
          <div className="shell heritageGrid">
            <div className="heritageMark" aria-hidden="true"><span>Since</span><strong>1942</strong></div>
            <div>
              <p className="eyebrow light">The Webb’s difference</p>
              <h2>A personal place by the Pacific.</h2>
              <p>Webb’s Scenic Surf has welcomed Cannon Beach guests with a personal touch since 1942. The property is presented as third-generation family owned and operated, with rooms shaped around ocean views, quiet stays and the comfort of a home away from home.</p>
              <Link className="textLink lightLink" href="/our-story">Read our story <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>

        <section className="section shell locationFeature">
          <div className="locationCopy">
            <p className="eyebrow">Cannon Beach, Oregon</p>
            <h2>The ocean out front. Downtown just around the corner.</h2>
            <p>Settle into the quieter north end of town with the beach at your doorstep and Cannon Beach’s shops, galleries and restaurants about 1.5 blocks away.</p>
            <div className="locationMeta">
              <span>255 N Larch St</span><span>Cannon Beach, OR 97110</span>
            </div>
            <Link className="button buttonNavy" href="/location">Explore the location</Link>
          </div>
          <div className="locationImageWrap">
            <img src={`${basePath}/images/reference-04.jpg`} alt="Cannon Beach shoreline and Crescent Rocks viewed from the property area" width={700} height={525} loading="lazy" decoding="async" />
            <span className="imageTag">Reference only</span>
          </div>
        </section>

        <section className="section galleryPreview">
          <div className="shell">
            <PageIntro eyebrow="A closer look" title="Rooms, views and room to exhale." text="A private preview using legacy reference imagery. Owner-approved originals are required before any public use." action={{label:"View the gallery", href:"/gallery"}} />
            <div className="galleryStrip">
              {galleryImages.slice(0, 3).map((image, index) => (
                <figure key={image.src} className={`galleryTile tile${index + 1}`}>
                  <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
                  <figcaption>Reference {String(index + 1).padStart(2, "0")} · private concept</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="finalCta">
          <div className="shell finalCtaInner">
            <div><p className="eyebrow light">Plan your stay</p><h2>Find the room that fits your Cannon Beach stay.</h2></div>
            <div className="finalLinks">
              <Link className="button buttonSand" href="/rooms">Compare rooms</Link>
              <a className="textLink lightLink" href="tel:+15034362706">Call (503) 436-2706</a>
              <a className="textLink lightLink" href="mailto:webbsscenicsurf@gmail.com">Email Webb’s</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
