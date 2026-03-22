import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
const swiftxLogo = "https://raw.githubusercontent.com/swiftxcity/swiftx/main/docs/public/logo.png"; // Placeholder for now or actual path

export const gitConfig = {
  user: 'swiftxcity',
  repo: 'swiftx',
  branch: 'main',
};

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <div className="flex items-center gap-2">
           <img src="/swiftxlogo.png" alt="SwiftX Logo" className="w-8 h-8 rounded" />
           <span className="font-bold text-xl tracking-tight bg-linear-to-r from-blue-400 to-white bg-clip-text text-transparent">SwiftX</span>
        </div>
      ),
    },
    links: [
      {
        text: 'Documentation',
        url: '/docs',
        active: 'nested-url',
      },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}

