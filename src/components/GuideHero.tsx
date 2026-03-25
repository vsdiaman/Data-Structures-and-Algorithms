import { guideHeroHtml } from '../data/guideHero';

export function GuideHero() {
  return (
    <div
      className="hero"
      id="top"
      dangerouslySetInnerHTML={{ __html: guideHeroHtml }}
    />
  );
}
