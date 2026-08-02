import type { Metadata } from "next";
import { InnerHero, PageFrame } from "../components";

export const metadata: Metadata = { title: "Contact", description: "Call or email Webb’s Scenic Surf in Cannon Beach." };

export default function ContactPage() {
  return <PageFrame>
    <InnerHero eyebrow="Contact Webb’s" title="A real person is the best place to start." text="Call or email the property for current room details, policies and booking guidance. This concept does not collect messages, accept reservations or process payments." />
    <section className="section shell contactGrid"><div className="contactCards"><a href="tel:+15034362706"><span>Local</span><strong>(503) 436-2706</strong><small>Tap to call ↗</small></a><a href="tel:+18003749322"><span>Toll-free</span><strong>(800) 374-9322</strong><small>Tap to call ↗</small></a><a className="emailContact" href="mailto:webbsscenicsurf@gmail.com"><span>Email</span><strong>webbsscenicsurf@gmail.com</strong><small>Open your email app ↗</small></a></div><div className="contactAddress"><p className="eyebrow">On the coast</p><h2>255 N Larch St</h2><p>Cannon Beach, OR 97110</p><hr /><p className="eyebrow">By mail</p><p>PO Box 67<br />Cannon Beach, OR 97110</p></div></section>
    <section className="availabilitySection" id="availability"><div className="shell availabilityGrid"><div><p className="eyebrow light">Reservation handoff</p><h2>Call now. Check dates online once confirmed.</h2><p>Webb’s legacy site points to a ResNexus reservation account. This private concept will not open that booking flow until the property confirms the account, inventory, rates, policies and final link.</p></div><div className="demoBox"><span>Future verified flow</span><strong>Check dates & rooms</strong><button type="button" disabled>ResNexus link pending owner confirmation</button><a className="button buttonSand" href="tel:+15034362706">Call for availability</a><small>Once approved, ResNexus—not this website—will handle availability, payments and confirmations.</small></div></div></section>
  </PageFrame>;
}
