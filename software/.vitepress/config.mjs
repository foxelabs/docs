import { defineConfig } from 'vitepress'
import { nav, siteTitle, logo, logoLink, socialLinks, footer, shareHead, shareTags, pageTitles, SITE_URL } from '../../shared/theme.mjs'


// Index pages that only redirect (see vercel.json), kept out of the sitemap.
const REDIRECT_STUBS = ['better-disqus-comments/', 'loggedin/', 'lazy-load-for-comments/', 'convocept/']
export default defineConfig({
  title: 'Foxe Labs Docs',
  description: 'Official documentation for Foxe Labs software',
  lastUpdated: true,
  cleanUrls: true,
  base: '/software/',
  outDir: '../dist/software',
  // READMEs are for GitHub only — they link to directories, which are not pages.
  srcExclude: ['**/README.md'],
  // Sitemap page URLs resolve against this, so it must carry the base.
  sitemap: {
    hostname: `${SITE_URL}/software/`,
    // Product index pages only redirect to their Getting Started page.
    transformItems: (items) =>
      items.filter(({ url }) => !REDIRECT_STUBS.includes(url)),
  },
  head: [
    // One icon for every theme: white fox head in a rounded black tile, so it
    // reads on light and dark tabs alike. .ico is the fallback for browsers
    // without SVG icons — Safari never uses the SVG.
    ['link', { rel: 'icon', href: '/software/favicon.ico', sizes: '48x48 32x32 16x16' }],
    [
      'link',
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '96x96',
        href: '/software/favicon-96x96.png',
      },
    ],
    [
      'link',
      {
        rel: 'icon',
        type: 'image/svg+xml',
        sizes: 'any',
        href: '/software/favicon.svg',
      },
    ],
    [
      'link',
      {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/software/apple-touch-icon.png',
      },
    ],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'Foxe Labs' }],
    ['meta', { name: 'theme-color', content: '#0a0a0b' }],
    [
      'script',
      {
        async: '',
        src: 'https://www.googletagmanager.com/gtag/js?id=G-W70V9P7MJY',
      },
    ],
    [
      'script',
      {},
      `window.dataLayer = window.dataLayer || [];
			function gtag(){dataLayer.push(arguments);}
			gtag('js', new Date());
			gtag('config', 'G-W70V9P7MJY');`,
    ],
    ...shareHead,
  ],
  // Per-page title, description and canonical URL for share previews.
  transformHead: shareTags('/software/'),
  transformPageData: pageTitles('/software/'),

  appearance: 'dark',

  themeConfig: {
    siteTitle,
    logo,
    nav,
    logoLink,

    sidebar: [
      {
        text: 'Introduction',
        items: [{ text: 'Get Started', link: '/get-started' }],
      },
      {
        text: 'Convocept',
        items: [
          { text: 'Getting Started', link: '/convocept/getting-started' },
          { text: 'General', link: '/convocept/general' },
          { text: 'Appearance', link: '/convocept/appearance' },
          { text: 'Comment Form', link: '/convocept/composer' },
          { text: 'Spam & Moderation', link: '/convocept/moderation' },
          { text: 'Subscriptions', link: '/convocept/subscriptions' },
          { text: 'Advanced', link: '/convocept/advanced' },
          {
            text: 'Import from Disqus',
            link: '/convocept/import-from-disqus',
          },
          { text: 'Switching Plugins', link: '/convocept/switching-plugins' },
          { text: 'Theming', link: '/convocept/theming' },
          { text: 'Performance', link: '/convocept/performance' },
          { text: 'WP-CLI', link: '/convocept/wp-cli' },
          { text: 'Developer Docs', link: '/convocept/developer-docs' },
          { text: 'Changelog', link: '/convocept/changelog' },
        ],
      },
      {
        text: 'Loggedin',
        items: [
          { text: 'Getting Started', link: '/loggedin/getting-started' },
          { text: 'Login Limits', link: '/loggedin/general-settings' },
          { text: 'Lockout & Recovery', link: '/loggedin/lockout-recovery' },
          { text: 'Auto Logout', link: '/loggedin/auto-logout' },
          { text: 'Force Logout', link: '/loggedin/force-logout' },
          { text: 'User Sessions', link: '/loggedin/user-sessions' },
          { text: 'Compatibility', link: '/loggedin/compatibility' },
          { text: 'WP-CLI', link: '/loggedin/wp-cli' },
          {
            text: 'Add-ons',
            base: '/loggedin/addons',
            collapsed: true,
            items: [
              { text: 'Overview', link: '/' },
              { text: 'Active Sessions', link: '/active-sessions' },
              { text: 'Real-time Logout', link: '/realtime-logout' },
              { text: 'Login History', link: '/login-history' },
              { text: 'Limit Per User', link: '/limit-per-user' },
              { text: 'Limit Per Role', link: '/limit-per-role' },
            ],
          },
          { text: 'Developer Docs', link: '/loggedin/developer-docs' },
          { text: 'Changelog', link: '/loggedin/changelog' },
        ],
      },
      {
        text: 'Lazy Load for Comments',
        items: [
          {
            text: 'Getting Started',
            link: '/lazy-load-for-comments/getting-started',
          },
          {
            text: 'Loading Behaviour',
            link: '/lazy-load-for-comments/loading-behaviour',
          },
          { text: 'Load Button', link: '/lazy-load-for-comments/load-button' },
          { text: 'Cache Management', link: '/lazy-load-for-comments/cache' },
          {
            text: 'Developer Docs',
            link: '/lazy-load-for-comments/developer-docs',
          },
          { text: 'Changelog', link: '/lazy-load-for-comments/changelog' },
        ],
      },
      {
        text: 'Better Disqus Comments',
        items: [
          {
            text: 'Getting Started',
            link: '/better-disqus-comments/getting-started',
          },
          {
            text: 'Disqus Account',
            link: '/better-disqus-comments/disqus-account',
          },
          {
            text: 'Comment Loading',
            link: '/better-disqus-comments/comment-loading',
          },
          { text: 'Display', link: '/better-disqus-comments/display' },
          {
            text: 'Comment Sync',
            link: '/better-disqus-comments/comment-sync',
          },
          { text: 'SEO Mode', link: '/better-disqus-comments/seo-mode' },
          { text: 'Advanced', link: '/better-disqus-comments/advanced' },
          { text: 'Upgrading', link: '/better-disqus-comments/upgrading' },
          {
            text: 'Add-ons',
            base: '/better-disqus-comments/addons',
            collapsed: true,
            items: [
              { text: 'Overview', link: '/' },
              { text: 'Pro Bundle', link: '/premium-bundle' },
              { text: 'Advanced Buttons', link: '/advanced-buttons' },
              { text: 'Scroll Load', link: '/scroll-load' },
              {
                text: 'Comments for WooCommerce',
                link: '/woocommerce-comments',
              },
              { text: 'Comments for EDD', link: '/edd-comments' },
              { text: 'Comments Widget', link: '/comments-widget' },
              { text: 'Latest Comments Widget', link: '/latest-comments' },
            ],
          },
          {
            text: 'Developer Docs',
            link: '/better-disqus-comments/developer-docs',
          },
          { text: 'Changelog', link: '/better-disqus-comments/changelog' },
        ],
      },
      {
        text: 'WordPress Libraries',
        items: [
          { text: 'Overview', link: '/wp-libraries/' },
          {
            text: 'WP Cache Helper',
            base: '/wp-libraries/wp-cache-helper',
            collapsed: true,
            items: [
              { text: 'Overview', link: '/overview' },
              { text: 'Installation', link: '/installation' },
              { text: 'Usage', link: '/usage' },
              { text: 'Changelog', link: '/changelog' },
            ],
          },
          {
            text: 'WP Flash Notices',
            base: '/wp-libraries/wp-flash-notices',
            collapsed: true,
            items: [
              { text: 'Overview', link: '/overview' },
              { text: 'Installation', link: '/installation' },
              { text: 'Usage', link: '/usage' },
              { text: 'Changelog', link: '/changelog' },
            ],
          },
          {
            text: 'WP Freemius Client',
            base: '/wp-libraries/wp-freemius-client',
            collapsed: true,
            items: [
              { text: 'Overview', link: '/overview' },
              { text: 'Installation', link: '/installation' },
              { text: 'Usage', link: '/usage' },
              { text: 'Changelog', link: '/changelog' },
            ],
          },
          {
            text: 'WP Queue Process',
            base: '/wp-libraries/wp-queue-process',
            collapsed: true,
            items: [
              { text: 'Overview', link: '/overview' },
              { text: 'Installation', link: '/installation' },
              { text: 'Usage', link: '/usage' },
              { text: 'Changelog', link: '/changelog' },
            ],
          },
          {
            text: 'WP Review Notice',
            base: '/wp-libraries/wp-review-notice',
            collapsed: true,
            items: [
              { text: 'Overview', link: '/overview' },
              { text: 'Installation', link: '/installation' },
              { text: 'Usage', link: '/usage' },
              { text: 'Changelog', link: '/changelog' },
            ],
          },
        ],
      },
    ],

    socialLinks,

    editLink: {
      pattern: 'https://github.com/foxelabs/docs/edit/main/software/:path',
      text: 'Edit this page on GitHub',
    },

    search: {
      provider: 'local',
    },

    footer,
  },
})
