export type NavigationItem = {
  href: string;
  label: string;
};

export type NavigationGroup = {
  title: string;
  items: NavigationItem[];
};
