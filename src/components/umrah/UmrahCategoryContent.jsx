import Container from "@/components/ui/Container";

export default function UmrahCategoryContent({ category }) {
  if (!category.contentHtml) return null;

  return (
    <section className="bg-white py-8 sm:py-10">
      <Container>
        <div
          className="blog-content !mt-0 w-full text-left"
          dangerouslySetInnerHTML={{ __html: category.contentHtml }}
        />
      </Container>
    </section>
  );
}
