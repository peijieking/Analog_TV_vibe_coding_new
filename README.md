实现复古电视机SVG功能。
## 基本需求
### 基础视觉与交互
- 采用纯SVG技术绘制含外壳、旋钮等标志性元素的复古外观，利用SVG的矢量特性保持清晰可缩放。通过JavaScript操作SVG的DOM元素，实现电源开关控制及旋钮交互，并设置对应的视觉反馈效果。
### 屏幕核心功能
- 对于预设动态效果和自定义动态内容加载，运用SMIL（Synchronized Multimedia Integration Language）动画或JavaScript结合CSS动画来实现。通过JavaScript管理内置视频列表，使用HTML5的 `<video>` 标签结合SVG实现视频播放控制，并借助CSS滤镜叠加复古质感。
### 辅助增强功能
- 通过JavaScript获取和修改SVG图形的属性来实现亮度等画面基础调节。若支持音频，利用HTML5的 `<audio>` 标签添加相关音效功能。依靠CSS的 `object-fit` 属性及JavaScript的事件监听实现屏幕尺寸自适应SVG容器，确保内容与播放同步适配。
## 优化需求
- 利用GSAP（GreenSock Animation Platform）等动画库提升各功能交互流畅度，借助专业的图像编辑工具和CSS技巧优化视觉效果，增强复古沉浸感。 
