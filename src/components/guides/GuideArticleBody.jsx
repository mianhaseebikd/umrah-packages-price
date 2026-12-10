/**
 * Renders editor-friendly HTML inside .blog-content.
 * Paste clean HTML (h2, p, ul, table, img, blockquote, .content-split) — styles come from globals.css.
 */
export default function GuideArticleBody({ article }) {
  if (!article?.html) {
    return (
      <div className="blog-content">
        <p>
          Full article content for this guide will be published soon. Meanwhile,
          browse other Umrah guides or compare package prices.
        </p>
      </div>
    );
  }

  return (
    <div
      className="blog-content"
      dangerouslySetInnerHTML={{ __html: article.html }}
    />
  );
}
