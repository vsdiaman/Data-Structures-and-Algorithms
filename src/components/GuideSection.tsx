import type { GuideSection as GuideSectionData } from '../types/guide';

type GuideSectionProps = {
  section: GuideSectionData;
};

export function GuideSection({ section }: GuideSectionProps) {
  return (
    <section
      id={section.id}
      className="section"
      dangerouslySetInnerHTML={{ __html: section.html }}
    />
  );
}
