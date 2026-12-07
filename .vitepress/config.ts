import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'DSH 学习笔记',
  description: 'DeepSeek Harness 学习笔记：用 → 拆 → 拼 → 写 → 道',
  // 仓库说明文件保留在公开仓库里，但不作为站点页面渲染
  srcExclude: ['README.md', 'examples/README.md'],
  themeConfig: {
    nav: [
      { text: '导言', link: '/00-导言/' },
      { text: '一 用', link: '/01-用/' },
      { text: '二 拆', link: '/02-拆/' },
      { text: '三 拼', link: '/03-拼/' },
      { text: '四 写', link: '/04-写/' },
      { text: '五 道', link: '/05-道/' },
      { text: '番外', link: '/90-番外/' },
      { text: '附录', link: '/99-附录/' },
    ],
    sidebar: [
      {
        text: '全书',
        items: [
          { text: '首页', link: '/' },
          { text: '结构总览', link: '/结构总览' },
        ],
      },
      { text: '导言', items: [{ text: '导言', link: '/00-导言/' }] },
      { text: '第一篇 用', items: [{ text: '本篇契约', link: '/01-用/' }] },
      { text: '第二篇 拆', items: [{ text: '本篇契约', link: '/02-拆/' }] },
      { text: '第三篇 拼', items: [{ text: '本篇契约', link: '/03-拼/' }] },
      { text: '第四篇 写', items: [{ text: '本篇契约', link: '/04-写/' }] },
      { text: '第五篇 道', items: [{ text: '本篇契约', link: '/05-道/' }] },
      { text: '番外 · 源码专栏', items: [{ text: '本篇契约', link: '/90-番外/' }] },
      { text: '附录', items: [{ text: '本篇契约', link: '/99-附录/' }] },
    ],
    search: { provider: 'local' },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
    footer: {
      message: '正文基于 DeepSeek Harness 0.2.2-rc.5，源码专栏基于 0.2.3-alpha.4',
      copyright: '学习笔记 · 书名待定',
    },
  },
})
