import Container from "@/components/ui/Container";
import FaqList from "@/components/ui/FaqList";

export default function GuideFaqs({ faqs = [] }) {
  if (!faqs.length) return null;

  return (
    <section className="bg-white pt-2 pb-6 sm:pt-3 sm:pb-8">
      <Container>
        <FaqList items={faqs} title="Frequently Asked Questions" />
      </Container>
    </section>
  );
}
