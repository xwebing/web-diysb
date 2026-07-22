<template>
  <div class="min-h-screen bg-gradient-to-br from-violet-950 via-fuchsia-900 to-pink-900 overflow-x-hidden">
    <!-- 动态背景装饰 -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-40 -left-40 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div class="absolute -top-40 -right-40 w-80 h-80 bg-fuchsia-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div class="absolute top-40 left-1/2 w-80 h-80 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
    </div>

    <NuxtRouteAnnouncer />
    
    <div class="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <!-- 头部区域 -->
      <header class="text-center mb-16">
        <div class="relative inline-block mb-8">
          <!-- 多层光环效果 -->
          <div class="absolute inset-0 bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-pink-500 rounded-full blur-2xl opacity-60 animate-pulse"></div>
          <div class="absolute inset-2 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-cyan-400 rounded-full blur-xl opacity-40 animate-spin-slow"></div>
          <div class="relative w-40 h-40 mx-auto">
            <img src="/logo.svg" alt="Avatar" class="w-full h-full rounded-full object-cover border-4 border-white/20 shadow-2xl backdrop-blur-sm">
            <!-- 在线状态指示器 -->
            <div class="absolute bottom-2 right-2 w-6 h-6 bg-emerald-400 rounded-full border-4 border-violet-950 shadow-lg animate-pulse"></div>
          </div>
        </div>
        
        <h1 class="text-5xl sm:text-6xl lg:text-7xl font-black mb-4">
          <span class="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent animate-gradient">
            大王
          </span>
        </h1>
        <p class="text-xl sm:text-2xl text-fuchsia-200/80 font-light tracking-wider mb-2">Full Stack Developer</p>
        <p class="text-cyan-300/60 text-sm tracking-[0.3em] uppercase">Code · Create · Inspire</p>
        
        <!-- 社交链接 - 玻璃拟态风格 -->
        <div class="flex justify-center gap-4 mt-8">
          <a href="https://space.bilibili.com/3706953775712967" target="_blank" class="social-link-glass group">
            <svg class="w-6 h-6 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.813 4.653h.854c1.51.054 2.769.578 3.773 1.574 1.004.995 1.524 2.249 1.56 3.76v7.36c-.036 1.51-.556 2.769-1.56 3.773s-2.262 1.524-3.773 1.56H5.333c-1.51-.036-2.769-.556-3.773-1.56S.036 18.858 0 17.347v-7.36c.036-1.511.556-2.765 1.56-3.76 1.004-.996 2.262-1.52 3.773-1.574h.774l-1.174-1.12a1.234 1.234 0 0 1-.373-.906c0-.356.124-.659.373-.907l.027-.027c.267-.249.573-.373.92-.373.347 0 .653.124.92.373L9.653 4.44c.071.071.134.142.187.213h4.267a.836.836 0 0 1 .16-.213l2.853-2.747c.267-.249.573-.373.92-.373.347 0 .662.151.929.4.267.249.391.551.391.907 0 .355-.124.657-.373.906zM5.333 7.24c-.746.018-1.373.276-1.88.773-.506.498-.769 1.13-.786 1.894v7.52c.017.764.28 1.395.786 1.893.507.498 1.134.756 1.88.773h13.334c.746-.017 1.373-.275 1.88-.773.506-.498.769-1.129.786-1.893v-7.52c-.017-.765-.28-1.396-.786-1.894-.507-.497-1.134-.755-1.88-.773zM8 11.107c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c0-.373.129-.689.386-.947.258-.257.574-.386.947-.386zm8 0c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c.017-.391.15-.711.4-.96.249-.249.56-.373.933-.373z"/>
            </svg>
          </a>
          <a href="mailto:in-eoe@outlook.com" class="social-link-glass group">
            <svg class="w-6 h-6 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
          </a>
          <a href="#" class="social-link-glass group">
            <svg class="w-6 h-6 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
        </div>
      </header>

      <!-- 个人简介 - 玻璃拟态卡片 -->
      <section class="glass-card mb-8 transform hover:scale-[1.02] transition-all duration-500">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-12 h-12 bg-gradient-to-r from-cyan-400 to-fuchsia-500 rounded-xl flex items-center justify-center shadow-lg shadow-fuchsia-500/30">
            <User class="w-6 h-6 text-white" />
          </div>
          <h2 class="text-2xl font-bold text-white/90">关于我</h2>
        </div>
        <div class="space-y-4 text-fuchsia-100/80 leading-relaxed text-lg">
          <p>拥有多方向软件开发从业经验，先后深耕 <span class="text-cyan-300 font-semibold">Java 后端</span>、<span class="text-fuchsia-300 font-semibold">Android 移动端</span>、<span class="text-pink-300 font-semibold">Web 前端</span> 开发领域。</p>
          <p>现阶段主攻 <span class="text-emerald-300 font-semibold">Web 全栈</span> 方向开发，参与过餐饮服务、金融理财、区块链、财经数据等多个行业项目落地。</p>
          <p>目前失业中...一个程序员的时代落幕了，但是新的时代正在开始。</p>
        </div>
        <div class="flex flex-wrap gap-3 mt-8">
          <span class="tech-badge badge-vue">Vue</span>
          <span class="tech-badge badge-react">React</span>
          <span class="tech-badge badge-angular">Angularjs</span>
          <span class="tech-badge badge-blockchain">Web3</span>
          <span class="tech-badge badge-fullstack">Full Stack</span>
          <span class="tech-badge badge-java">Java</span>
          <span class="tech-badge badge-android">Android</span>
        </div>
      </section>

      <!-- 联系方式 - 霓虹风格 -->
      <section class="glass-card mb-8">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-12 h-12 bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <Mail class="w-6 h-6 text-white" />
          </div>
          <h2 class="text-2xl font-bold text-white/90">联系我</h2>
        </div>
        <div class="grid gap-4">
          <a href="https://space.bilibili.com/3706953775712967" target="_blank" class="neon-card group">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-pink-500/50 transition-shadow">
                <svg class="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.813 4.653h.854c1.51.054 2.769.578 3.773 1.574 1.004.995 1.524 2.249 1.56 3.76v7.36c-.036 1.51-.556 2.769-1.56 3.773s-2.262 1.524-3.773 1.56H5.333c-1.51-.036-2.769-.556-3.773-1.56S.036 18.858 0 17.347v-7.36c.036-1.511.556-2.765 1.56-3.76 1.004-.996 2.262-1.52 3.773-1.574h.774l-1.174-1.12a1.234 1.234 0 0 1-.373-.906c0-.356.124-.659.373-.907l.027-.027c.267-.249.573-.373.92-.373.347 0 .653.124.92.373L9.653 4.44c.071.071.134.142.187.213h4.267a.836.836 0 0 1 .16-.213l2.853-2.747c.267-.249.573-.373.92-.373.347 0 .662.151.929.4.267.249.391.551.391.907 0 .355-.124.657-.373.906z"/>
                </svg>
              </div>
              <div>
                <p class="font-bold text-white/90 text-lg">Bilibili</p>
                <p class="text-sm text-fuchsia-200/60">space.bilibili.com/3706953775712967</p>
              </div>
              <ArrowRight class="w-6 h-6 text-fuchsia-300/50 ml-auto group-hover:text-fuchsia-300 group-hover:translate-x-1 transition-all" />
            </div>
          </a>
          <a href="mailto:in-eoe@outlook.com" class="neon-card group">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-cyan-500/50 transition-shadow">
                <svg class="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </div>
              <div>
                <p class="font-bold text-white/90 text-lg">Email</p>
                <p class="text-sm text-fuchsia-200/60">in-eoe@outlook.com</p>
              </div>
              <ArrowRight class="w-6 h-6 text-fuchsia-300/50 ml-auto group-hover:text-fuchsia-300 group-hover:translate-x-1 transition-all" />
            </div>
          </a>
        </div>
      </section>

      <!-- 项目展示 - 3D卡片效果 -->
      <section class="glass-card">
        <div class="flex items-center gap-4 mb-8">
          <div class="w-12 h-12 bg-gradient-to-r from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
            <FolderOpen class="w-6 h-6 text-white" />
          </div>
          <h2 class="text-2xl font-bold text-white/90">项目作品</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a href="https://nav.diysb.com/" target="_blank" class="project-3d-card group">
            <div class="aspect-video bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-600 rounded-2xl mb-5 overflow-hidden relative">
              <div class="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
              <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Nav&backgroundColor=b6e3f4" alt="DIY站点导航" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <span class="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs text-white/90 border border-white/10">导航工具</span>
              </div>
            </div>
            <h3 class="font-bold text-xl text-white/90 mb-2 group-hover:text-fuchsia-300 transition-colors">DIY站点导航</h3>
            <p class="text-sm text-fuchsia-200/60 mb-4 line-clamp-2">精心整理的优质站点导航，助您快速找到所需资源</p>
            <div class="flex items-center gap-2 text-sm text-cyan-300 group-hover:text-cyan-200">
              <span>访问网站</span>
              <ExternalLink class="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </a>
          
          <a href="https://tools.diysb.com/" target="_blank" class="project-3d-card group">
            <div class="aspect-video bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 rounded-2xl mb-5 overflow-hidden relative">
              <div class="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
              <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Tools&backgroundColor=c0aede" alt="DIY工具箱" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <span class="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs text-white/90 border border-white/10">实用工具</span>
              </div>
            </div>
            <h3 class="font-bold text-xl text-white/90 mb-2 group-hover:text-emerald-300 transition-colors">DIY工具箱</h3>
            <p class="text-sm text-fuchsia-200/60 mb-4 line-clamp-2">实用工具集合，提升工作效率与生活品质</p>
            <div class="flex items-center gap-2 text-sm text-cyan-300 group-hover:text-cyan-200">
              <span>访问网站</span>
              <ExternalLink class="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </a>
          
          <a href="https://data.diysb.com/" target="_blank" class="project-3d-card group">
            <div class="aspect-video bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 rounded-2xl mb-5 overflow-hidden relative">
              <div class="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
              <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Data&backgroundColor=ffd5dc" alt="DIY中国数据" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <span class="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs text-white/90 border border-white/10">数据可视化</span>
              </div>
            </div>
            <h3 class="font-bold text-xl text-white/90 mb-2 group-hover:text-blue-300 transition-colors">DIY中国数据</h3>
            <p class="text-sm text-fuchsia-200/60 mb-4 line-clamp-2">汇聚中国各类数据，直观展示数据之美</p>
            <div class="flex items-center gap-2 text-sm text-cyan-300 group-hover:text-cyan-200">
              <span>访问网站</span>
              <ExternalLink class="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </a>
          
          <a href="https://game.diysb.com/" target="_blank" class="project-3d-card group">
            <div class="aspect-video bg-gradient-to-br from-rose-500 via-pink-600 to-fuchsia-700 rounded-2xl mb-5 overflow-hidden relative">
              <div class="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
              <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Game&backgroundColor=ffdfbf" alt="王者荣耀世界" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <span class="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs text-white/90 border border-white/10">游戏社区</span>
              </div>
            </div>
            <h3 class="font-bold text-xl text-white/90 mb-2 group-hover:text-rose-300 transition-colors">王者荣耀世界</h3>
            <p class="text-sm text-fuchsia-200/60 mb-4 line-clamp-2">游戏衍生内容平台，为玩家提供丰富资源</p>
            <div class="flex items-center gap-2 text-sm text-cyan-300 group-hover:text-cyan-200">
              <span>访问网站</span>
              <ExternalLink class="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </a>

          <a href="https://media.diysb.com/" target="_blank" class="project-3d-card group">
            <div class="aspect-video bg-gradient-to-br from-emerald-500 via-pink-600 to-fuchsia-700 rounded-2xl mb-5 overflow-hidden relative">
              <div class="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
              <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Text&backgroundColor=ffdfbf" alt="文字转语音、语音转文字工具" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <span class="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs text-white/90 border border-white/10">文字转语音、语音转文字工具</span>
              </div>
            </div>
            <h3 class="font-bold text-xl text-white/90 mb-2 group-hover:text-emerald-300 transition-colors">AI驱动的文本、语音工具</h3>
            <p class="text-sm text-fuchsia-200/60 mb-4 line-clamp-2">AI驱动的文字转语音、语音转文字免费工具，支持50+种语言</p>
            <div class="flex items-center gap-2 text-sm text-cyan-300 group-hover:text-cyan-200">
              <span>访问网站</span>
              <ExternalLink class="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </a>
          
          <a href="https://icon.diysb.com/" target="_blank" class="project-3d-card group">
            <div class="aspect-video bg-gradient-to-br from-violet-500 via-cyan-600 to-blue-700 rounded-2xl mb-5 overflow-hidden relative">
              <div class="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
              <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Icon&backgroundColor=a0e7e5" alt="LOGO、Favicon在线生成" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <span class="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs text-white/90 border border-white/10">图标生成工具</span>
              </div>
            </div>
            <h3 class="font-bold text-xl text-white/90 mb-2 group-hover:text-violet-300 transition-colors">LOGO、Favicon在线生成</h3>
            <p class="text-sm text-fuchsia-200/60 mb-4 line-clamp-2">在线生成专业LOGO和Favicon图标，支持多种格式一键下载</p>
            <div class="flex items-center gap-2 text-sm text-cyan-300 group-hover:text-cyan-200">
              <span>访问网站</span>
              <ExternalLink class="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </a>
          
        </div>
      </section>

      <!-- 页脚 -->
      <footer class="text-center mt-16">
        <div class="w-24 h-px bg-gradient-to-r from-transparent via-fuchsia-400/50 to-transparent mx-auto mb-6"></div>
        <p class="text-fuchsia-200/40 text-sm">
          <span class="text-cyan-400/60">&lt;</span>
          Crafted with passion 
          <span class="text-pink-400/60">/&gt;</span>
        </p>
        <p class="text-fuchsia-200/30 text-xs mt-2">&copy; 2026 diysb.com. All rights reserved.</p>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { User, Mail, FolderOpen, ArrowRight, ExternalLink } from 'lucide-vue-next'

onMounted(() => {
  if (typeof window !== 'undefined' && window.location.hostname === 'diysb.com') {
    var _hmt: any[] | undefined = _hmt || [];
    (function() {
      var hm = document.createElement("script");
      hm.src = "https://hm.baidu.com/hm.js?d7501cac5f6f86a7e95dbedfeb6e4000";
      var s = document.getElementsByTagName("script")[0]; 
      s?.parentNode?.insertBefore(hm, s);
    })();
  }
})
</script>

<style scoped>
/* 动画关键帧 */
@keyframes blob {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(20px, -30px) scale(1.1); }
  50% { transform: translate(-20px, 20px) scale(0.9); }
  75% { transform: translate(30px, 30px) scale(1.05); }
}

@keyframes gradient {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* 动画类 */
.animate-blob {
  animation: blob 10s infinite;
}

.animate-gradient {
  background-size: 200% 200%;
  animation: gradient 5s ease infinite;
}

.animate-spin-slow {
  animation: spin-slow 20s linear infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-4000 {
  animation-delay: 4s;
}

/* 玻璃拟态卡片 */
.glass-card {
  @apply relative p-8 rounded-3xl;
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

/* 社交链接 - 玻璃拟态 */
.social-link-glass {
  @apply w-12 h-12 rounded-2xl flex items-center justify-center text-white/70 transition-all duration-300;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 
    0 4px 16px rgba(0, 0, 0, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.social-link-glass:hover {
  @apply text-white;
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
  box-shadow: 
    0 8px 24px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);
}

/* 霓虹卡片 */
.neon-card {
  @apply p-5 rounded-2xl transition-all duration-300 cursor-pointer;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.neon-card:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(236, 72, 153, 0.3);
  box-shadow: 
    0 0 20px rgba(236, 72, 153, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  transform: translateX(4px);
}

/* 3D项目卡片 */
.project-3d-card {
  @apply p-5 rounded-3xl transition-all duration-500 cursor-pointer;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  transform-style: preserve-3d;
  perspective: 1000px;
}

.project-3d-card:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.1);
  transform: translateY(-8px) rotateX(2deg);
  box-shadow: 
    0 20px 40px rgba(0, 0, 0, 0.4),
    0 0 0 1px rgba(255, 255, 255, 0.05);
}

/* 技术标签 */
.tech-badge {
  @apply px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 cursor-default;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.tech-badge:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
}

.badge-java {
  @apply text-orange-300;
  border-color: rgba(251, 146, 60, 0.3);
}
.badge-java:hover {
  background: rgba(251, 146, 60, 0.15);
  box-shadow: 0 0 20px rgba(251, 146, 60, 0.3);
}

.badge-android {
  @apply text-emerald-300;
  border-color: rgba(52, 211, 153, 0.3);
}
.badge-android:hover {
  background: rgba(52, 211, 153, 0.15);
  box-shadow: 0 0 20px rgba(52, 211, 153, 0.3);
}

.badge-vue {
  @apply text-emerald-400;
  border-color: rgba(52, 211, 153, 0.3);
}
.badge-vue:hover {
  background: rgba(52, 211, 153, 0.15);
  box-shadow: 0 0 20px rgba(52, 211, 153, 0.3);
}

.badge-react {
  @apply text-cyan-300;
  border-color: rgba(103, 232, 249, 0.3);
}
.badge-react:hover {
  background: rgba(103, 232, 249, 0.15);
  box-shadow: 0 0 20px rgba(103, 232, 249, 0.3);
}

.badge-angular {
  @apply text-blue-300;
  border-color: rgba(103, 153, 249, 0.3);
}
.badge-angular:hover {
  background: rgba(103, 153, 249, 0.3);
  box-shadow: 0 0 20px rgba(103, 153, 249, 0.3);
}

.badge-fullstack {
  @apply text-fuchsia-300;
  border-color: rgba(240, 171, 252, 0.3);
}
.badge-fullstack:hover {
  background: rgba(240, 171, 252, 0.15);
  box-shadow: 0 0 20px rgba(240, 171, 252, 0.3);
}

.badge-blockchain {
  @apply text-violet-300;
  border-color: rgba(167, 139, 250, 0.3);
}
.badge-blockchain:hover {
  background: rgba(167, 139, 250, 0.15);
  box-shadow: 0 0 20px rgba(167, 139, 250, 0.3);
}
</style>
