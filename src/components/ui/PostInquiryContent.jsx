import PageContent from "@/components/ui/PageContent";

export default function PostInquiryContent({
  html,
  className = "bg-[#F8FBFD]",
}) {
  if (!html) return null;
  return <PageContent html={html} className={className} />;
}
