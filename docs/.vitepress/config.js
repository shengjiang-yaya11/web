import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Andrew Ya',
  description: 'Digital Transformation Partner & IT Project Consultant - Turn Your IT Vision Into Reality',
  lang: 'en-US',
  
  ignoreDeadLinks: true,
  
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Andrew Ya',
    
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Services', link: '/services/' },
      { text: 'About', link: '/about/' },
      { text: 'Portfolio', link: '/portfolio/' },
      { text: 'Contact', link: '/contact' }
    ],
    
    sidebar: {
      '/services/': [
        {
          text: 'Services',
          items: [
            { text: 'IT项目评估与咨询', link: '/services/consulting' },
            { text: '项目管理与质量把控', link: '/services/project-management' },
            { text: '小程序/H5开发', link: '/services/mini-program' },
            { text: '企业官网', link: '/services/website' },
            { text: '内部管理系统', link: '/services/erp' }
          ]
        }
      ],
      '/portfolio/': [
        {
          text: 'Case Studies',
          items: [
            { text: '农产品供应链数字化', link: '/portfolio/supply-chain' },
            { text: '电商平台从0到1', link: '/portfolio/ecommerce' },
            { text: '机器人项目交付', link: '/portfolio/robotics' }
          ]
        }
      ]
    },
    
    socialLinks: [
      { icon: 'github', link: 'https://github.com/andrewya' },
      { icon: 'linkedin', link: 'https://linkedin.com/in/andrewya' },
      { icon: 'email', link: 'mailto:andrew@andrewya.com' }
    ],
    
    footer: {
      message: '© 2024 Andrew Ya. All rights reserved.',
      copyright: 'Digital Transformation Partner & IT Project Consultant'
    }
  },
  
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'theme-color', content: '#1e3a5f' }],
    ['meta', { name: 'description', content: 'Enterprise Digital Transformation Partner - Turn Your IT Vision Into Reality' }]
  ]
})
