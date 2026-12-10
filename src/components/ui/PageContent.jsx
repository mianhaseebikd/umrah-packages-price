import Container from "@/components/ui/Container";

export default function PageContent({
  html,
  eyebrow = null,
  title = null,
  className = "bg-white",
}) {
  if (!html) return null;

  return (
    <section className={`py-8 sm:py-10 ${className}`}>
      <Container>
        {(eyebrow || title) && (
          <div className="mb-6 max-w-3xl text-left">
            {eyebrow ? (
              <p className="mb-1.5 text-sm font-medium text-teal">{eyebrow}</p>
            ) : null}
            {title ? (
              <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                {title}
              </h2>
            ) : null}
          </div>
        )}
        <div
          className="blog-content !mt-0 w-full text-left"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </Container>
    </section>
  );
}
