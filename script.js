// 创建星星
const starField = document.getElementById('starField');
const starsCount = 200;

// 存储所有星星元素以便后续处理
const starsArray = [];

for (let i = 0; i < starsCount; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    
    // 随机位置
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    star.style.left = `${x}%`;
    star.style.top = `${y}%`;
    
    // 随机大小
    const size = Math.random() * 3;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    
    // 随机闪烁持续时间
    star.style.setProperty('--duration', `${Math.random() * 6 + 2}s`);
    
    // 随机动画延迟
    star.style.animationDelay = `${Math.random() * 5}s`;
    
    starField.appendChild(star);
    starsArray.push(star); // 将星星添加到数组中
}

// 创建流星函数
function createMeteor() {
    const meteor = document.createElement('div');
    meteor.classList.add('meteor');
    
    // 从屏幕顶端任意位置出现，向下运动（45度角）
    const startX = Math.random() * 100; // 起始X坐标百分比，从屏幕顶部任意位置开始
    const startY = -10 + Math.random() * 10; // 起始Y坐标百分比，从屏幕上方外开始
    
    // 统一方向：从上到下带45度倾斜角
    const distance = 150; // 移动距离，确保流星能穿过屏幕
    
    // 计算终点坐标 (45度角，从上方向右下方运动)
    const endX = startX + distance * 0.707; // cos(45°) ≈ 0.707
    const endY = startY + distance * 0.707; // sin(45°) ≈ 0.707
    
    // 设置流星长度和样式
    const length = 50 + Math.random() * 100; // 随机长度
    const duration = 0.5 + Math.random() * 0.5; // 快速流星，0.5-1秒
    
    // 应用样式
    meteor.style.setProperty('--length', `${length}px`);
    meteor.style.setProperty('--tx', `${endX - startX}vw`);
    meteor.style.setProperty('--ty', `${endY - startY}vh`);
    meteor.style.setProperty('--rotation', `45deg`); // 45度方向，与运动方向一致
    meteor.style.left = `${startX}vw`;
    meteor.style.top = `${startY}vh`;
    meteor.style.animationDuration = `${duration}s`;
    
    // 添加流星到页面
    document.body.appendChild(meteor);
    
    // 动画结束后移除流星元素
    setTimeout(() => {
        meteor.remove();
    }, duration * 1000);
}

// 鼠标交互 - 动态生成星星效果
let mouseX = 0;
let mouseY = 0;
let mouseMoving = false;
let lastMouseTime = Date.now();

// 存储动态生成的星星
const dynamicStars = [];

// 更新鼠标位置
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    mouseMoving = true;
    lastMouseTime = Date.now();
    
    // 每次鼠标移动时生成一颗动态星星
    createDynamicStar(e.clientX, e.clientY);
});

// 创建动态星星
function createDynamicStar(x, y) {
    // 限制生成星星的频率
    if (Date.now() - lastMouseTime < 100) return; // 增加间隔时间

    const dynamicStar = document.createElement('div');
    dynamicStar.classList.add('dynamic-star');
    
    // 设置星星位置
    dynamicStar.style.position = 'fixed';
    dynamicStar.style.left = `${x}px`;
    dynamicStar.style.top = `${y}px`;
    dynamicStar.style.width = `${6 + Math.random() * 4}px`;  // 明显增大尺寸 (6-10px)
    dynamicStar.style.height = `${6 + Math.random() * 4}px`;
    dynamicStar.style.background = '#ffffff';
    dynamicStar.style.borderRadius = '50%';
    dynamicStar.style.pointerEvents = 'none'; // 不影响鼠标事件
    dynamicStar.style.zIndex = '1000';  // 极高层级
    dynamicStar.style.opacity = '0';
    dynamicStar.style.transform = 'scale(0)';
    
    // 添加到页面
    document.body.appendChild(dynamicStar);
    
    // 添加到动态星星数组
    dynamicStars.push({
        element: dynamicStar,
        createdTime: Date.now(),
        fadeIn: true,
        fadeOut: false
    });
    
    // 限制动态星星的数量
    if (dynamicStars.length > 30) { // 减少最大数量以提高性能
        const oldStar = dynamicStars.shift();
        if (oldStar.element.parentNode) {
            oldStar.element.parentNode.removeChild(oldStar.element);
        }
    }
}

// 持续更新动态星星
function updateDynamicStars() {
    const now = Date.now();
    
    for (let i = dynamicStars.length - 1; i >= 0; i--) {
        const dStar = dynamicStars[i];
        const elapsed = now - dStar.createdTime;
        
        // 星星生命周期管理
        if (elapsed < 800) { // 0.8秒内淡入 (延长时间使其更明显)
            const progress = Math.min(1, elapsed / 800);
            dStar.element.style.opacity = (progress * 0.9).toString(); // 提高最大不透明度
            dStar.element.style.transform = `scale(${progress})`;
        } else if (elapsed < 2500) { // 接下来1.7秒保持高亮
            dStar.element.style.opacity = '0.9'; // 保持较高不透明度
            dStar.element.style.transform = 'scale(1)';
        } else { // 之后开始淡出
            const fadeDuration = 1500; // 1.5秒淡出
            const fadeProgress = Math.min(1, (elapsed - 2500) / fadeDuration);
            const opacity = 0.9 - (fadeProgress * 0.9);
            const scale = 1 - (fadeProgress * 0.5); // 淡出时稍微缩小
            
            dStar.element.style.opacity = opacity.toString();
            dStar.element.style.transform = `scale(${scale})`;
            
            // 如果完全淡出，移除星星
            if (opacity <= 0) {
                if (dStar.element.parentNode) {
                    dStar.element.parentNode.removeChild(dStar.element);
                }
                dynamicStars.splice(i, 1);
            }
        }
    }
    
    requestAnimationFrame(updateDynamicStars);
}

// 开始更新动态星星
updateDynamicStars();

// 监听鼠标停止移动
setInterval(() => {
    if (mouseMoving && Date.now() - lastMouseTime > 100) {
        mouseMoving = false;
    }
}, 50);

// 随机生成流星的函数
function scheduleRandomMeteor() {
    // 每2-3秒生成2-3个流星
    const waitTime = 2000 + Math.random() * 1000; // 2-3秒的随机等待时间
    
    setTimeout(() => {
        // 固定生成2-3个流星
        const meteorsCount = 2 + Math.floor(Math.random() * 2); // 2或3
        
        for (let i = 0; i < meteorsCount; i++) {
            // 如果是生成多个流星，稍微错开时间
            setTimeout(() => {
                createMeteor();
            }, i * 100); // 错开100毫秒
        }
        
        // 继续调度下一个流星事件
        scheduleRandomMeteor();
    }, waitTime);
}

// 启动流星系统
scheduleRandomMeteor();

// 以下是从HTML中移动过来的高级特效代码

// 添加微光扫掠效果
function addLightSweepEffect() {
    const dynamicItems = document.querySelectorAll('.dynamic-item');
    
    dynamicItems.forEach(item => {
        // 检查是否已经添加了扫掠元素
        if (!item.querySelector('.light-sweep')) {
            // 创建扫掠光线元素
            const lightSweep = document.createElement('div');
            lightSweep.classList.add('light-sweep');
            item.appendChild(lightSweep);
        }
    });
    
    // 设置扫掠光线的动画
    setInterval(() => {
        dynamicItems.forEach(item => {
            const lightSweep = item.querySelector('.light-sweep');
            if (lightSweep && Math.random() > 0.7) { // 30% 概率触发扫掠
                lightSweep.style.animation = 'none';
                setTimeout(() => {
                    lightSweep.style.animation = 'lightSweep 1.5s ease-in-out';
                }, 10);
            }
        });
    }, 3000); // 每3秒随机触发一次
}

// 音乐播放器相关变量
let audio = null;
let isPlaying = false;

// 初始化音乐播放器
function initMusicPlayer() {
    const musicPlayer = document.getElementById('musicPlayer');
    
    // 创建音频对象
    audio = new Audio('./img/bgm.wav');
    
    // 设置音频属性
    audio.loop = true; // 循环播放
    audio.volume = 0.5; // 默认音量50%
    
    // 点击音乐播放器时切换播放/暂停
    musicPlayer.addEventListener('click', function() {
        if (isPlaying) {
            pauseMusic();
        } else {
            playMusic();
        }
    });
    
    // 当音频开始播放时添加playing类
    audio.addEventListener('play', function() {
        musicPlayer.classList.add('playing');
        isPlaying = true;
    });
    
    // 当音频暂停或结束时移除playing类
    audio.addEventListener('pause', function() {
        musicPlayer.classList.remove('playing');
        isPlaying = false;
    });
    
    audio.addEventListener('ended', function() {
        musicPlayer.classList.remove('playing');
        isPlaying = false;
    });
}

// 播放音乐
function playMusic() {
    if (audio) {
        audio.play().catch(function(error) {
            console.log('播放音乐失败:', error);
        });
    }
}

// 暂停音乐
function pauseMusic() {
    if (audio) {
        audio.pause();
    }
}

// 隐藏音乐播放器
function hideMusicPlayer() {
    const musicPlayer = document.getElementById('musicPlayer');
    if (musicPlayer) {
        musicPlayer.classList.add('hidden');
    }
}

// 显示音乐播放器
function showMusicPlayer() {
    const musicPlayer = document.getElementById('musicPlayer');
    if (musicPlayer) {
        // 移除hidden类使元素可见
        musicPlayer.classList.remove('hidden');
        
        // 强制重绘以确保动画正确触发
        void musicPlayer.offsetWidth;
        
        // 添加显示动画
        musicPlayer.classList.add('show-animation');
        
        // 动画结束后移除动画类
        setTimeout(() => {
            musicPlayer.classList.remove('show-animation');
        }, 500);
    }
}

// 生成星空背景粒子
function generateStars() {
    const starsContainer = document.getElementById('stars');
    if (!starsContainer) return; // 如果没有找到容器则返回
    
    const starCount = 200; // 生成200个星星
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star-point');
        
        // 随机位置
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // 随机大小
        const size = Math.random() * 1.5 + 0.5;
        
        // 随机动画延迟
        const delay = Math.random() * 4;
        
        // 随机透明度
        const opacity = Math.random() * 0.8 + 0.2;
        
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animationDelay = `${delay}s`;
        
        // 初始时透明度为0，准备淡入动画
        star.style.opacity = '0';
        
        starsContainer.appendChild(star);
        
        // 触发动画：强制重排后设置透明度
        void star.offsetWidth;
        
        // 添加淡入动画
        star.style.transition = 'opacity 1.5s ease-out';
        star.style.opacity = opacity.toString();
    }
}

// 创建星座连线
function createConstellationLines() {
    // 等待星星元素渲染完成
    setTimeout(() => {
        const starsContainer = document.getElementById('stars');
        if (!starsContainer) return;
        
        const starPoints = document.querySelectorAll('.star-point');
        
        // 随机连接一些星星形成星座
        const connections = 15; // 创建15条连线，避免过于密集
        
        for (let i = 0; i < connections; i++) {
            // 随机选择两个星星进行连接
            const star1Index = Math.floor(Math.random() * starPoints.length);
            const star2Index = Math.floor(Math.random() * starPoints.length);
            
            if (star1Index !== star2Index) {
                const star1 = starPoints[star1Index];
                const star2 = starPoints[star2Index];
                
                // 获取星星的绝对位置
                const pos1 = star1.getBoundingClientRect();
                const pos2 = star2.getBoundingClientRect();
                
                // 计算两点之间的距离和角度
                const dx = pos2.left - pos1.left;
                const dy = pos2.top - pos1.top;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const angle = Math.atan2(dy, dx) * 180 / Math.PI;
                
                // 创建连线元素
                const line = document.createElement('div');
                line.classList.add('constellation-line');
                
                // 设置连线的位置和样式
                line.style.width = `${distance}px`;
                line.style.left = `${pos1.left}px`;
                line.style.top = `${pos1.top}px`;
                line.style.transform = `rotate(${angle}deg)`;
                line.style.position = 'fixed'; // 使用fixed定位
                
                // 添加到页面body中，确保定位正确
                document.body.appendChild(line);
            }
        }
    }, 500); // 延迟执行，等待星星渲染完成
}

// 为动态项添加交互效果
function addDynamicItemEffects() {
    const dynamicItems = document.querySelectorAll('.dynamic-item');
    
    dynamicItems.forEach(item => {
        // 鼠标悬停效果
        item.addEventListener('mouseenter', function() {
            this.classList.add('expanded');
            // 生成粒子效果
            generateCardParticles(this);
        });
        
        // 鼠标离开效果
        item.addEventListener('mouseleave', function() {
            this.classList.remove('expanded');
        });
    });
    
    // 添加微光扫掠效果
    addLightSweepEffect();
}

// 生成卡片粒子效果
function generateCardParticles(card) {
    const particleContainer = card.querySelector('.card-particles');
    if (!particleContainer) return;
    
    // 清除旧粒子
    particleContainer.innerHTML = '';
    
    // 生成新粒子
    const particleCount = 20;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'card-particle';
        
        // 设置初始位置（卡片中心）
        particle.style.left = '50%';
        particle.style.top = '50%';
        
        // 随机方向和距离
        const angle = (Math.PI * 2 * i) / particleCount;
        const distance = 50 + Math.random() * 50;
        const endX = Math.cos(angle) * distance;
        const endY = Math.sin(angle) * distance;
        
        // 随机大小
        const size = 2 + Math.random() * 3;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // 随机颜色
        const colors = ['rgba(100, 149, 237, 0.8)', 'rgba(173, 216, 230, 0.8)', 'rgba(255, 255, 255, 0.8)'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = color;
        
        // 添加到容器
        particleContainer.appendChild(particle);
        
        // 触发动画
        setTimeout(() => {
            particle.style.transition = `all ${0.8 + Math.random() * 0.6}s cubic-bezier(0.23, 1, 0.32, 1)`;
            particle.style.transform = `translate(${endX}px, ${endY}px) scale(0)`;
            particle.style.opacity = '0';
        }, 10);
    }
}

// 特质星云扩展函数
function expandToTraitNebula() {
    // 获取特质星云卡片元素
    const traitNebulaCard = document.getElementById('traitNebula');
    
    // 克隆卡片元素以保持动画的连续性
    const cardClone = traitNebulaCard.cloneNode(true);
    cardClone.id = 'traitNebulaClone';
    
    // 隐藏原始卡片
    traitNebulaCard.style.visibility = 'hidden';
    
    // 获取原始卡片的位置信息
    const rect = traitNebulaCard.getBoundingClientRect();
    
    // 设置克隆元素的样式
    cardClone.classList.add('card-fullscreen', 'trait-nebula-bg');
    
    // 设置自定义属性用于CSS动画
    cardClone.style.setProperty('--start-top', rect.top + 'px');
    cardClone.style.setProperty('--start-left', rect.left + 'px');
    cardClone.style.setProperty('--start-width', rect.width + 'px');
    cardClone.style.setProperty('--start-height', rect.height + 'px');
    
    // 设置克隆元素的初始位置和大小，直接覆盖原始卡片位置
    cardClone.style.position = 'fixed';
    cardClone.style.left = rect.left + 'px';
    cardClone.style.top = rect.top + 'px';
    cardClone.style.width = rect.width + 'px';
    cardClone.style.height = rect.height + 'px';
    cardClone.style.zIndex = '2000';
    cardClone.style.borderRadius = '15px';
    cardClone.style.overflow = 'hidden';
    
    // 将克隆元素添加到页面
    document.body.appendChild(cardClone);
    
    // 原卡片文字逐渐消失（与放大动画同时进行）
    const cloneContent = cardClone.querySelector('.item-label, .item-desc');
    if (cloneContent) {
        cloneContent.style.transition = 'opacity 0.6s ease-out';
        cloneContent.style.opacity = '0';
    }
    
    // 动画完全结束后创建新内容并逐渐浮现
    setTimeout(() => {
        createTraitNebulaPage(cardClone);
        
        // 新内容逐渐浮现
            const newContent = cardClone.querySelector('.photo-gallery');
            if (newContent) {
                newContent.style.opacity = '0';
                newContent.style.transition = 'opacity 0.6s ease-in';
                setTimeout(() => {
                    newContent.style.opacity = '1';
                    
                    // 照片项逐个淡入
                    const photoItems = newContent.querySelectorAll('.photo-item');
                    photoItems.forEach((item, index) => {
                        item.classList.add('animated');
                        item.style.animationDelay = `${100 + index * 200}ms`;
                        
                        // 图片加载完成后添加loaded类
                        const img = item.querySelector('img');
                        if (img) {
                            img.onload = function() {
                                const container = item.querySelector('.photo-container');
                                if (container) {
                                    container.classList.add('loaded');
                                }
                            };
                            
                            // 如果图片已经加载完成
                            if (img.complete) {
                                const container = item.querySelector('.photo-container');
                                if (container) {
                                    container.classList.add('loaded');
                                }
                            }
                        }
                    });
                }, 100);
            }
    }, 1200); // 等待放大动画完全结束
}

// 回忆星河扩展函数
function expandToMemoryGalaxy() {
    // 获取回忆星河卡片元素
    const memoryGalaxyCard = document.getElementById('memoryGalaxy');
    
    // 克隆卡片元素以保持动画的连续性
    const cardClone = memoryGalaxyCard.cloneNode(true);
    cardClone.id = 'memoryGalaxyClone';
    
    // 隐藏原始卡片
    memoryGalaxyCard.style.visibility = 'hidden';
    
    // 获取原始卡片的位置信息
    const rect = memoryGalaxyCard.getBoundingClientRect();
    
    // 设置克隆元素的样式
    cardClone.classList.add('card-fullscreen', 'memory-galaxy-bg');
    
    // 设置自定义属性用于CSS动画
    cardClone.style.setProperty('--start-top', rect.top + 'px');
    cardClone.style.setProperty('--start-left', rect.left + 'px');
    cardClone.style.setProperty('--start-width', rect.width + 'px');
    cardClone.style.setProperty('--start-height', rect.height + 'px');
    
    // 设置克隆元素的初始位置和大小，直接覆盖原始卡片位置
    cardClone.style.position = 'fixed';
    cardClone.style.left = rect.left + 'px';
    cardClone.style.top = rect.top + 'px';
    cardClone.style.width = rect.width + 'px';
    cardClone.style.height = rect.height + 'px';
    cardClone.style.zIndex = '2000';
    cardClone.style.borderRadius = '15px';
    cardClone.style.overflow = 'hidden';
    
    // 将克隆元素添加到页面
    document.body.appendChild(cardClone);
    
    // 原卡片文字逐渐消失（与放大动画同时进行）
    const cloneContent = cardClone.querySelector('.item-label, .item-desc');
    if (cloneContent) {
        cloneContent.style.transition = 'opacity 0.6s ease-out';
        cloneContent.style.opacity = '0';
    }
    
    // 动画完全结束后创建新内容并逐渐浮现
    setTimeout(() => {
        createMemoryGalaxyPage(cardClone);
        
        // 新内容逐渐浮现
            const newContent = cardClone.querySelector('.photo-gallery');
            if (newContent) {
                newContent.style.opacity = '0';
                newContent.style.transition = 'opacity 0.6s ease-in';
                setTimeout(() => {
                    newContent.style.opacity = '1';
                    
                    // 照片项逐个淡入
                    const photoItems = newContent.querySelectorAll('.photo-item');
                    photoItems.forEach((item, index) => {
                        item.classList.add('animated');
                        item.style.animationDelay = `${100 + index * 200}ms`;
                        
                        // 图片加载完成后添加loaded类
                        const img = item.querySelector('img');
                        if (img) {
                            img.onload = function() {
                                const container = item.querySelector('.photo-container');
                                if (container) {
                                    container.classList.add('loaded');
                                }
                            };
                            
                            // 如果图片已经加载完成
                            if (img.complete) {
                                const container = item.querySelector('.photo-container');
                                if (container) {
                                    container.classList.add('loaded');
                                }
                            }
                        }
                    });
                }, 100);
            }
    }, 1200); // 等待放大动画完全结束
}

// 小狗想给妈妈说的话扩展函数
function expandToLoveMessage() {
    // 获取小狗想给妈妈说的话卡片元素
    const loveMessageCard = document.getElementById('loveMessage');
    
    // 克隆卡片元素以保持动画的连续性
    const cardClone = loveMessageCard.cloneNode(true);
    cardClone.id = 'loveMessageClone';
    
    // 隐藏原始卡片
    loveMessageCard.style.visibility = 'hidden';
    
    // 获取原始卡片的位置信息
    const rect = loveMessageCard.getBoundingClientRect();
    
    // 设置克隆元素的样式
    cardClone.classList.add('card-fullscreen', 'trait-nebula-bg');
    
    // 设置自定义属性用于CSS动画
    cardClone.style.setProperty('--start-top', rect.top + 'px');
    cardClone.style.setProperty('--start-left', rect.left + 'px');
    cardClone.style.setProperty('--start-width', rect.width + 'px');
    cardClone.style.setProperty('--start-height', rect.height + 'px');
    
    // 设置克隆元素的初始位置和大小，直接覆盖原始卡片位置
    cardClone.style.position = 'fixed';
    cardClone.style.left = rect.left + 'px';
    cardClone.style.top = rect.top + 'px';
    cardClone.style.width = rect.width + 'px';
    cardClone.style.height = rect.height + 'px';
    cardClone.style.zIndex = '2000';
    cardClone.style.borderRadius = '15px';
    cardClone.style.overflow = 'hidden';
    
    // 将克隆元素添加到页面
    document.body.appendChild(cardClone);
    
    // 原卡片文字逐渐消失（与放大动画同时进行）
    const cloneContent = cardClone.querySelector('.item-label, .item-desc');
    if (cloneContent) {
        cloneContent.style.transition = 'opacity 0.6s ease-out';
        cloneContent.style.opacity = '0';
    }
    
    // 动画完全结束后创建新内容并逐渐浮现
    setTimeout(() => {
        createLoveMessagePage(cardClone);
        
        // 新内容逐渐浮现
        const newContent = cardClone.querySelector('.love-message-content');
        if (newContent) {
            newContent.style.opacity = '0';
            newContent.style.transition = 'opacity 0.6s ease-in';
            setTimeout(() => {
                newContent.style.opacity = '1';
            }, 100);
        }
    }, 1200); // 等待放大动画完全结束
}

// 创建特质星云页面
function createTraitNebulaPage(container) {
    // 清空容器
    container.innerHTML = '';
    
    // 添加照片展示内容
    const contentDiv = document.createElement('div');
    contentDiv.className = 'photo-gallery';
    contentDiv.innerHTML = `
        <div class="gallery-header">
            <h2>西米姐姐的星光</h2>
        </div>
        <div class="gallery-grid">
            <div class="photo-item">
                <div class="photo-container" onclick="openPhotoDetail('./img/p1.jpg')">
                    <img src="./img/p1.jpg" alt="西米姐姐" />
                    <div class="photo-overlay">
                        <span class="overlay-text">查看大图</span>
                    </div>
                </div>
                <div class="photo-desc">
                    <p>如星辰般璀璨的笑容，点亮整个宇宙</p>
                </div>
            </div>
            <div class="photo-item">
                <div class="photo-container" onclick="openPhotoDetail('./img/p2.jpg')">
                    <img src="./img/p2.jpg" alt="西米姐姐" />
                    <div class="photo-overlay">
                        <span class="overlay-text">查看大图</span>
                    </div>
                </div>
                <div class="photo-desc">
                    <p>眼中有光，心中有梦，美丽由内而外绽放</p>
                </div>
            </div>
            <div class="photo-item">
                <div class="photo-container" onclick="openPhotoDetail('./img/p3.jpg')">
                    <img src="./img/p3.jpg" alt="西米姐姐" />
                    <div class="photo-overlay">
                        <span class="overlay-text">查看大图</span>
                    </div>
                </div>
                <div class="photo-desc">
                    <p>每一个瞬间都如星光般珍贵而独特</p>
                </div>
            </div>
            <div class="photo-item">
                <div class="photo-container" onclick="openPhotoDetail('./img/p4.jpg')">
                    <img src="./img/p4.jpg" alt="西米姐姐" />
                    <div class="photo-overlay">
                        <span class="overlay-text">查看大图</span>
                    </div>
                </div>
                <div class="photo-desc">
                    <p>笑容如阳光，温暖而明亮，让人一见倾心</p>
                </div>
            </div>
        </div>
    `;
    container.appendChild(contentDiv);
    
    // 添加返回按钮
    const backButton = document.createElement('button');
    backButton.className = 'back-button';
    backButton.textContent = '返回';
    backButton.onclick = function() {
        goBackToMainPage('traitNebula');
    };
    container.appendChild(backButton);
}

// 打开照片详情
function openPhotoDetail(imgSrc) {
    // 创建详情容器
    const detailContainer = document.createElement('div');
    detailContainer.className = 'photo-detail';
    detailContainer.innerHTML = `
        <div class="detail-content">
            <div class="detail-image">
                <img src="${imgSrc}" alt="西米姐姐" />
            </div>
            <button class="detail-close" onclick="closePhotoDetail()">关闭</button>
        </div>
    `;
    
    // 添加到页面
    document.body.appendChild(detailContainer);
    
    // 淡入动画
    setTimeout(() => {
        detailContainer.style.opacity = '1';
        const detailContent = detailContainer.querySelector('.detail-content');
        detailContent.style.transform = 'scale(1)';
    }, 10);
}

// 关闭照片详情
function closePhotoDetail() {
    const detailContainer = document.querySelector('.photo-detail');
    if (detailContainer) {
        // 淡出动画
        detailContainer.style.opacity = '0';
        const detailContent = detailContainer.querySelector('.detail-content');
        detailContent.style.transform = 'scale(0.8)';
        
        // 动画结束后移除
        setTimeout(() => {
            detailContainer.remove();
        }, 300);
    }
}

// 创建小狗想给妈妈说的话页面
function createLoveMessagePage(container) {
    // 清空容器
    container.innerHTML = '';
    
    // 添加文字内容
    const contentDiv = document.createElement('div');
    contentDiv.className = 'love-message-content';
    contentDiv.innerHTML = `
        <div class="gallery-header">
            <h2>小狗想给妈妈说的话</h2>
        </div>
        <div class="message-content">
            <p id="loveMessageText" style="opacity: 0;">姐姐，这是小狗第一次用web给做前端开发，一开始我想用C语言或者JAVA给姐姐做的，但是我想给姐姐独一无二的，别人没有给姐姐做过的独一无二的属于我们两个的网站，认识姐姐之后姐姐给了我好多安全感，最喜欢躺在姐姐腿上，感觉姐姐是和那些坏女人不一样的，我想一直一直当姐姐的小狗。有时候我肯定也招姐姐烦，姐姐只是嘴上说没有但是心里肯定多少是有点的，我想姐姐以后如果觉得我烦可以直接告诉我，我希望姐姐一直开开心心快快乐乐的。宝宝想以后能多和姐姐见见面，和姐姐一起去看电影，唱歌，吃好吃的，一起出去玩，小狗想多在姐姐身边陪陪姐姐。</p>
        </div>
    `;
    container.appendChild(contentDiv);
    
    // 添加返回按钮
    const backButton = document.createElement('button');
    backButton.className = 'back-button';
    backButton.textContent = '返回';
    backButton.onclick = function() {
        goBackToMainPage('loveMessage');
    };
    container.appendChild(backButton);
    
    // 文字逐字显示动画
    const messageText = document.getElementById('loveMessageText');
    if (messageText) {
        const text = messageText.textContent;
        messageText.textContent = '';
        messageText.style.opacity = '1';
        
        let index = 0;
        const typewriter = setInterval(() => {
            if (index < text.length) {
                messageText.textContent += text.charAt(index);
                index++;
            } else {
                clearInterval(typewriter);
            }
        }, 50); // 每50毫秒显示一个字
    }
}

// 创建回忆星河页面
function createMemoryGalaxyPage(container) {
    // 清空容器
    container.innerHTML = '';
    
    // 添加照片展示内容
    const contentDiv = document.createElement('div');
    contentDiv.className = 'photo-gallery';
    contentDiv.innerHTML = `
        <div class="gallery-header">
            <h2>西米姐姐的回忆星河</h2>
        </div>
        <div class="gallery-grid">
            <div class="photo-item">
                <div class="photo-container" onclick="openPhotoDetail('./img/love1.jpg')">
                    <img src="./img/love1.jpg" alt="西米姐姐" />
                    <div class="photo-overlay">
                        <span class="overlay-text">查看大图</span>
                    </div>
                </div>
                <div class="photo-desc">
                    <p>偷偷给姐姐的鞋子和我的拍了个合照，姐姐脚脚小小的，嘻嘻</p>
                </div>
            </div>
            <div class="photo-item">
                <div class="photo-container" onclick="openPhotoDetail('./img/love2.jpg')">
                    <img src="./img/love2.jpg" alt="西米姐姐" />
                    <div class="photo-overlay">
                        <span class="overlay-text">查看大图</span>
                    </div>
                </div>
                <div class="photo-desc">
                    <p>和姐姐睡醒一起拍的，姐姐当时估计都饿坏了</p>
                </div>
            </div>
            <div class="photo-item">
                <div class="photo-container" onclick="openPhotoDetail('./img/love3.jpg')">
                    <img src="./img/love3.jpg" alt="西米姐姐" />
                    <div class="photo-overlay">
                        <span class="overlay-text">查看大图</span>
                    </div>
                </div>
                <div class="photo-desc">
                    <p>和姐姐一起吃的早餐米线姐姐可能都没吃饱</p>
                </div>
            </div>
            <div class="photo-item">
                <div class="photo-container" onclick="openPhotoDetail('./img/love4.jpg')">
                    <img src="./img/love4.jpg" alt="西米姐姐" />
                    <div class="photo-overlay">
                        <span class="overlay-text">查看大图</span>
                    </div>
                </div>
                <div class="photo-desc">
                    <p>还没穿衣服呢就和姐姐去吃饭了，姐姐说我拍的丑，但是还是让我拍了</p>
                </div>
            </div>
            <div class="photo-item">
                <div class="photo-container" onclick="openPhotoDetail('./img/love5.jpg')">
                    <img src="./img/love5.jpg" alt="西米姐姐" />
                    <div class="photo-overlay">
                        <span class="overlay-text">查看大图</span>
                    </div>
                </div>
                <div class="photo-desc">
                    <p>姐姐给小黄毛拍的照片真好看，嘿嘿，早上起来都没洗头，头发乱乱的，但是姐姐拍的真的好好看</p>
                </div>
            </div>
            <div class="photo-item">
                <div class="photo-container" onclick="openPhotoDetail('./img/love6.jpg')">
                    <img src="./img/love6.jpg" alt="西米姐姐" />
                    <div class="photo-overlay">
                        <span class="overlay-text">查看大图</span>
                    </div>
                </div>
                <div class="photo-desc">
                    <p>和姐姐的最漂亮的合照，姐姐带着口罩还是那么好看，我妈妈最美了~</p>
                </div>
            </div>
            <div class="photo-item">
                <div class="photo-container" onclick="openPhotoDetail('./img/love7.jpg')">
                    <img src="./img/love7.jpg" alt="西米姐姐" />
                    <div class="photo-overlay">
                        <span class="overlay-text">查看大图</span>
                    </div>
                </div>
                <div class="photo-desc">
                    <p>姐姐是第一个愿意和我拍影子合照的，当时可高兴了，当时就下定决心当姐姐一辈子的小狗狗</p>
                </div>
            </div>
            <div class="photo-item">
                <div class="photo-container" onclick="openPhotoDetail('./img/love8.jpg')">
                    <img src="./img/love8.jpg" alt="西米姐姐" />
                    <div class="photo-overlay">
                        <span class="overlay-text">查看大图</span>
                    </div>
                </div>
                <div class="photo-desc">
                    <p>姐姐说我带着个帽子可好看了嘿嘿，姐姐给我拍的也很可爱呢，我好看的照片都是姐姐拍的，好开心！</p>
                </div>
            </div>
            <div class="photo-item">
                <div class="photo-container" onclick="openPhotoDetail('./img/love9.jpg')">
                    <img src="./img/love9.jpg" alt="西米姐姐" />
                    <div class="photo-overlay">
                        <span class="overlay-text">查看大图</span>
                    </div>
                </div>
                <div class="photo-desc">
                    <p>最喜欢躺在姐姐腿上了，好有安全感！姐姐当时给我发这张照片的时候我都没认出来自己，还吃醋了，嘿嘿</p>
                </div>
            </div>
        </div>
    `;
    container.appendChild(contentDiv);
    
    // 添加返回按钮
    const backButton = document.createElement('button');
    backButton.className = 'back-button';
    backButton.textContent = '返回';
    backButton.onclick = function() {
        goBackToMainPage('memoryGalaxy');
    };
    container.appendChild(backButton);
}

// 创建星云背景
function createNebulaBackground(container) {
    const nebulaContainer = document.createElement('div');
    nebulaContainer.className = 'nebula-particles';
    container.appendChild(nebulaContainer);
    
    // 创建多个星云粒子
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'nebula-particle';
        
        // 随机位置
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        
        // 随机大小
        const size = 50 + Math.random() * 200;
        
        // 随机颜色
        const hue = 200 + Math.random() * 60; // 蓝色系
        
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.background = `radial-gradient(circle, 
            hsla(${hue}, 100%, 80%, 0.3) 0%, 
            hsla(${hue + 20}, 100%, 60%, 0.15) 40%, 
            transparent 70%)`;
        
        // 添加动画效果
        particle.style.transition = `all ${5 + Math.random() * 10}s ease-in-out`;
        particle.style.opacity = '0';
        
        nebulaContainer.appendChild(particle);
        
        // 触发动画
        setTimeout(() => {
            particle.style.opacity = String(0.3 + Math.random() * 0.4);
            
            // 添加浮动动画
            animateNebulaParticle(particle);
        }, 100 + i * 50);
    }
}

// 动画星云粒子
function animateNebulaParticle(particle) {
    setInterval(() => {
        const newX = parseFloat(particle.style.left) + (Math.random() - 0.5) * 2;
        const newY = parseFloat(particle.style.top) + (Math.random() - 0.5) * 2;
        
        // 确保粒子在范围内
        const clampedX = Math.max(0, Math.min(100, newX));
        const clampedY = Math.max(0, Math.min(100, newY));
        
        particle.style.left = `${clampedX}%`;
        particle.style.top = `${clampedY}%`;
        
        // 随机改变透明度
        particle.style.opacity = String(0.2 + Math.random() * 0.4);
    }, 3000 + Math.random() * 5000);
}

// 创建极光效果
function createAuroraEffect(container) {
    const auroraContainer = document.createElement('div');
    auroraContainer.className = 'aurora';
    container.appendChild(auroraContainer);
    
    // 创建多层极光
    for (let i = 0; i < 3; i++) {
        const auroraLayer = document.createElement('div');
        auroraLayer.className = 'aurora-layer';
        auroraContainer.appendChild(auroraLayer);
    }
}

// 返回主页面
function goBackToMainPage(cardType) {
    // 获取当前全屏页面容器
    const fullscreenContainers = document.querySelectorAll('.card-fullscreen');
    
    // 获取原始卡片的位置信息
    const originalCard = document.getElementById(cardType);
    if (!originalCard) return;
    
    const rect = originalCard.getBoundingClientRect();
    
    fullscreenContainers.forEach(container => {
        // 全屏页面内容逐渐消失
        const fullscreenContent = container.querySelector('.photo-gallery') || container.querySelector('.love-message-content');
        if (fullscreenContent) {
            // 如果是照片画廊，让照片项逐个淡出
            if (fullscreenContent.classList.contains('photo-gallery')) {
                const photoItems = fullscreenContent.querySelectorAll('.photo-item');
                photoItems.forEach((item, index) => {
                    item.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                });
            }
            
            // 整个内容淡出
            setTimeout(() => {
                fullscreenContent.style.transition = 'opacity 0.6s ease-out';
                fullscreenContent.style.opacity = '0';
            }, 300);
        }
        
        // 延迟开始缩小动画
        setTimeout(() => {
            // 重置样式，使用缩小动画
            container.style.animation = 'none';
            container.style.transition = 'none';
            
            // 重新设置自定义属性，确保缩小动画使用正确的目标位置
            container.style.setProperty('--start-top', rect.top + 'px');
            container.style.setProperty('--start-left', rect.left + 'px');
            container.style.setProperty('--start-width', rect.width + 'px');
            container.style.setProperty('--start-height', rect.height + 'px');
            
            // 应用缩小动画
            container.classList.add('card-shrink');
        }, 600);
        
        // 延迟移除元素
        setTimeout(() => {
            container.remove();
            
            // 显示原始卡片
            if (originalCard) {
                originalCard.style.visibility = 'visible';
                
                // 原始卡片内容逐渐浮现
                const originalContent = originalCard.querySelectorAll('.item-label, .item-desc');
                originalContent.forEach(content => {
                    content.style.opacity = '0';
                    content.style.transition = 'opacity 0.6s ease-in';
                    setTimeout(() => {
                        content.style.opacity = '1';
                    }, 100);
                });
            }
        }, 1500);
    });
    
    // 恢复整个布局
    setTimeout(() => {
        // 显示原来的布局
        const newLayout = document.getElementById('newLayout');
        if (newLayout) {
            newLayout.style.display = 'flex';
            
            // 重新应用动画
            newLayout.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
            newLayout.style.opacity = '1';
            newLayout.style.transform = 'scale(1)';
        }
    }, 1400); // 在卡片完全消失后恢复布局
}

// 显示新布局的函数
function showNewLayout() {
    // 隐藏粒子团容器
    const particleCluster = document.getElementById('particleCluster');
    if (particleCluster) {
        particleCluster.style.display = 'none';
    }
    
    // 显示新布局
    const newLayout = document.getElementById('newLayout');
    if (newLayout) {
        newLayout.style.display = 'flex';
        newLayout.style.opacity = '0';
        newLayout.style.transform = 'scale(0.9)';
        
        // 平滑淡入和缩放动画
        setTimeout(() => {
            newLayout.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
            newLayout.style.opacity = '1';
            newLayout.style.transform = 'scale(1)';
        }, 50);
        
        // 添加动态项的交互效果
        setTimeout(() => {
            addDynamicItemEffects();
        }, 1000); // 等待布局显示后再添加交互效果
        
        // 初始化星空粒子
        setTimeout(() => {
            if(newLayout.style.display !== 'none') {
                generateStars();
                createConstellationLines();
            }
        }, 1200); // 提前开始生成星星，使动画更连贯
    }
}

// 从HTML中移动过来的动画序列函数
function startAnimationSequence() {
    // 首先让标题和副标题逐渐消失
    const titleSection = document.getElementById('titleSection');
    const entryButton = document.getElementById('entryButton');
    const particles = document.querySelectorAll('.particle');
    const welcomeText = document.getElementById('welcomeText');
    const clusterHalo = document.getElementById('clusterHalo');
    
    // 在动画开始前隐藏音乐播放器
    hideMusicPlayer();
    
    titleSection.style.transition = 'opacity 2s ease-in-out';
    titleSection.style.opacity = '0';
    
    // 隐藏入口按钮
    entryButton.style.display = 'none';
    
    // 第一阶段：粒子保持旋转，同时缓慢收缩到中心（差异化旋转速度）
    particles.forEach((particle, index) => {
        // 保存原始样式
        const originalWidth = particle.style.width;
        const originalHeight = particle.style.height;
        const originalRadius = parseFloat(particle.style.getPropertyValue('--radius'));
        const originalAnimationDuration = particle.style.animationDuration;
        const originalAnimationDelay = particle.style.animationDelay;
        
        // 清除之前的动画
        particle.style.animation = 'none';
        
        // 计算粒子的当前角度（基于动画延迟）
        const currentAngle = (parseFloat(originalAnimationDelay) || 0) * -100; // 转换延迟为角度
        
        // 根据半径大小设置不同的旋转速度（半径越小，旋转越快）
        // 小半径粒子旋转快，大半径粒子旋转慢
        const rotationSpeedFactor = Math.max(0.5, 2 - (originalRadius / 50)); // 半径越小，因子越大（转得越快）
        const totalRotations = 4 * rotationSpeedFactor; // 根据半径调整旋转圈数
        
        // 创建旋转收缩动画
        const rotateShrinkAnimationName = `rotate-shrink-${index}`;
        
        // 定义旋转收缩动画
        const style = document.createElement('style');
        style.innerHTML = `
            @keyframes ${rotateShrinkAnimationName} {
                0% {
                    transform: translate(-50%, -50%) rotate(${currentAngle}deg) translateX(${originalRadius}px) rotate(${-currentAngle}deg);
                    width: ${originalWidth};
                    height: ${originalHeight};
                }
                100% {
                    transform: translate(-50%, -50%) rotate(${currentAngle + (totalRotations * 360)}deg) translateX(0px) rotate(${-currentAngle - (totalRotations * 360)}deg); /* 根据半径调整旋转圈数 */
                    width: 2px;
                    height: 2px;
                }
            }
        `;
        document.head.appendChild(style);
        
        // 应用旋转收缩动画，持续6秒（更慢）
        particle.style.animation = `${rotateShrinkAnimationName} 6s cubic-bezier(0.23, 1, 0.32, 1) forwards`;
    });
    
    // 第二阶段：延迟4.5秒后，所有粒子在中心形成光球并爆炸
    setTimeout(() => {
        // 清除所有旋转收缩动画
        particles.forEach(particle => {
            particle.style.animation = 'none';
        });
        
        // 让所有粒子立即移动到中心，形成光球
        particles.forEach((particle, index) => {
            // 立即将粒子移到中心并增加亮度
            particle.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s';
            particle.style.transform = 'translate(-50%, -50%) translate(0, 0)';
            particle.style.width = '10px';
            particle.style.height = '10px';
            particle.style.background = 'rgba(255, 255, 255, 1)';
            particle.style.boxShadow = '0 0 25px rgba(255, 255, 255, 0.9)';
            particle.style.zIndex = '10'; // 确保光球在最顶层
        });
        
        // 延迟0.5秒后爆炸
        setTimeout(() => {
            particles.forEach((particle, index) => {
                // 随机散开的方向和距离（扩大到全屏）
                const angle = Math.random() * Math.PI * 2; // 随机角度
                // 计算到屏幕边缘的距离，确保能到达全屏任何位置
                const screenWidth = window.innerWidth;
                const screenHeight = window.innerHeight;
                const maxDistance = Math.sqrt(screenWidth * screenWidth + screenHeight * screenHeight) / 2; // 至少能到屏幕角落
                const distance = 200 + Math.random() * maxDistance; // 随机距离，扩大范围
                
                // 计算目标位置（相对于当前容器的位置）
                const targetX = (Math.cos(angle) * distance);
                const targetY = (Math.sin(angle) * distance);
                
                // 恢复粒子到原始样式（与之前一致）
                const orbitTypes = [
                    { className: "orbit-center", duration: 3, radius: 10 + Math.random() * 10, size: 4 + Math.random() * 2 },
                    { className: "orbit-inner", duration: 4, radius: 20 + Math.random() * 15, size: 3 + Math.random() * 2 },
                    { className: "orbit-mid-inner", duration: 6, radius: 35 + Math.random() * 15, size: 3 + Math.random() * 1.5 },
                    { className: "orbit-mid-outer", duration: 8, radius: 55 + Math.random() * 15, size: 2.5 + Math.random() * 1.5 },
                    { className: "orbit-outer", duration: 10, radius: 75 + Math.random() * 15, size: 2.5 + Math.random() * 1 },
                    { className: "orbit-edge", duration: 14, radius: 90 + Math.random() * 15, size: 2 + Math.random() * 1 }
                ];
                
                const randomOrbit = orbitTypes[Math.floor(Math.random() * orbitTypes.length)];
                
                // 应用原始的粒子样式（与之前一致），并设置爆炸动画
                particle.style.transition = `all 4s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.002}s`;
                particle.style.transform = `translate(-50%, -50%) translate(${targetX}px, ${targetY}px)`;
                particle.style.width = `${randomOrbit.size}px`;
                particle.style.height = `${randomOrbit.size}px`;
                particle.style.background = randomOrbit.className === "orbit-center" ? 'rgba(255, 255, 255, 1)' :
                                          randomOrbit.className === "orbit-inner" ? 'rgba(200, 220, 255, 0.9)' :
                                          randomOrbit.className === "orbit-mid-inner" ? 'rgba(173, 216, 230, 0.8)' :
                                          randomOrbit.className === "orbit-mid-outer" ? 'rgba(150, 200, 230, 0.7)' :
                                          randomOrbit.className === "orbit-outer" ? 'rgba(135, 206, 250, 0.6)' :
                                          'rgba(100, 149, 237, 0.5)';
                particle.style.boxShadow = 'none'; // 移除光球效果
                particle.style.opacity = '0'; // 在移动过程中逐渐消失
                particle.style.zIndex = '4'; // 恢复正常层级
            });
            
            // 第三阶段：在粒子爆炸散开的同时显示新布局，并隐藏光晕
            setTimeout(() => {
                // 隐藏光晕
                clusterHalo.style.transition = 'opacity 1s ease-in-out';
                clusterHalo.style.opacity = '0';
                
                // 隐藏欢迎文字
                welcomeText.style.display = 'none';
                
                // 隐藏粒子团容器
                const particleCluster = document.getElementById('particleCluster');
                if (particleCluster) {
                    particleCluster.style.display = 'none';
                }
                
                // 显示新布局
                showNewLayout();
                
                // 动画完成后重新显示音乐播放器
                setTimeout(() => {
                    showMusicPlayer();
                }, 500); // 延迟500毫秒显示，与动画同步
            }, 2000); // 在粒子开始爆炸后显示新布局
        }, 500); // 0.5秒的光球效果
    }, 4500); // 4.5秒后形成光球并爆炸（缩短延迟时间）
}