import Container from "@/components/ui/Container";
import { UMRAH_GUIDE_HTML } from "@/lib/umrahPage";

export default function UmrahMonthContent() {
  return (
    <section className="bg-white py-7 sm:py-9">
      <Container>
        <div
          className="blog-content !mt-0 w-full"
          dangerouslySetInnerHTML={{ __html: UMRAH_GUIDE_HTML }}
        />
      </Container>
    </section>
  );
}
