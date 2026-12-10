import GuidesHero from "@/components/guides/GuidesHero";
import GuidesList from "@/components/guides/GuidesList";
import PageContent from "@/components/ui/PageContent";
import UmrahCta from "@/components/umrah/UmrahCta";
import { GUIDES_HOME_CONTENT_HTML } from "@/lib/pageContent";

export const metadata = {
  title: "Umrah Guides & Articles | UmrahPackagePrice.pk",
  description:
    "Practical Umrah guides for Pakistani pilgrims — rituals, packing, agencies, and honest package price breakdowns from Pakistan.",
};

export default function GuidesPage() {
  return (
    <>
      <GuidesHero />
      <GuidesList />
      <PageContent html={GUIDES_HOME_CONTENT_HTML} />
      <UmrahCta />
    </>
  );
}
