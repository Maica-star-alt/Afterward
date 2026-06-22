import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";

const faqs = [
  {
    id: "privacy",
    question: "Who can see my entries?",
    answer:
      "Only you, by default. Entries are private unless you explicitly share a decision with a teammate on a Teams plan. We don't read entries to train models or for any other purpose.",
  },
  {
    id: "forget",
    question: "What if I forget to check in?",
    answer:
      "Afterward emails you on the check-in date you set, and again a week later if you haven't responded. Unresolved entries also show up at the top of your dashboard so nothing quietly disappears.",
  },
  {
    id: "export",
    question: "Can I get my data out?",
    answer:
      "Yes, any time, in CSV or Markdown, on every plan including the free one. There's no lock-in — if you cancel, you can still export everything you've written for 90 days.",
  },
  {
    id: "teams",
    question: "Does this work for team or hiring decisions?",
    answer:
      "The Teams plan lets a group log a shared decision — say, a hiring panel's confidence on a candidate — and see calibration broken out by person, not just in aggregate.",
  },
  {
    id: "cancel",
    question: "What happens if I cancel?",
    answer:
      "Your account drops to the Free plan's limits and your existing entries stay intact and exportable. We don't delete history just because a subscription lapses.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 sm:py-32">
      <Container className="max-w-3xl">
        <SectionHeading
          eyebrow="Questions"
          title="Things people usually ask before their first entry."
          align="center"
          className="mx-auto"
        />
        <Reveal className="mt-14">
          <Accordion items={faqs} />
        </Reveal>
      </Container>
    </section>
  );
}
