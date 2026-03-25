import { guideNavigation } from '../data/guideNavigation';

type SidebarProps = {
  activeSectionId: string;
};

export function Sidebar({ activeSectionId }: SidebarProps) {
  return (
    <nav className="sidebar" aria-label="Navegação do guia de DSA">
      <div className="sidebar-logo">
        <h1>DSA Completo</h1>
        <span>Do zero ao avançado · PT-BR</span>
      </div>

      {guideNavigation.map((group) => (
        <div key={group.title}>
          <div className="nav-section">{group.title}</div>

          {group.items.map((item) => {
            const sectionId = item.href.replace('#', '');
            const isActive = activeSectionId === sectionId;

            return (
              <a
                key={item.href}
                href={item.href}
                className={isActive ? 'active' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
