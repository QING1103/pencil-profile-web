import express from 'express'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')

const app = express()
const port = Number(process.env.PORT || 3001)

const profile = {
  hero: {
    name: '赵晓晓',
    title: '产品设计师 / 前端创意开发 / ID: SQ-0427',
    status: '开放合作中',
    description:
      '聚焦产品体验、界面系统与创意开发，擅长把复杂想法整理成可演示、可落地、可持续迭代的数字产品页面。',
    avatar:
      'https://images.unsplash.com/photo-1559602547-c76779dafb5d?auto=format&fit=crop&w=800&q=80',
    tags: ['产品设计', '前端开发', 'AI 原型', '交互体验'],
    meta: ['杭州', '5年体验设计', '支持远程协作'],
    actions: [
      { label: '立即联系', href: 'mailto:qing@example.com', primary: true },
      { label: '查看作品集', href: 'https://www.qingshen.design', primary: false },
    ],
    stats: [
      { value: '18+', label: '完整项目交付' },
      { value: '9', label: '设计系统模块' },
      { value: '24h', label: '需求响应时间' },
    ],
  },
  projects: [
    {
      title: '智能工作台改版',
      description:
        '重新梳理信息层级与操作路径，构建更清晰的任务概览区与快捷操作区，提升复杂业务场景下的浏览效率。',
      image:
        'https://images.unsplash.com/photo-1758411898049-4de9588be514?auto=format&fit=crop&w=1200&q=80',
      accent: 'soft',
    },
    {
      title: '创作者社区官网',
      description:
        '搭建品牌首页与作品展示系统，采用分区叙事和图文组合方式，强化品牌气质与项目表达。',
      image:
        'https://images.unsplash.com/photo-1758598304048-7bc68cf97c55?auto=format&fit=crop&w=1200&q=80',
      accent: 'clean',
    },
    {
      title: 'AI 原型生成工具',
      description:
        '负责从需求描述到交互原型的流程设计，打通提示词、组件推荐和导出预览，缩短原型搭建时间。',
      image:
        'https://images.unsplash.com/photo-1765805911993-3eddf1a34464?auto=format&fit=crop&w=1200&q=80',
      accent: 'lime',
    },
    {
      title: '设计系统搭建',
      description:
        '沉淀颜色、圆角、间距和组件规则，帮助团队在多端项目中保持视觉一致性与实现效率。',
      image:
        'https://images.unsplash.com/photo-1541462608143-67571c6738dd?auto=format&fit=crop&w=1200&q=80',
      accent: 'soft',
    },
  ],
  contacts: {
    title: '联系方式',
    items: [
      '邮箱: qing@example.com',
      '微信: qing-shen',
      '网站: www.qingshen.design',
    ],
  },
}

app.get('/api/profile', (_req, res) => {
  res.json(profile)
})

if (existsSync(distDir)) {
  app.use(express.static(distDir))

  app.get(/^(?!\/api).*/, (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'))
  })
} else {
  app.get(/^(?!\/api).*/, (_req, res) => {
    res
      .status(503)
      .send('Frontend build not found. Run "npm run build" before "npm start".')
  })
}

app.listen(port, () => {
  console.log(`Profile app listening on http://localhost:${port}`)
})
