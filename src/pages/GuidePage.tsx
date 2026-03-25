import { ProgressBar } from '../components/ProgressBar';
import { Sidebar } from '../components/Sidebar';
import { GuideHero } from '../components/GuideHero';
import { GuideSection } from '../components/GuideSection';
import { guideSections } from '../data/guideSections';
import { useGuideNavigation } from '../hooks/useGuideNavigation';

export function GuidePage() {
  const { progress, activeSectionId } = useGuideNavigation();

  return (
    <>
      <ProgressBar progress={progress} />
      <Sidebar activeSectionId={activeSectionId} />

      <main className="main">
        <GuideHero />

        <div className="content">
          {guideSections.map((section) => (
            <GuideSection key={section.id} section={section} />
          ))}
        </div>
      </main>
    </>
  );
}
