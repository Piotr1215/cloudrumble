// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const siteUrl = "https://cloudrumble.net";
const siteDescription =
  "Cloud Rumble by Piotr Zaniewski: IT certification notes and blogs on Kubernetes, cloud native, and platform engineering, plus conference talks and open source projects.";

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Cloud Rumble",
  tagline: "IT Certifications learning notes and blogs. Kubernetes and cloud native ramblings",
  url: siteUrl,
  baseUrl: "/",
  onBrokenLinks: "warn",
  favicon: "img/favicon.svg",
  organizationName: "Piotr1215",
  projectName: "dca-prep-kit",

  clientModules: [
    './src/webmcp.js',
  ],

  headTags: [
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            name: 'Cloud Rumble',
            url: siteUrl,
            description: siteDescription,
          },
          {
            '@type': 'Person',
            name: 'Piotr Zaniewski',
            url: 'https://github.com/Piotr1215',
            jobTitle: 'DevOps Engineer',
            sameAs: [
              'https://github.com/Piotr1215',
              'https://www.youtube.com/channel/UCkWVN7H3JqGtJ5Pv5bvCrAw',
            ],
          },
        ],
      }),
    },
  ],

  // Single tailwind plugin
  plugins: [
    ['./plugins/tailwind-plugin.cjs', {}],
    'plugin-image-zoom'
  ],

  themes: ['@docusaurus/theme-mermaid'],
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: "./sidebars.js",
          editUrl: ({ docPath }) =>
            `https://github.com/Piotr1215/dca-prep-kit/edit/master/docs/${docPath}`,
        },
        blog: {
          showReadingTime: true,
          blogSidebarTitle: "All posts",
          blogSidebarCount: "ALL",
          postsPerPage: 10,
          editUrl: "https://github.com/Piotr1215/cloudrumble/edit/master/",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      metadata: [
        { name: "description", content: siteDescription },
        { property: "og:description", content: siteDescription },
      ],
      algolia: {
        appId: "YVUCIOP9V7",
        apiKey: "ca28f15cd304fda34283080362ddefc6",
        indexName: "itcertificationsguide",
        contextualSearch: true,
        externalUrlRegex: "external\\.com|domain\\.com",
        searchParameters: {},
        searchPagePath: "search",
      },
      colorMode: {
        defaultMode: "dark",
      },
      navbar: {
        title: "Cloud Rumble",
        logo: {
          alt: "IT Certifications Guide",
          src: "img/logo.svg",
        },
        items: [
          {
            href: "https://learn-ai.cloudrumble.net",
            label: "Learn AI",
            position: "left",
          },
          {
            to: "/talks",
            label: "Talks",
            position: "left",
          },
          {
            to: "/projects",
            label: "Projects",
            position: "left",
          },
          {
            to: "/blog",
            label: "Blogs",
            position: "left",
          },
          {
            to: "/youtube",
            label: "Videos",
            position: "left",
          },
          {
            to: "/medium",
            label: "Medium",
            position: "left",
          },
          {
            href: "https://github.com/Piotr1215",
            label: "GitHub",
            position: "right",
          },
          {
            href: "https://medium.com/@piotrzan",
            label: "Medium",
            position: "right",
          },
          {
            href: "https://killercoda.com/decoder",
            label: "Killercoda",
            position: "right",
          },
          {
            href: "https://www.youtube.com/channel/UCkWVN7H3JqGtJ5Pv5bvCrAw",
            label: "YouTube",
            position: "right",
          },
          {
            href: "pathname:///blog/rss.xml",
            label: "RSS",
            position: "right",
          },
        ],
      },
      footer: {
        style: "dark",
        links: [
          {
            title: "Documentation",
            items: [
              {
                label: "Docs",
                to: "/docs/intro",
              },
            ],
          },
          {
            title: "Community",
            items: [
              {
                label: "Medium Blog",
                href: "https://medium.com/@piotrzan",
              },
              {
                label: "Fosstodon",
                href: "https://fosstodon.org/@piotr1215",
              },
            ],
          },
          {
            title: "More",
            items: [
              {
                label: "Blog",
                to: "/blog",
              },
              {
                label: "GitHub",
                href: "https://github.com/Piotr1215",
              },
              {
                label: "Impressum",
                to: "/impressum",
              },
            ],
          },
        ],
        copyright: `Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ["bash", "yaml", "toml", "ini", "gherkin"],
      },
      imageZoom: {
        selector: '.markdown img, .markdown .mermaid svg, article img, article .mermaid svg',
        options: {
          background: 'rgba(0, 0, 0, 0.8)',
          scrollOffset: 0,
        }
      },
    }),
};

export default config;
