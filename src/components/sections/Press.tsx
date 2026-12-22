import PressCarousel from "@/components/interactive/PressCarousel";
import { MediaCard } from "@/components/ui/MediaCard";
import { SectionHeadingLink } from "@/components/ui/SectionHeadingLink";
import { PRESS_ARTICLES } from "@/content/press-articles";

export default function Press() {
  return (
    <section id="press" className="bg-bg-page py-64 md:py-80">
      <div className="container-page flex flex-col gap-32 md:gap-48">
        <SectionHeadingLink title="О нас пишут" href="/media/?category=press#media-feed" label="Все публикации" />
        <PressCarousel>
          {PRESS_ARTICLES.map((article) => (
            <MediaCard key={article.href} article={article} variant="home" />
          ))}
        </PressCarousel>
      </div>
    </section>
  );
}
