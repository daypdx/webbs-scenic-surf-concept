import type { Metadata } from "next";
import { InnerHero, PageFrame } from "../components";

export const metadata: Metadata = { title: "Policies & FAQs", description: "Policy questions to confirm directly with Webb’s Scenic Surf." };

const faqs = [
  ["What time are check-in and check-out?", "Current times have not been confirmed for this concept. Please contact the property directly before your stay."],
  ["Are any rooms pet-friendly?", "Legacy pages mention limited, seasonal pet eligibility for certain rooms, but dates, eligible rooms and fees may be stale. Confirm directly with the property."],
  ["Are some rooms adult-only?", "Legacy room descriptions use an adult-only label for some categories. The current age threshold and eligible rooms require owner confirmation."],
  ["Which rooms work for families?", "Full Suites were historically positioned for families, but current capacities, bed configurations and occupancy rules must be confirmed."],
  ["What accessibility features are available?", "No accessibility feature should be inferred from floor level. Contact the property to discuss specific mobility, sensory or access needs."],
  ["What is the cancellation or deposit policy?", "Current deposit, cancellation, payment and minimum-stay terms are not included in this concept. Ask for the current terms before booking."],
  ["Is parking or Wi-Fi included?", "These amenities were not verified for this draft. The property can provide the current details."],
];

export default function PoliciesPage() {
  return <PageFrame>
    <InnerHero eyebrow="Policies & FAQs" title="Know what to confirm before you arrive." text="This private concept avoids repeating potentially stale rules. For anything that shapes your stay, the property’s current, owner-confirmed answer should lead." />
    <section className="section shell faqLayout"><div><p className="eyebrow">Quick note</p><h2>Current policies belong here—once approved.</h2><p>Until then, every answer below makes the uncertainty visible and points guests to a real person.</p><div className="contactMini"><strong>Speak with the property</strong><a href="tel:+15034362706">(503) 436-2706</a><a href="mailto:webbsscenicsurf@gmail.com">webbsscenicsurf@gmail.com</a></div></div><div className="faqList">{faqs.map(([q, a]) => <details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></section>
    <section className="section confirmChecklist"><div className="shell"><div className="sectionHead"><div><p className="eyebrow">Owner checklist</p><h2>Details needed before launch.</h2></div><p>A compact publishing checklist for turning this responsible private draft into an accurate live site.</p></div><div className="checkGrid">{["Room inventory & category names","Beds, capacity & exact views","Pet rooms, dates & fees","Age restrictions & threshold","Accessibility features","Check-in & check-out","Deposits & cancellation","Parking, Wi-Fi & housekeeping","Current booking provider","Photo and logo rights"].map((item) => <div key={item}><span>○</span>{item}</div>)}</div></div></section>
  </PageFrame>;
}
