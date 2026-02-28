// 博客数据
const blogPosts = [
    {
        id: 1,
        title: "🚀 2026年AI发展趋势展望",
        excerpt: "探索人工智能的下一个里程碑：从Agent AI到物理AI的演进，以及多模态大模型的未来...",
        category: "AI前沿",
        date: "2026-02-28",
        readTime: "8分钟",
        emoji: "🤖",
        content: `
            <p>2026年，人工智能技术正在经历前所未有的变革。从生成式AI到Agent AI，再到物理AI，每一个阶段都代表着技术的重大飞跃。</p>
            
            <h2>1. Agent AI的崛起</h2>
            <p>2026年被业界称为"Agent元年"。与传统的聊天机器人不同，AI Agent能够自主规划、执行复杂的任务链。从Cloudflare的"Markdown for Agents"到MiniMax M2.5的普惠智能，Agent技术正在快速成熟。</p>
            
            <h2>2. 物理AI的突破</h2>
            <p>物理AI被认为是继生成式AI之后的下一个重要发展方向。它能够理解和操作物理世界，从机器人控制到自动驾驶，应用场景极其广泛。</p>
            
            <h2>3. 多模态大模型</h2>
            <p>GPT-4V、Gemini等模型已经展示了强大的多模态理解能力。未来，我们将看到更多能够无缝处理文本、图像、音频和视频的AI系统。</p>
            
            <h2>结语</h2>
            <p>AI的未来充满无限可能，让我们拭目以待！</p>
        `
    },
    {
        id: 2,
        title: "💻 前端开发最佳实践指南",
        excerpt: "总结2026年前端开发的最新趋势：从CSS容器查询到Web Components的复兴...",
        category: "技术分享",
        date: "2026-02-25",
        readTime: "12分钟",
        emoji: "💻",
        content: `
            <p>前端开发领域日新月异，本文将分享2026年最值得关注的开发实践。</p>
            
            <h2>CSS容器查询</h2>
            <p>容器查询(Container Queries)已经成为现代响应式设计的标配。与传统的媒体查询不同，容器查询基于组件容器的大小进行样式调整，更加灵活。</p>
            
            <h2>Web Components复兴</h2>
            <p>随着浏览器支持的完善，Web Components正在迎来复兴。框架无关的组件开发模式，让代码复用变得更加简单。</p>
            
            <h2>性能优化新思路</h2>
            <ul>
                <li>使用View Transitions API实现流畅的页面过渡</li>
                <li>利用Speculation Rules API预加载关键资源</li>
                <li>采用CSS @layer管理样式优先级</li>
            </ul>
        `
    },
    {
        id: 3,
        title: "🌱 程序员的健康生活指南",
        excerpt: "长期面对电脑工作，如何保持身心健康？分享我的日常保健心得...",
        category: "生活感悟",
        date: "2026-02-20",
        readTime: "6分钟",
        emoji: "🌿",
        content: `
            <p>程序员的工作性质决定了我们需要长时间面对电脑，这对身心健康都是一种挑战。以下是我在日常生活中总结的一些保健心得。</p>
            
            <h2>眼睛保护</h2>
            <p>遵循20-20-20法则：每20分钟，看20英尺(约6米)外的物体，持续20秒。同时，调整屏幕亮度和色温，使用护眼模式。</p>
            
            <h2>颈椎和腰椎</h2>
            <p>保持正确的坐姿，显示器顶部与眼睛平齐。每小时起身活动5-10分钟，做一些简单的拉伸运动。</p>
            
            <h2>心理健康</h2>
            <p>编程是一项高强度的脑力劳动，适当的休息和放松非常重要。培养工作之外的兴趣爱好，保持社交活动。</p>
        `
    },
    {
        id: 4,
        title: "📚 我的2026年阅读清单",
        excerpt: "精选10本值得阅读的技术和通识类书籍，涵盖AI、软件开发和个人成长...",
        category: "读书笔记",
        date: "2026-02-15",
        readTime: "10分钟",
        emoji: "📖",
        content: `
            <p>阅读是程序员成长的重要途径。以下是我2026年的阅读清单，涵盖技术深度和广度。</p>
            
            <h2>技术类书籍</h2>
            <ol>
                <li>《Designing Data-Intensive Applications》</li>
                <li>《Clean Architecture》</li>
                <li>《The Staff Engineer's Path》</li>
                <li>《Building Microservices》</li>
            </ol>
            
            <h2>AI相关</h2>
            <ol>
                <li>《Hands-On Machine Learning》</li>
                <li>《The Hundred-Page Machine Learning Book》</li>
                <li>《Human Compatible》</li>
            </ol>
            
            <h2>个人成长</h2>
            <ol>
                <li>《Atomic Habits》</li>
                <li>《Deep Work》</li>
                <li>《The Psychology of Money》</li>
            </ol>
        `
    },
    {
        id: 5,
        title: "☕ 远程工作的效率秘籍",
        excerpt: "作为数字游民，如何在家保持高效工作？分享我的远程办公 setup 和心得...",
        category: "效率工具",
        date: "2026-02-10",
        readTime: "7分钟",
        emoji: "🏠",
        content: `
            <p>远程工作已成为新常态，但在家保持高效并非易事。以下是我的远程办公经验分享。</p>
            
            <h2>打造专属工作空间</h2>
            <p>即使是小小的角落，也要营造出"工作模式"的氛围。良好的照明、舒适的椅子和足够的桌面空间是必需的。</p>
            
            <h2>时间管理技巧</h2>
            <ul>
                <li>使用番茄工作法保持专注</li>
                <li>设定明确的工作边界和休息时间</li>
                <li>利用日历工具规划任务</li>
            </ul>
            
            <h2>工具推荐</h2>
            <p>Notion用于知识管理，Linear用于项目管理，Raycast提升Mac工作效率。</p>
        `
    },
    {
        id: 6,
        title: "🎯 从零搭建个人博客的经验",
        excerpt: "不使用复杂框架，用原生HTML/CSS/JS搭建博客的完整过程...",
        category: "技术分享",
        date: "2026-02-05",
        readTime: "15分钟",
        emoji: "📝",
        content: `
            <p>搭建个人博客是每个程序员都应该尝试的项目。本文分享我如何使用最基础的技术栈构建这个博客。</p>
            
            <h2>技术选型</h2>
            <p>选择原生HTML/CSS/JS而不是React/Vue等框架，是为了：</p>
            <ul>
                <li>更快的首屏加载速度</li>
                <li>更简单的部署流程</li>
                <li>更好的SEO表现</li>
                <li>完全的控制权</li>
            </ul>
            
            <h2>核心功能实现</h2>
            <p>使用JavaScript动态渲染文章列表，通过URL参数传递文章ID，实现单页面应用般的体验。</p>
            
            <h2>部署方案</h2>
            <p>可以使用GitHub Pages、Vercel或Netlify进行免费部署。</p>
        `
    }
];

// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 加载最新文章到首页
    loadLatestPosts();
    
    // 加载博客列表页
    loadBlogPosts();
    
    // 初始化移动端菜单
    initMobileMenu();
    
    // 初始化文章详情页
    loadPostDetail();
});

// 加载最新文章（首页）
function loadLatestPosts() {
    const container = document.getElementById('latestPosts');
    if (!container) return;
    
    const latestPosts = blogPosts.slice(0, 3);
    
    container.innerHTML = latestPosts.map(post => `
        <article class="post-card" onclick="location.href='post.html?id=${post.id}'">
            <div class="post-image">${post.emoji}</div>
            <div class="post-content">
                <span class="post-category">${post.category}</span>
                <h3 class="post-title">${post.title}</h3>
                <p class="post-excerpt">${post.excerpt}</p>
                <div class="post-meta">
                    <span>📅 ${post.date}</span>
                    <span>⏱️ ${post.readTime}</span>
                </div>
            </div>
        </article>
    `).join('');
}

// 加载所有博客文章
function loadBlogPosts(category = 'all') {
    const container = document.getElementById('blogPosts');
    if (!container) return;
    
    let filteredPosts = category === 'all' 
        ? blogPosts 
        : blogPosts.filter(post => post.category === category);
    
    container.innerHTML = filteredPosts.map(post => `
        <article class="post-card" onclick="location.href='post.html?id=${post.id}'">
            <div class="post-image">${post.emoji}</div>
            <div class="post-content">
                <span class="post-category">${post.category}</span>
                <h3 class="post-title">${post.title}</h3>
                <p class="post-excerpt">${post.excerpt}</p>
                <div class="post-meta">
                    <span>📅 ${post.date}</span>
                    <span>⏱️ ${post.readTime}</span>
                </div>
            </div>
        </article>
    `).join('');
}

// 加载文章详情
function loadPostDetail() {
    const container = document.getElementById('postDetail');
    if (!container) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const postId = parseInt(urlParams.get('id'));
    
    const post = blogPosts.find(p => p.id === postId);
    
    if (!post) {
        container.innerHTML = `
            <div style="text-align: center; padding: 4rem 0;">
                <h1>文章未找到</h1>
                <p>抱歉，您访问的文章不存在。</p>
                <a href="blog.html" class="btn-primary" style="margin-top: 2rem;">返回文章列表</a>
            </div>
        `;
        return;
    }
    
    container.innerHTML = `
        <article class="post-detail">
            <span class="post-category">${post.category}</span>
            <h1>${post.title}</h1>
            <div class="post-meta">
                <span>📅 ${post.date}</span>
                <span>⏱️ ${post.readTime}</span>
                <span>👤 牛爷爷</span>
            </div>
            <div class="post-body">
                ${post.content}
            </div>
            <div style="margin-top: 3rem; padding-top: 2rem; border-top: 1px solid var(--border-color);">
                <a href="blog.html" class="btn-secondary">← 返回文章列表</a>
            </div>
        </article>
    `;
}

// 初始化移动端菜单
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // 点击导航链接后关闭菜单
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// 博客页面筛选功能
function filterPosts(category) {
    // 更新按钮状态
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === category) {
            btn.classList.add('active');
        }
    });
    
    // 重新加载文章
    loadBlogPosts(category);
}

// 联系表单提交
function submitContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // 模拟提交
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = '发送中...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        alert('感谢您的留言！牛爷爷会尽快回复您。🐮');
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 滚动动画
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// 观察需要动画的元素
document.querySelectorAll('.post-card, .skill-tag, .contact-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// 添加fade-in类时的样式
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);