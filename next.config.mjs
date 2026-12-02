import createMDX from '@next/mdx'
import codeThemes from './src/lib/code-themes.json' with { type: 'json' }

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configure `pageExtensions` to include markdown and MDX files
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
        ],
      },
    ]
  },
}

const withMDX = createMDX({
  // Turbopack needs plugins named as strings
  options: {
    rehypePlugins: [
      ['@shikijs/rehype', { themes: codeThemes, defaultColor: false, defaultLanguage: 'text' }],
    ],
  },
})

// Merge MDX config with Next.js config
export default withMDX(nextConfig)
