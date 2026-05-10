import { Feed } from 'feed'
import { writeFileSync, existsSync, mkdirSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

const feed = new Feed({
  title: '我的博客',
  description: '一个简单的个人博客',
  id: 'https://example.com/',
  link: 'https://example.com/',
  language: 'zh-CN',
  favicon: 'https://example.com/favicon.ico',
  copyright: `All rights reserved ${new Date().getFullYear()}`,
  author: {
    name: '作者',
    email: 'hello@example.com',
    link: 'https://example.com/about',
  },
})

// RSS will be populated at build time via the posts glob
// For now, generate a minimal feed
feed.addItem({
  title: 'Hello World',
  id: '/post/hello-world',
  link: 'https://example.com/post/hello-world',
  description: '我的第一篇博客文章',
  date: new Date('2026-05-10'),
})

const outputDir = resolve(__dirname, '../public')
if (!existsSync(outputDir)) mkdirSync(outputDir, { recursive: true })
const outputPath = resolve(outputDir, 'rss.xml')
writeFileSync(outputPath, feed.rss2())
console.log('RSS feed generated at', outputPath)
