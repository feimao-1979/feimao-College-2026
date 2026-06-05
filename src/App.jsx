import { useState } from 'react'

const courses = [
  {
    id: 1,
    title: 'AI 基础入门',
    description: '从零开始，掌握 AI 基本概念和应用场景',
    duration: '2 小时',
    lessons: 5,
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400',
  },
  {
    id: 2,
    title: 'AI 绘画实战',
    description: '使用 Midjourney 和 Stable Diffusion 创作艺术作品',
    duration: '3 小时',
    lessons: 8,
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400',
  },
  {
    id: 3,
    title: 'AI 文案生成',
    description: '快速创作高质量营销文案和创意内容',
    duration: '2 小时',
    lessons: 6,
    thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400',
  },
]

const features = [
  {
    icon: '🎬',
    title: '视频教学',
    description: '高清录播视频，随时随地学习，支持倍速播放',
  },
  {
    icon: '📚',
    title: 'AI 资料库',
    description: '海量电子资料免费获取，边学边下',
  },
  {
    icon: '💬',
    title: '社群答疑',
    description: '专业助教全程陪伴，随时解答问题',
  },
  {
    icon: '🎓',
    title: '证书认证',
    description: '完成课程可获得官方结业证书',
  },
]

const testimonials = [
  {
    name: '小李',
    role: '设计师',
    content: '肥猫训练营的 AI 绘画课程真的帮大忙了，现在工作效率提升了好几倍！',
  },
  {
    name: '张经理',
    role: '市场运营',
    content: '文案生成课程让我从繁琐的工作中解脱出来，非常值得推荐！',
  },
  {
    name: '王同学',
    role: '大学生',
    content: '零基础也能听懂，讲解特别清晰，强烈建议入坑！',
  },
]

export default function App() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)
    // Simulate form submission
    setTimeout(() => {
      alert('报名成功！我们会尽快与您联系。')
      setSubmitting(false)
      setEmail('')
      setName('')
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <span className="text-3xl">🐱</span>
              <span className="text-xl font-bold gradient-text">肥猫 AI 训练营</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-600 hover:text-blue-600 transition-colors">首页</a>
              <a href="#courses" className="text-gray-600 hover:text-blue-600 transition-colors">课程</a>
              <a href="#materials" className="text-gray-600 hover:text-blue-600 transition-colors">资料</a>
              <a href="#testimonials" className="text-gray-600 hover:text-blue-600 transition-colors">学员评价</a>
            </div>
            <a
              href="#register"
              className="btn-primary text-sm py-2 px-4"
            >
              立即报名
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-gradient py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              掌握 AI 技能，开启<span className="gradient-text">智能未来</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              肥猫 AI 训练营 —— 零基础也能轻松入门人工智能，视频教学 +AI 资料库，让学习更高效！
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="#courses" className="btn-primary text-lg px-8 py-4">
                开始学习
              </a>
              <a
                href="#materials"
                className="btn-secondary text-lg px-8 py-4"
              >
                获取资料
              </a>
            </div>
            <p className="mt-6 text-sm text-gray-500">
              🔥 已有 10,000+ 学员加入 | 📚 100+ 小时课程 | ⭐ 4.9 高分好评
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 gradient-text">
            为什么选择肥猫 AI 训练营？
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Courses Section */}
      <section id="courses" className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 gradient-text">
            AI 教学视频课程
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16">
            高清录播，随时随地学习，支持倍速播放和离线观看
          </p>

          {/* Video Player Placeholder */}
          <div className="card bg-gradient-to-br from-blue-600 to-purple-700 text-white">
            <div className="aspect-video bg-black rounded-lg flex items-center justify-center relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800"
                alt="AI 课程封面"
                className="absolute inset-0 w-full h-full object-cover opacity-50"
              />
              <button className="relative z-10 bg-white rounded-full p-4 text-blue-600 hover:scale-110 transition-transform">
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>
            <h3 className="text-2xl font-bold mt-6 mb-2">肥猫 AI 训练营 - 入门课程</h3>
            <p className="text-blue-100 mb-4">第 1 集：AI 是什么？为什么现在学习不晚</p>
            <div className="flex items-center justify-between text-sm text-blue-100">
              <span>🕐 {courses[0].duration}</span>
              <span>📖 {courses[0].lessons} 节课</span>
            </div>
          </div>

          {/* Course List */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {courses.map((course) => (
              <div key={course.id} className="card overflow-hidden">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                <p className="text-gray-600 mb-4">{course.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>🕐 {course.duration}</span>
                  <span>📖 {course.lessons} 节课</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section id="materials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 gradient-text">
            AI 资料查询中心
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16">
            海量电子资料免费获取，边学边下
          </p>

          {/* Search */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <input
                type="text"
                placeholder="搜索学习资料..."
                className="w-full px-6 py-4 pl-12 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none text-lg"
              />
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Materials List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'AI 入门白皮书.pdf', size: '2.3 MB', type: 'PDF', downloads: '1,234' },
              { title: 'Midjourney 提示词大全.docx', size: '1.5 MB', type: 'DOCX', downloads: '892' },
              { title: 'Stable Diffusion 实战指南.pdf', size: '5.6 MB', type: 'PDF', downloads: '2,103' },
              { title: 'AI 营销文案模板.xlsx', size: '890 KB', type: 'XLSX', downloads: '567' },
              { title: '肥猫训练营学员手册.pdf', size: '3.2 MB', type: 'PDF', downloads: '3,456' },
              { title: 'AI 工具清单合集.docx', size: '230 KB', type: 'DOCX', downloads: '1,789' },
            ].map((material, index) => (
              <div key={index} className="card flex items-center p-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                  {material.type === 'PDF' && (
                    <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 7V3.5L18.5 9H13z"/>
                    </svg>
                  )}
                  {material.type === 'DOCX' && (
                    <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm1 16H6v-2h8v2zm0-4H6v-2h8v2zm0-4H6V8h8v2z"/>
                    </svg>
                  )}
                  {material.type === 'XLSX' && (
                    <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm3 18H6c-.55 0-1-.45-1-1V6c0-.55.45-1 1-1h11v4h-2V7H7v2H5v2h2v2h2v2H5v2h2v2h8v-2h-2v-2h2v-2h-2V9h3c.55 0 1 .45 1 1v8c0 .55-.45 1-1 1z"/>
                    </svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{material.title}</p>
                  <p className="text-sm text-gray-500">{material.size} · {material.downloads} 次下载</p>
                </div>
                <button className="ml-4 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  下载
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 gradient-text">
            学员真实评价
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card bg-white">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {testimonial.name[0]}
                  </div>
                  <div className="ml-3">
                    <p className="font-medium">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Section */}
      <section id="register" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card bg-gradient-to-br from-blue-600 to-purple-700 text-white">
            <h2 className="text-3xl font-bold text-center mb-4">立即加入肥猫 AI 训练营</h2>
            <p className="text-center text-blue-100 mb-8">填写下表即可报名，我们马上安排课程！</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">姓名 *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="请输入您的姓名"
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border-2 border-white/30 focus:border-white focus:outline-none text-white placeholder-blue-200"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">手机号 *</label>
                  <input
                    type="tel"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="请输入您的手机号"
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border-2 border-white/30 focus:border-white focus:outline-none text-white placeholder-blue-200"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">期望课程方向</label>
                <select
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border-2 border-white/30 focus:border-white focus:outline-none text-white"
                >
                  <option value="">请选择课程方向</option>
                  <option value="ai-basic">AI 基础入门</option>
                  <option value="ai-art">AI 绘画实战</option>
                  <option value="ai-copywriting">AI 文案生成</option>
                  <option value="all">全栈 AI 学习</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full btn-primary text-xl py-4 bg-white text-blue-600 hover:bg-gray-100 border-none"
              >
                {submitting ? '提交中...' : '立即报名'}
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-white/20 text-center">
              <p className="text-blue-100">💰 早鸟价限时优惠：仅需¥99（原价¥599）</p>
              <p className="text-sm text-blue-300 mt-2">优惠截止日期：2026 年 6 月 30 日</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-3xl">🐱</span>
                <span className="text-xl font-bold">肥猫 AI 训练营</span>
              </div>
              <p className="text-gray-400 text-sm">
                让你轻松掌握 AI 技能，拥抱智能未来
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">课程</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#courses" className="hover:text-white transition-colors">AI 基础入门</a></li>
                <li><a href="#courses" className="hover:text-white transition-colors">AI 绘画实战</a></li>
                <li><a href="#courses" className="hover:text-white transition-colors">AI 文案生成</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">资源</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#materials" className="hover:text-white transition-colors">电子资料</a></li>
                <li><a href="#materials" className="hover:text-white transition-colors">工具推荐</a></li>
                <li><a href="#materials" className="hover:text-white transition-colors">学习指南</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">联系我们</h3>
              <p className="text-gray-400 text-sm mb-2">📧 contact@feimao.ai</p>
              <p className="text-gray-400 text-sm mb-2">📱 400-123-4567</p>
              <div className="flex space-x-4 mt-4">
                {['微信', '微博', 'B 站'].map((platform) => (
                  <a key={platform} href="#" className="text-gray-400 hover:text-white transition-colors">
                    {platform}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
            <p>© 2024 肥猫 AI 训练营。All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
