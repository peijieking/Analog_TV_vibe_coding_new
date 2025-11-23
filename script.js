// 复古电视机功能实现
class RetroTV {
    constructor() {
        this.isPowerOn = false;
        this.currentChannel = 1;
        this.volume = 50;
        this.brightness = 50;
        this.currentVideo = null;
        this.isPlaying = false;
        
        this.initElements();
        this.initEventListeners();
        this.initGSAPAnimations();
    }
    
    initElements() {
        // SVG元素
        this.powerBtn = document.getElementById('power-btn');
        this.powerIndicator = document.getElementById('power-indicator');
        this.channelKnob = document.getElementById('channel-knob');
        this.channelIndicator = document.getElementById('channel-indicator');
        this.volumeKnob = document.getElementById('volume-knob');
        this.volumeIndicator = document.getElementById('volume-indicator');
        this.brightnessKnob = document.getElementById('brightness-knob');
        this.brightnessIndicator = document.getElementById('brightness-indicator');
        this.screenContainer = document.getElementById('screen-container');
        this.screenContent = document.getElementById('screen-content');
        
        // 视频和内容元素
        this.videoElement = document.getElementById('tv-video');
        this.snowElement = document.getElementById('snow');
        this.customContent = document.getElementById('custom-content');
        
        // 控制面板元素
        this.playBtn = document.getElementById('play-btn');
        this.pauseBtn = document.getElementById('pause-btn');
        this.stopBtn = document.getElementById('stop-btn');
        this.volumeSlider = document.getElementById('volume-slider');
        this.videoList = document.getElementById('video-list');
    }
    
    initEventListeners() {
        // 电源按钮
        this.powerBtn.addEventListener('click', () => this.togglePower());
        
        // 频道旋钮
        this.channelKnob.addEventListener('click', () => this.changeChannel());
        this.channelKnob.addEventListener('mousedown', (e) => {
            e.preventDefault();
            this.startKnobRotation(e, 'channel');
        });
        
        // 音量旋钮
        this.volumeKnob.addEventListener('click', () => this.changeVolume(10));
        this.volumeKnob.addEventListener('mousedown', (e) => {
            e.preventDefault();
            this.startKnobRotation(e, 'volume');
        });
        this.volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value));
        
        // 亮度旋钮
        this.brightnessKnob.addEventListener('click', () => this.changeBrightness(10));
        this.brightnessKnob.addEventListener('mousedown', (e) => {
            e.preventDefault();
            this.startKnobRotation(e, 'brightness');
        });
        
        // 视频控制按钮
        this.playBtn.addEventListener('click', () => this.playVideo());
        this.pauseBtn.addEventListener('click', () => this.pauseVideo());
        this.stopBtn.addEventListener('click', () => this.stopVideo());
        
        // 视频列表
        this.videoList.addEventListener('click', (e) => {
            if (e.target.tagName === 'LI') {
                const videoUrl = e.target.dataset.video;
                this.loadVideo(videoUrl);
            }
        });
        
        // 视频事件监听
        this.videoElement.addEventListener('ended', () => this.onVideoEnded());
        this.videoElement.addEventListener('play', () => this.isPlaying = true);
        this.videoElement.addEventListener('pause', () => this.isPlaying = false);
    }
    
    initGSAPAnimations() {
        // 初始化GSAP动画
        gsap.set(this.powerIndicator, { opacity: 0.3 });
        gsap.set([this.channelIndicator, this.volumeIndicator, this.brightnessIndicator], { transformOrigin: 'center center' });
    }
    
    togglePower() {
        this.isPowerOn = !this.isPowerOn;
        
        if (this.isPowerOn) {
            // 开机动画
            gsap.to(this.powerIndicator, { 
                fill: '#4CAF50', 
                opacity: 1, 
                duration: 0.3,
                ease: 'power2.out'
            });
            
            gsap.to(this.screenContent, { 
                opacity: 1, 
                duration: 0.5,
                ease: 'power2.out'
            });
            
            // 添加扫描线效果
            if (!this.scanLines) {
                this.scanLines = document.createElement('div');
                this.scanLines.className = 'scan-lines';
                this.screenContent.appendChild(this.scanLines);
            }
            
            // 模拟开机信号干扰
            this.screenContent.classList.add('signal-interference');
            setTimeout(() => {
                this.screenContent.classList.remove('signal-interference');
            }, 1000);
            
            console.log('电视机已开机');
        } else {
            // 关机动画
            gsap.to(this.powerIndicator, { 
                fill: '#ff4444', 
                opacity: 0.3, 
                duration: 0.3,
                ease: 'power2.out'
            });
            
            gsap.to(this.screenContent, { 
                opacity: 0, 
                duration: 0.5,
                ease: 'power2.out'
            });
            
            // 移除扫描线效果
            if (this.scanLines) {
                this.scanLines.remove();
                this.scanLines = null;
            }
            
            // 停止视频播放
            this.stopVideo();
            
            console.log('电视机已关机');
        }
    }
    
    changeChannel() {
        if (!this.isPowerOn) return;
        
        this.currentChannel = (this.currentChannel % 5) + 1;
        
        // 旋转频道指示器
        const rotation = (this.currentChannel - 1) * 72;
        gsap.to(this.channelIndicator, { 
            rotation: rotation, 
            duration: 0.3,
            ease: 'power2.out'
        });
        
        // 切换频道时的信号干扰
        this.screenContent.classList.add('signal-interference');
        setTimeout(() => {
            this.screenContent.classList.remove('signal-interference');
        }, 500);
        
        // 根据频道显示不同内容
        this.displayChannelContent();
        
        console.log(`切换到频道 ${this.currentChannel}`);
    }
    
    displayChannelContent() {
        // 隐藏所有内容
        this.snowElement.style.display = 'none';
        this.videoElement.style.display = 'none';
        this.customContent.style.display = 'none';
        
        switch (this.currentChannel) {
            case 1:
                // 雪花屏
                this.snowElement.style.display = 'block';
                break;
            case 2:
                // 显示视频
                if (this.currentVideo) {
                    this.videoElement.style.display = 'block';
                } else {
                    this.snowElement.style.display = 'block';
                }
                break;
            case 3:
                // 显示自定义内容
                this.customContent.style.display = 'block';
                this.customContent.innerHTML = '<h2>频道 3</h2><p>这是一个自定义内容频道</p>';
                break;
            case 4:
                // 显示复古测试图案
                this.customContent.style.display = 'block';
                this.customContent.innerHTML = '<div style="width:100%;height:100%;background:radial-gradient(circle, #ff0000 0%, #ff0000 10%, #00ff00 10%, #00ff00 20%, #0000ff 20%, #0000ff 30%, #ffff00 30%, #ffff00 40%, #ff00ff 40%, #ff00ff 50%, #00ffff 50%, #00ffff 60%, #ff8800 60%, #ff8800 70%, #8800ff 70%, #8800ff 80%, #888888 80%, #888888 90%, #ffffff 90%);"></div>';
                break;
            case 5:
                // 显示文字信息
                this.customContent.style.display = 'block';
                this.customContent.innerHTML = '<h2>欢迎观看复古电视</h2><p>使用旋钮和按钮控制电视功能</p><p>享受怀旧时光！</p>';
                break;
        }
    }
    
    changeVolume(delta) {
        if (!this.isPowerOn) return;
        
        this.volume = Math.max(0, Math.min(100, this.volume + delta));
        this.setVolume(this.volume);
    }
    
    setVolume(value) {
        this.volume = parseInt(value);
        this.videoElement.volume = this.volume / 100;
        this.volumeSlider.value = this.volume;
        
        // 旋转音量指示器
        const rotation = (this.volume / 100) * 180 - 90;
        gsap.to(this.volumeIndicator, { 
            rotation: rotation, 
            duration: 0.3,
            ease: 'power2.out'
        });
        
        console.log(`音量设置为 ${this.volume}%`);
    }
    
    changeBrightness(delta) {
        if (!this.isPowerOn) return;
        
        this.brightness = Math.max(0, Math.min(100, this.brightness + delta));
        
        // 旋转亮度指示器
        const rotation = (this.brightness / 100) * 180 - 90;
        gsap.to(this.brightnessIndicator, { 
            rotation: rotation, 
            duration: 0.3,
            ease: 'power2.out'
        });
        
        // 调整屏幕亮度
        const brightnessValue = this.brightness / 50;
        this.screenContent.style.filter = `brightness(${brightnessValue})`;
        
        console.log(`亮度设置为 ${this.brightness}%`);
    }
    
    loadVideo(videoUrl) {
        if (!this.isPowerOn) return;
        
        this.currentVideo = videoUrl;
        this.videoElement.src = videoUrl;
        this.currentChannel = 2;
        
        // 旋转频道指示器
        const rotation = (this.currentChannel - 1) * 72;
        gsap.to(this.channelIndicator, { 
            rotation: rotation, 
            duration: 0.3,
            ease: 'power2.out'
        });
        
        // 显示视频
        this.displayChannelContent();
        
        console.log(`已加载视频: ${videoUrl}`);
    }
    
    playVideo() {
        if (!this.isPowerOn || !this.currentVideo) return;
        
        this.videoElement.play();
        console.log('视频播放中');
    }
    
    pauseVideo() {
        if (!this.isPowerOn) return;
        
        this.videoElement.pause();
        console.log('视频已暂停');
    }
    
    stopVideo() {
        this.videoElement.pause();
        this.videoElement.currentTime = 0;
        console.log('视频已停止');
    }
    
    onVideoEnded() {
        console.log('视频播放结束');
        // 切换回雪花屏
        this.currentChannel = 1;
        this.displayChannelContent();
    }
    
    startKnobRotation(e, type) {
        if (!this.isPowerOn) return;
        
        const knob = e.currentTarget;
        const startAngle = this.getAngle(e, knob);
        let startValue = this[type === 'channel' ? 'currentChannel' : type === 'volume' ? 'volume' : 'brightness'];
        
        // 确保事件监听器只添加一次
        const handleMouseMove = (moveEvent) => {
            moveEvent.preventDefault();
            const currentAngle = this.getAngle(moveEvent, knob);
            let deltaAngle = currentAngle - startAngle;
            
            // 处理角度 wrap-around
            if (deltaAngle > 180) deltaAngle -= 360;
            if (deltaAngle < -180) deltaAngle += 360;
            
            if (type === 'channel') {
                const deltaChannels = Math.round(deltaAngle / 72);
                this.currentChannel = Math.max(1, Math.min(5, startValue + deltaChannels));
                const rotation = (this.currentChannel - 1) * 72;
                gsap.set(this.channelIndicator, { rotation: rotation });
                this.displayChannelContent();
            } else if (type === 'volume') {
                const deltaVolume = Math.round(deltaAngle * 0.555);
                const newValue = Math.max(0, Math.min(100, startValue + deltaVolume));
                if (newValue !== this.volume) {
                    this.setVolume(newValue);
                }
            } else if (type === 'brightness') {
                const deltaBrightness = Math.round(deltaAngle * 0.555);
                const newValue = Math.max(0, Math.min(100, startValue + deltaBrightness));
                if (newValue !== this.brightness) {
                    this.brightness = newValue;
                    const rotation = (this.brightness / 100) * 180 - 90;
                    gsap.set(this.brightnessIndicator, { rotation: rotation });
                    const brightnessValue = this.brightness / 50;
                    this.screenContent.style.filter = `brightness(${brightnessValue})`;
                    console.log(`亮度设置为 ${this.brightness}%`);
                }
            }
        };
        
        const handleMouseUp = () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
            // 更新起始值，以便下次拖拽
            startValue = this[type === 'channel' ? 'currentChannel' : type === 'volume' ? 'volume' : 'brightness'];
        };
        
        // 确保先移除旧的事件监听器
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        
        // 添加新的事件监听器
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    }
    
    getAngle(e, element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = e.clientX - centerX;
        const deltaY = e.clientY - centerY;
        return Math.atan2(deltaY, deltaX) * (180 / Math.PI);
    }
}

// 初始化复古电视机
window.addEventListener('DOMContentLoaded', () => {
    const tv = new RetroTV();
    console.log('复古电视机已初始化');
    
    // 添加键盘控制
    document.addEventListener('keydown', (e) => {
        switch(e.key) {
            case 'ArrowUp':
                tv.changeVolume(10);
                break;
            case 'ArrowDown':
                tv.changeVolume(-10);
                break;
            case 'ArrowLeft':
                tv.currentChannel = Math.max(1, tv.currentChannel - 1);
                const rotationLeft = (tv.currentChannel - 1) * 72;
                gsap.to(tv.channelIndicator, { rotation: rotationLeft, duration: 0.3 });
                tv.displayChannelContent();
                break;
            case 'ArrowRight':
                tv.currentChannel = Math.min(5, tv.currentChannel + 1);
                const rotationRight = (tv.currentChannel - 1) * 72;
                gsap.to(tv.channelIndicator, { rotation: rotationRight, duration: 0.3 });
                tv.displayChannelContent();
                break;
            case ' ': // 空格键
                e.preventDefault();
                if (tv.isPlaying) {
                    tv.pauseVideo();
                } else {
                    tv.playVideo();
                }
                break;
            case 'Enter':
                tv.togglePower();
                break;
        }
    });
});