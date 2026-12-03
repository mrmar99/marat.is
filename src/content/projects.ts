export type Project = {
  name: string;
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
};

// Only real, published projects belong here.
export const projects: Project[] = [
  {
    name: 'LeetCode to Russian',
    description:
      'Browser extension that shows LeetCode problems in Russian.',
    stack: ['TypeScript', 'WXT'],
    links: [
      {
        label: 'Chrome Web Store',
        href: 'https://chromewebstore.google.com/detail/leetcode-to-russian/omcekcjkhekdifemjbknfbijiabbjhmm',
      },
      { label: 'GitHub', href: 'https://github.com/mrmar99/leetcodeToRussian' },
    ],
  },
];
