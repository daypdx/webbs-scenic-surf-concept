import type { Metadata } from "next";
import { InnerHero, PageFrame, RoomCard } from "../components";
import { rooms } from "../data";

export const metadata: Metadata = { title: "Rooms", description: "Compare the six legacy room categories at Webb’s Scenic Surf." };

export default function RoomsPage() {
  return <PageFrame>
    <InnerHero eyebrow="Rooms at Webb’s" title="Choose your view of the Pacific." text="Six distinct legacy room categories make it easier to find the right balance of space, kitchen setup and outdoor access. Every detail below is a draft pending owner confirmation." />
    <section className="caveatBand"><div className="shell caveatGrid"><strong>Before you choose</strong><p>This private concept models room information from the legacy website. Exact beds, capacities, views, amenities, age rules, pet eligibility and accessibility features must be confirmed directly with the property.</p></div></section>
    <section className="section shell">
      <div className="roomGrid roomGridPage">{rooms.map((room) => <RoomCard key={room.slug} room={room} />)}</div>
    </section>
    <section className="section tableSection"><div className="shell">
      <div className="sectionHead"><div><p className="eyebrow">Compare at a glance</p><h2>The room lineup.</h2></div><p>Scroll horizontally on smaller screens. “Confirm” means the current detail has not been owner-approved for publication.</p></div>
      <p className="tableScrollCue" id="room-table-instructions">Swipe horizontally to compare every room detail <span aria-hidden="true">→</span></p>
      <div className="tableWrap" role="region" aria-label="Room comparison" aria-describedby="room-table-instructions" tabIndex={0}><table><thead><tr><th>Category</th><th>Level</th><th>View</th><th>Beds</th><th>Kitchen</th><th>Fireplace</th><th>Outdoor space</th><th>Policy note</th></tr></thead><tbody>{rooms.map((room) => <tr key={room.slug}><th>{room.name}<small>{room.numbers}</small></th><td>{room.floor}</td><td>{room.view}</td><td>{room.beds}</td><td>{room.kitchen}</td><td>{room.fireplace}</td><td>{room.outdoor}</td><td>{room.policy}</td></tr>)}</tbody></table></div>
    </div></section>
    <section className="section shell confirmationPanel"><div><p className="eyebrow light">Planning note</p><h2>Call for the current room fit.</h2><p>For exact occupancy, age, pet or accessibility needs, speak with the property before making plans.</p></div><div><a className="button buttonSand" href="tel:+15034362706">Call (503) 436-2706</a><a className="textLink lightLink" href="mailto:webbsscenicsurf@gmail.com">Email the property →</a></div></section>
  </PageFrame>;
}
