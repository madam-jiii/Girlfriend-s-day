// script.js
document.addEventListener('DOMContentLoaded', function() {
  let isUnlocked = false;
  
  setTimeout(() => {
    document.getElementById('loading-screen').classList.add('hide');
    document.getElementById('app').style.display = 'block';
    AOS.init({ duration: 800, once: false, mirror: true });
    initParticles();
    initTyped();
    initNavButtons();
    initPassword();
    initCompliments();
    initWheel();
    initGift();
    initLoveMeter();
    initMusicPlayer();
    initLetters();
    initVideoPlayer();
    initCounter();
    initDistanceMap();
    initGames();
    initCoupons();
    initReasons();
    initScratch();
    initFinal();
    document.querySelectorAll('.full-page .glass').forEach(el => { el.style.opacity = '1'; el.style.visibility = 'visible'; });
  }, 1800);

  function initParticles() {
    tsParticles.load('welcome', {
      fullScreen: { enable: false, zIndex: -1 },
      particles: {
        number: { value: 40 },
        color: { value: ['#f9a8d4', '#c084fc', '#ffb3c6'] },
        shape: { type: 'heart' },
        opacity: { value: 0.6, random: true },
        size: { value: 12, random: true },
        move: { enable: true, speed: 1.8, direction: 'bottom', random: true, outModes: 'out' }
      },
      background: { color: 'transparent' }
    });
  }

  function initTyped() {
    new Typed('#typewriter', {
      strings: ['you are my world 🌸', 'my heart beats for you ❤️', 'happy girlfriend\'s day ✨'],
      typeSpeed: 60, backSpeed: 30, loop: true, showCursor: true
    });
  }

  function scrollToSection(targetId) {
    const target = document.getElementById(targetId);
    if (target) { 
      target.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' }); 
      setTimeout(() => AOS.refresh(), 300); 
    }
  }

  function showFlashMessage() {
    const flash = document.getElementById('flashMessage');
    flash.style.display = 'block';
    setTimeout(() => {
      flash.style.display = 'none';
    }, 3000);
  }

  function restartApp() {
    isUnlocked = false;
    document.getElementById('passInput').value = '';
    document.getElementById('passMsg').innerHTML = '';
    document.getElementById('passMsg').style.color = '';
    document.getElementById('nextSectionBtn').style.display = 'inline-flex';
    document.getElementById('restartBtn').style.display = 'none';
    
    if (window.finalFireworksInterval) {
      clearInterval(window.finalFireworksInterval);
      window.finalFireworksInterval = null;
    }
    if (window.scratchFireworksInterval) {
      clearInterval(window.scratchFireworksInterval);
      window.scratchFireworksInterval = null;
    }
    
    document.querySelectorAll('.confetti-piece').forEach(el => el.remove());
    document.querySelectorAll('.heart-float').forEach(el => el.remove());
    
    const finalMsg = document.getElementById('finalMessage');
    const finalBtns = document.getElementById('finalButtons');
    const celebration = document.getElementById('finalCelebration');
    const finalBtn = document.getElementById('finalBtn');
    
    finalMsg.innerHTML = '';
    finalBtns.style.display = 'none';
    celebration.innerHTML = '';
    finalBtn.textContent = '✨ Begin Finale';
    finalBtn.style.opacity = '1';
    finalBtn.disabled = false;
    window.finalStage = 0;
    
    const bgMusic = document.getElementById('musicPlayer');
    bgMusic.pause();
    bgMusic.currentTime = 0;
    
    const scratchCanvas = document.getElementById('scratchCanvas');
    if (scratchCanvas) {
      const ctx = scratchCanvas.getContext('2d');
      const w = scratchCanvas.width, h = scratchCanvas.height;
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, 'rgba(192,132,252,0.9)');
      gradient.addColorStop(1, 'rgba(249,168,212,0.9)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px Inter';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✨ Swipe 4 times ✨', w/2, h/2 - 20);
      ctx.font = '16px Inter';
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.fillText('💝 Swipes: 0/4 💕', w/2, h/2 + 30);
      for (let i = 0; i < 80; i++) {
        ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.4})`;
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 0, 2 * Math.PI);
        ctx.fill();
      }
      document.getElementById('scratchResult').textContent = '❤️ Scratch to reveal';
      window.scratchRevealed = false;
      window.scratchSwipeCount = 0;
    }
    
    document.getElementById('app').scrollTo({ left: 0, behavior: 'smooth' });
    createHeartBurst();
  }

  function initNavButtons() {
    const sections = document.querySelectorAll('.full-page');
    const app = document.getElementById('app');
    const nextBtn = document.getElementById('nextSectionBtn');
    const prevBtn = document.getElementById('prevSectionBtn');
    const restartBtn = document.getElementById('restartBtn');
    
    nextBtn.addEventListener('click', () => {
      if (!isUnlocked) {
        showFlashMessage();
        return;
      }
      const scrollLeft = app.scrollLeft;
      const sectionWidth = window.innerWidth;
      const nextIndex = Math.floor((scrollLeft + 10) / sectionWidth) + 1;
      if (nextIndex < sections.length) {
        app.scrollTo({ left: nextIndex * sectionWidth, behavior: 'smooth' });
      }
    });
    
    prevBtn.addEventListener('click', () => {
      if (!isUnlocked) {
        showFlashMessage();
        return;
      }
      const scrollLeft = app.scrollLeft;
      const sectionWidth = window.innerWidth;
      const prevIndex = Math.floor((scrollLeft - 10) / sectionWidth);
      if (prevIndex >= 0) {
        app.scrollTo({ left: prevIndex * sectionWidth, behavior: 'smooth' });
      }
    });
    
    restartBtn.addEventListener('click', restartApp);
    
    document.getElementById('enterBtn').addEventListener('click', () => {
      scrollToSection('password');
    });
  }

  function initPassword() {
    const input = document.getElementById('passInput');
    const btn = document.getElementById('passBtn');
    const msg = document.getElementById('passMsg');
    const correct = '2010';
    btn.addEventListener('click', () => {
      if (input.value === correct) {
        isUnlocked = true;
        msg.innerHTML = '❤️ unlocked! heart burst 💥';
        msg.style.color = '#f9a8d4';
        createHeartBurst();
        setTimeout(() => scrollToSection('compliments'), 800);
      } else {
        msg.innerHTML = '😅 wrong ... try again cutie';
        msg.style.color = '#ff8a8a';
        document.querySelector('#password .glass').classList.add('shake');
        setTimeout(() => document.querySelector('#password .glass').classList.remove('shake'), 500);
      }
    });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') btn.click(); });
  }

  function createHeartBurst() {
    for (let i = 0; i < 30; i++) {
      const heart = document.createElement('div');
      heart.className = 'heart-float';
      heart.innerHTML = '❤️';
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.top = Math.random() * 80 + 20 + '%';
      heart.style.fontSize = (1.2 + Math.random() * 2) + 'rem';
      heart.style.animationDuration = (1.5 + Math.random()) + 's';
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 3000);
    }
  }

  function initCompliments() {
    const compliments = ["You're the cutest person ever ❤️","You make my world brighter 🌸","My heart smiles because of you 😊","You're my favorite notification ❤️","Your laugh is my favorite sound 🎵","You're even more beautiful than the stars ✨","I fall for you every single day 🌹","You're my greatest adventure 🗺️","Your voice is my comfort zone 🫂","I love your soul so deeply 💫","You're the best thing that ever happened to me 🌈","Your smile heals everything 😍","You're my sunshine on cloudy days ☀️","I adore every little thing about you 💕","You're perfect just the way you are 🌺","My heart does a dance when I see you 💃","You're my favorite daydream 🌙","Your kindness inspires me 🌻","You're the queen of my heart 👑","I'm so lucky to have you 🍀","You're my forever Valentine 💌","Your eyes are like galaxies 🌌","You make everything better 🌟","I'm wrapped around your finger 💍","You're my happy place 🏝️","Your love is my strength 💪","You're a masterpiece 🎨","I love you more than coffee ☕","You're my dream come true 🌠","My world revolves around you 🌍","You're the sweetest soul 🍭","Your hugs are magical 🪄","I'm addicted to your love 💖","You're my angel 😇","You make life beautiful 🌷","I cherish every moment with you ⏳","You're my heart's desire ❤️‍🔥","Your love is my favorite song 🎶","You're my one and only ☝️","I love you to the moon and back 🌙","You're my everything 🥰","Your smile lights up my day 🌞","You're the best girlfriend ever 💯","My heart belongs to you 🔐","You're my forever love ♾️","I'm so proud of you 🌟","You're my inspiration 🦋","Your love is pure magic ✨","You're my safe harbor ⚓","I love you endlessly 🌊","You're my favorite person 🧡","Your touch is heaven 🕊️","You're my soulmate 💞","I'm crazy about you 🤪","You're my sunshine and rain 🌦️","Your love is my oxygen 🌬️","You're my everything bagel 🥯","I love you more than pizza 🍕","You're my lucky charm 🍀","Your heart is pure gold 🏅","You're my morning coffee ☕","I'm yours forever 💍","You're my favorite adventure 🧭","Your love is my guide 🌟","You're my star ⭐","I love your beautiful mind 🧠","You're my peace 🕊️","Your smile is contagious 😁","You're my queen 👸","I'm so grateful for you 🙏","You're my treasure 💎","Your love is my anchor ⚓","You're my rainbow 🌈","I love your quirks 🥴","You're my favorite hello 👋","Your love is my medicine 💊","You're my dream girl 💭","I'm head over heels 🤸","You're my world 🌏","Your love is my fire 🔥","You're my sweetheart 🍬","I love your voice 🎤","You're my happy ending 📖","Your love is my treasure chest 🗝️","You're my angel face 😇","I'm so in love with you 🥺","You're my favorite distraction 📱","Your love is my shelter 🏠","You're my moonlight 🌙","I love your laugh 🤣","You're my forever date 📅","Your love is my foundation 🧱","You're my sunshine ☀️","I'm yours completely 💖","You're my heart's home 🏡","Your love is my journey 🛤️","You're my beautiful flower 🌸","I love your soul 🕊️","You're my best friend 🤝","Your love is my adventure 🎢","You're my reason 💫","I love you today and always ❤️","You're my forever girl 💕","Your love is my everything 🌟"];
    let used = [];
    const display = document.getElementById('complimentDisplay');
    const btn = document.getElementById('complimentBtn');
    function getCompliment() {
      if (used.length === compliments.length) used = [];
      let available = compliments.filter(c => !used.includes(c));
      if (available.length === 0) { used = []; available = compliments; }
      const rand = available[Math.floor(Math.random() * available.length)];
      used.push(rand);
      return rand;
    }
    btn.addEventListener('click', () => {
      display.textContent = getCompliment();
      btn.style.transform = 'scale(0.92)';
      setTimeout(() => btn.style.transform = '', 200);
      for (let i = 0; i < 8; i++) {
        const h = document.createElement('div');
        h.className = 'heart-float';
        h.innerHTML = '❤️';
        h.style.left = (30 + Math.random() * 40) + '%';
        h.style.top = (40 + Math.random() * 30) + '%';
        h.style.fontSize = (1 + Math.random()) + 'rem';
        h.style.animationDuration = (1.2 + Math.random()) + 's';
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 2500);
      }
    });
    display.textContent = '✨ tap for a compliment';
  }

  function initWheel() {
    const canvas = document.getElementById('wheelCanvas');
    const ctx = canvas.getContext('2d');
    const spinBtn = document.getElementById('spinBtn');
    const result = document.getElementById('wheelResult');
    const resetBtn = document.getElementById('wheelReset');
    const addBtn = document.getElementById('wheelAdd');
    
    let rewards = ['100 Kisses 😘', 'Biggest Hug 🤗', 'Virtual Rose 🌹', 'Movie Date 🎬', 'Chocolate Treat 🍫', 'Secret Message 💌', 'Unlimited Love ❤️', 'Surprise Gift 🎁'];
    const defaultColors = ['#f9a8d4', '#c084fc', '#a78bfa', '#f472b6', '#e879b0', '#d4a0f0', '#f9a8d4', '#b794f4'];
    let currentAngle = 0, spinning = false;
    
    function drawWheel(angle) {
      const w = canvas.width, h = canvas.height, r = Math.min(w, h) / 2;
      const cx = w/2, cy = h/2;
      ctx.clearRect(0, 0, w, h);
      const slice = (2 * Math.PI) / rewards.length;
      rewards.forEach((reward, i) => {
        const start = angle + i * slice, end = start + slice;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, start, end); ctx.closePath();
        ctx.fillStyle = defaultColors[i % defaultColors.length]; ctx.fill();
        ctx.strokeStyle = '#1f1430'; ctx.lineWidth = 2; ctx.stroke();
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(start + slice/2);
        ctx.textAlign = 'center'; ctx.fillStyle = '#0b0710'; ctx.font = 'bold 12px Inter';
        ctx.fillText(reward.length > 10 ? reward.slice(0,8)+'..' : reward, r * 0.65, 6);
        ctx.restore();
      });
      ctx.beginPath(); ctx.arc(cx, cy, 14, 0, 2*Math.PI);
      ctx.fillStyle = '#f9a8d4'; ctx.fill(); 
      ctx.strokeStyle = '#0b0710'; ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2*Math.PI);
      ctx.strokeStyle = 'rgba(249,168,212,0.3)'; ctx.lineWidth = 4; ctx.stroke();
    }
    drawWheel(0);
    
    spinBtn.addEventListener('click', () => {
      if (spinning || rewards.length === 0) return;
      spinning = true; result.textContent = '🎡 spinning ...';
      const spins = 5 + Math.random() * 5, extra = Math.random() * 2 * Math.PI;
      const targetAngle = currentAngle + spins * 2 * Math.PI + extra;
      const start = performance.now(), duration = 4000, startAngle = currentAngle;
      
      function animate(now) {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const angle = startAngle + (targetAngle - startAngle) * eased;
        drawWheel(angle);
        if (t < 1) requestAnimationFrame(animate);
        else {
          currentAngle = targetAngle; spinning = false;
          const slice = (2 * Math.PI) / rewards.length;
          const normalized = ((targetAngle % (2*Math.PI)) + 2*Math.PI) % (2*Math.PI);
          const index = Math.floor(normalized / slice) % rewards.length;
          result.innerHTML = `🎉 ${rewards[index]}`;
          createConfetti(50);
          for (let i = 0; i < 30; i++) {
            setTimeout(() => createHeartBurst(), i * 100);
          }
        }
      }
      requestAnimationFrame(animate);
    });
    
    resetBtn.addEventListener('click', () => {
      rewards = ['100 Kisses 😘', 'Biggest Hug 🤗', 'Virtual Rose 🌹', 'Movie Date 🎬', 'Chocolate Treat 🍫', 'Secret Message 💌', 'Unlimited Love ❤️', 'Surprise Gift 🎁'];
      result.textContent = '🔄 Wheel reset!';
      drawWheel(currentAngle);
    });
    
    addBtn.addEventListener('click', () => {
      const newPrize = prompt('Enter new prize:');
      if (newPrize && newPrize.trim()) {
        rewards.push(newPrize.trim());
        drawWheel(currentAngle);
        result.textContent = `➕ Added: ${newPrize.trim()}`;
        createConfetti(20);
      }
    });
  }

  function initGift() {
    const box = document.getElementById('giftBox'), btn = document.getElementById('giftBtn'), msg = document.getElementById('giftMsg');
    const surprises = ['✨ A lifetime of love ❤️', '🌹 You are my rose', '💌 Secret: I love you endlessly', '🍫 Chocolate and kisses for you', '🎁 You are the best gift', '💖 My heart is yours forever'];
    btn.addEventListener('click', () => {
      box.style.transform = 'scale(1.2) rotate(10deg)';
      setTimeout(() => box.style.transform = 'scale(1) rotate(0)', 300);
      msg.textContent = surprises[Math.floor(Math.random() * surprises.length)];
      createConfetti(30); createHeartBurst();
      setTimeout(() => { box.textContent = '🎁'; }, 100);
    });
    box.addEventListener('click', () => btn.click());
  }

  function initLoveMeter() {
    const canvas = document.getElementById('loveMeterCanvas');
    const ctx = canvas.getContext('2d');
    const percentDisplay = document.getElementById('meterPercent');
    const msgDisplay = document.getElementById('meterMsg');
    const btn = document.getElementById('meterBtn');
    
    const w = canvas.width, h = canvas.height;
    const cx = w/2, cy = h/2;
    const radius = 85;
    let currentPercent = 0;
    let fillInterval = null;
    let isFilling = false;
    
    function drawMeter(percent) {
      ctx.clearRect(0, 0, w, h);
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.lineWidth = 12;
      ctx.stroke();
      const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      gradient.addColorStop(0, 'rgba(249,168,212,0.05)');
      gradient.addColorStop(1, 'rgba(192,132,252,0.02)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
      ctx.fill();
      const startAngle = -Math.PI / 2;
      const endAngle = startAngle + (percent / 100) * 2 * Math.PI;
      const fillGradient = ctx.createLinearGradient(0, 0, w, h);
      fillGradient.addColorStop(0, '#f9a8d4');
      fillGradient.addColorStop(0.5, '#c084fc');
      fillGradient.addColorStop(1, '#a78bfa');
      ctx.beginPath();
      ctx.arc(cx, cy, radius, startAngle, endAngle);
      ctx.strokeStyle = fillGradient;
      ctx.lineWidth = 12;
      ctx.lineCap = 'round';
      ctx.stroke();
      if (percent > 0) {
        ctx.beginPath();
        ctx.arc(cx, cy, radius - 2, startAngle, endAngle);
        ctx.strokeStyle = 'rgba(249,168,212,0.3)';
        ctx.lineWidth = 4;
        ctx.stroke();
        const tipAngle = endAngle;
        const tipX = cx + (radius - 6) * Math.cos(tipAngle);
        const tipY = cy + (radius - 6) * Math.sin(tipAngle);
        for (let i = 0; i < 8; i++) {
          const angle = tipAngle + (Math.random() - 0.5) * 0.8;
          const dist = 5 + Math.random() * 15;
          const x = tipX + dist * Math.cos(angle);
          const y = tipY + dist * Math.sin(angle);
          ctx.beginPath();
          ctx.arc(x, y, 1 + Math.random() * 2, 0, 2 * Math.PI);
          ctx.fillStyle = `rgba(249,168,212,${0.3 + Math.random() * 0.5})`;
          ctx.fill();
        }
      }
      const heartSize = 28;
      ctx.font = `${heartSize}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('❤️', cx, cy + 2);
    }
    
    function updateMeter(percent) {
      currentPercent = Math.min(100, Math.max(0, percent));
      drawMeter(currentPercent);
      percentDisplay.textContent = Math.round(currentPercent) + '%';
      if (currentPercent >= 100) {
        msgDisplay.innerHTML = '❤️ LOVE OVERFLOWING! ❤️';
        msgDisplay.style.color = '#f9a8d4';
        createConfetti(60);
        createHeartBurst();
        if (fillInterval) {
          clearInterval(fillInterval);
          fillInterval = null;
          isFilling = false;
        }
      } else {
        msgDisplay.textContent = '❤️ Keep holding... love is growing!';
      }
    }
    
    function startFilling() {
      if (isFilling || currentPercent >= 100) return;
      isFilling = true;
      msgDisplay.textContent = '❤️ Filling with love...';
      fillInterval = setInterval(() => {
        if (currentPercent < 100) {
          const increment = 0.8 + Math.random() * 1.2;
          updateMeter(currentPercent + increment);
        } else {
          clearInterval(fillInterval);
          fillInterval = null;
          isFilling = false;
        }
      }, 80);
    }
    
    function stopFilling() {
      if (fillInterval) {
        clearInterval(fillInterval);
        fillInterval = null;
        isFilling = false;
        if (currentPercent < 100) {
          msgDisplay.textContent = '❤️ Keep holding to fill completely!';
        }
      }
    }
    
    btn.addEventListener('mousedown', startFilling);
    btn.addEventListener('mouseup', stopFilling);
    btn.addEventListener('mouseleave', stopFilling);
    btn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      startFilling();
    });
    btn.addEventListener('touchend', (e) => {
      e.preventDefault();
      stopFilling();
    });
    btn.addEventListener('touchcancel', (e) => {
      e.preventDefault();
      stopFilling();
    });
    btn.addEventListener('dblclick', () => {
      stopFilling();
      updateMeter(0);
      msgDisplay.textContent = '❤️ Press and hold the heart to fill!';
      msgDisplay.style.color = '';
    });
    updateMeter(0);
  }

  function initMusicPlayer() {
    const audio = document.getElementById('musicPlayer');
    const playBtn = document.getElementById('mpPlay');
    const prevBtn = document.getElementById('mpPrev');
    const nextBtn = document.getElementById('mpNext');
    const shuffleBtn = document.getElementById('mpShuffle');
    const repeatBtn = document.getElementById('mpRepeat');
    const progress = document.getElementById('mpProgress');
    const volume = document.getElementById('mpVolume');
    const currentTime = document.getElementById('mpCurrentTime');
    const duration = document.getElementById('mpDuration');
    const title = document.getElementById('songTitle');
    const artist = document.getElementById('songArtist');
    const cdAnimation = document.getElementById('cdAnimation');
    const playlistItems = document.querySelectorAll('.playlist-item');
    
    const songs = [
      { title: 'Love Song 1', artist: '❤️ For You', src: 'assets/audio/1.mp3' },
      { title: 'Love Song 2', artist: '💕 My Heart', src: 'assets/audio/2.mp3' },
      { title: 'Love Song 3', artist: '✨ Forever', src: 'assets/audio/3.mp3' },
      { title: 'Love Song 4', artist: '🌹 Romance', src: 'assets/audio/4.mp3' },
      { title: 'Love Song 5', artist: '💖 Eternal', src: 'assets/audio/5.mp3' }
    ];
    
    let currentSong = 0;
    let isShuffle = false;
    let isRepeat = false;
    let isPlaying = false;
    
    function loadSong(index) {
      currentSong = index;
      audio.src = songs[index].src;
      title.textContent = songs[index].title;
      artist.textContent = songs[index].artist;
      audio.load();
      
      playlistItems.forEach((item, i) => {
        item.style.background = i === index ? 'rgba(249,168,212,0.2)' : 'rgba(255,255,255,0.05)';
      });
      
      if (isPlaying) {
        audio.play().catch(() => {});
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        cdAnimation.style.animationPlayState = 'running';
      }
    }
    
    function togglePlay() {
      if (audio.paused) {
        audio.play().catch(() => {});
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        cdAnimation.style.animationPlayState = 'running';
        isPlaying = true;
      } else {
        audio.pause();
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
        cdAnimation.style.animationPlayState = 'paused';
        isPlaying = false;
      }
    }
    
    function nextSong() {
      let nextIndex;
      if (isShuffle) {
        do {
          nextIndex = Math.floor(Math.random() * songs.length);
        } while (nextIndex === currentSong && songs.length > 1);
      } else {
        nextIndex = (currentSong + 1) % songs.length;
      }
      loadSong(nextIndex);
      if (isPlaying) {
        audio.play().catch(() => {});
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        cdAnimation.style.animationPlayState = 'running';
      }
    }
    
    function prevSong() {
      let prevIndex = (currentSong - 1 + songs.length) % songs.length;
      loadSong(prevIndex);
      if (isPlaying) {
        audio.play().catch(() => {});
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        cdAnimation.style.animationPlayState = 'running';
      }
    }
    
    playBtn.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', prevSong);
    nextBtn.addEventListener('click', nextSong);
    
    shuffleBtn.addEventListener('click', () => {
      isShuffle = !isShuffle;
      shuffleBtn.style.opacity = isShuffle ? '1' : '0.5';
      shuffleBtn.style.transform = isShuffle ? 'scale(1.1)' : 'scale(1)';
    });
    
    repeatBtn.addEventListener('click', () => {
      isRepeat = !isRepeat;
      repeatBtn.style.opacity = isRepeat ? '1' : '0.5';
      repeatBtn.style.transform = isRepeat ? 'scale(1.1)' : 'scale(1)';
    });
    
    playlistItems.forEach((item) => {
      item.addEventListener('click', function() {
        const index = parseInt(this.dataset.index);
        loadSong(index);
        isPlaying = true;
        audio.play().catch(() => {});
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        cdAnimation.style.animationPlayState = 'running';
      });
    });
    
    audio.addEventListener('timeupdate', () => {
      if (audio.duration) {
        const pct = (audio.currentTime / audio.duration) * 100;
        progress.value = pct;
        currentTime.textContent = formatTime(audio.currentTime);
        duration.textContent = formatTime(audio.duration);
      }
    });
    
    progress.addEventListener('input', () => {
      if (audio.duration) {
        audio.currentTime = (progress.value / 100) * audio.duration;
      }
    });
    
    volume.addEventListener('input', () => {
      audio.volume = volume.value;
    });
    
    audio.addEventListener('ended', () => {
      if (isRepeat) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } else {
        nextSong();
      }
    });
    
    audio.addEventListener('play', () => {
      isPlaying = true;
      playBtn.innerHTML = '<i class="fas fa-pause"></i>';
      cdAnimation.style.animationPlayState = 'running';
    });
    
    audio.addEventListener('pause', () => {
      isPlaying = false;
      playBtn.innerHTML = '<i class="fas fa-play"></i>';
      cdAnimation.style.animationPlayState = 'paused';
    });
    
    function formatTime(seconds) {
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
    
    loadSong(0);
    audio.volume = 0.5;
    volume.value = 0.5;
  }

  function initVideoPlayer() {
    const video = document.getElementById('customVideo');
    const playBtn = document.getElementById('vPlay');
    const pauseBtn = document.getElementById('vPause');
    const restartBtn = document.getElementById('vRestart');
    const fullscreenBtn = document.getElementById('vFullscreen');
    const progress = document.getElementById('vProgress');
    const volume = document.getElementById('vVolume');
    const currentTime = document.getElementById('vCurrentTime');
    const duration = document.getElementById('vDuration');
    const controls = document.getElementById('videoControls');
    const container = controls.parentElement;
    let controlsTimeout = null;
    let isPlaying = false;
    
    function togglePlay() {
      if (video.paused) {
        video.play().catch(() => {});
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        isPlaying = true;
      } else {
        video.pause();
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
        isPlaying = false;
      }
    }
    
    function toggleFullscreen() {
      if (!document.fullscreenElement) {
        if (container.requestFullscreen) {
          container.requestFullscreen();
        } else if (container.webkitRequestFullscreen) {
          container.webkitRequestFullscreen();
        }
        fullscreenBtn.innerHTML = '<i class="fas fa-compress"></i>';
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
        fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
      }
    }
    
    function showControls() {
      controls.style.opacity = '1';
      clearTimeout(controlsTimeout);
      if (isPlaying) {
        controlsTimeout = setTimeout(() => {
          controls.style.opacity = '0';
        }, 3000);
      }
    }
    
    playBtn.addEventListener('click', togglePlay);
    pauseBtn.addEventListener('click', () => {
      video.pause();
      playBtn.innerHTML = '<i class="fas fa-play"></i>';
      isPlaying = false;
    });
    restartBtn.addEventListener('click', () => {
      video.currentTime = 0;
      video.play().catch(() => {});
      playBtn.innerHTML = '<i class="fas fa-pause"></i>';
      isPlaying = true;
    });
    fullscreenBtn.addEventListener('click', toggleFullscreen);
    
    container.addEventListener('mouseenter', showControls);
    container.addEventListener('mousemove', showControls);
    container.addEventListener('mouseleave', () => {
      if (isPlaying) {
        controls.style.opacity = '0';
      }
    });
    
    container.addEventListener('click', (e) => {
      if (e.target === video || e.target === container) {
        togglePlay();
      }
    });
    
    video.addEventListener('timeupdate', () => {
      if (video.duration) {
        const pct = (video.currentTime / video.duration) * 100;
        progress.value = pct;
        currentTime.textContent = formatTime(video.currentTime);
        duration.textContent = formatTime(video.duration);
      }
    });
    
    progress.addEventListener('input', () => {
      if (video.duration) {
        video.currentTime = (progress.value / 100) * video.duration;
      }
    });
    
    volume.addEventListener('input', () => {
      video.volume = volume.value;
    });
    
    video.addEventListener('play', () => {
      isPlaying = true;
      playBtn.innerHTML = '<i class="fas fa-pause"></i>';
      showControls();
    });
    
    video.addEventListener('pause', () => {
      isPlaying = false;
      playBtn.innerHTML = '<i class="fas fa-play"></i>';
      controls.style.opacity = '1';
    });
    
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement) {
        fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
      }
    });
    
    function formatTime(seconds) {
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
    
    video.volume = 0.5;
    volume.value = 0.5;
    
    setTimeout(showControls, 500);
  }

  function initLetters() {
    const letters = [
      { from: "Your Love ❤️", date: "June 29, 2026", content: "From the moment I met you, I knew you were special. Every day with you is a blessing. You make my world brighter just by being in it. I fall for you more and more each day. You are my sunshine, my moon, and all my stars. I love you endlessly. Forever yours, Your Valentine 💕" },
      { from: "Your Heart 💖", date: "July 1, 2026", content: "My dearest, I wanted to write you this letter to tell you how much you mean to me. Your smile lights up my darkest days, and your laugh is music to my soul. Every moment spent with you is a treasure I'll always hold dear. You are my everything, my reason to smile. Love you to the moon and back 🌙" },
      { from: "Your Love 🌹", date: "July 5, 2026", content: "To my sweetheart, I think about you every single moment. You're the first thought in my morning and the last in my night. Your love fills my heart with joy and warmth. I cherish every memory we've created and can't wait to make many more. You are my dream come true. With all my love, Your Forever 💫" },
      { from: "Your Soulmate 💞", date: "July 10, 2026", content: "My love, I never knew what true love felt like until I met you. You complete me in ways I never thought possible. Your kindness, your warmth, your beautiful soul - everything about you is perfect. I promise to love you, cherish you, and stand by you through every storm. You are my home. Eternally yours, Your One and Only ✨" },
      { from: "Your Star ⭐", date: "July 15, 2026", content: "Dearest one, I'm writing this with a heart full of love for you. You are the most amazing person I've ever known. Your strength inspires me, your compassion moves me, and your love heals me. I want to spend forever making you smile and showing you how much you're loved. You deserve all the happiness in the world. Love always, Your Admirer 🌟" },
      { from: "Your Dream 💭", date: "July 20, 2026", content: "My precious love, every day I wake up grateful to have you in my life. You make everything better - the good days more beautiful and the hard days more bearable. Your love is my sanctuary, your arms are my safe place. I fall deeper in love with you with every passing moment. You are my greatest adventure. Forever yours, Your Beloved 💕" },
      { from: "Your Sunshine ☀️", date: "July 25, 2026", content: "To the light of my life, you bring so much joy and warmth into my world. Your presence makes everything feel right, and your love gives me strength. I want to spend my days making you happy and my nights dreaming of you. You are the best thing that ever happened to me. I love you more than words can say. Yours always, Your Sunshine 🌻" },
      { from: "Your Forever ♾️", date: "July 30, 2026", content: "My darling, as I write this letter, my heart overflows with love for you. You are my everything - my best friend, my soulmate, my forever love. I promise to always be by your side, to support you, to cherish you, and to love you with all my heart. Our journey together is just beginning, and I can't wait to spend the rest of my life with you. All my love, Your Forever ❤️" },
      { from: "Your Angel 😇", date: "August 1, 2026", content: "Happy Girlfriend's Day my love! You are truly an angel sent from heaven. Your love has transformed my life in the most beautiful way. I wake up each day grateful for your presence in my life. You are my happiness, my peace, my everything. I promise to love you today, tomorrow, and always. You deserve the world, and I'll spend forever trying to give it to you. Love you endlessly, Your Angel 🕊️" },
      { from: "Your Everything 💖", date: "August 1, 2026", content: "My dearest love, on this special day, I want you to know that you are my everything. My heart beats only for you. Every smile you give me is precious, every moment with you is magical. You are the most beautiful person inside and out. Thank you for choosing me, for loving me, for being my partner in this beautiful journey called life. I promise to love you forever and always. With all my heart, Your Everything 🌹" }
    ];
    let index = 0;
    const display = document.getElementById('letterText');
    const envelope = document.getElementById('envelopeIcon');
    const counter = document.getElementById('letterCounter');
    const prevBtn = document.getElementById('prevLetter');
    const nextBtn = document.getElementById('nextLetter');
    const closeBtn = document.getElementById('closeLetter');
    let open = false;
    let currentLetter = null;

    function showLetter(i) {
      currentLetter = letters[i];
      display.innerHTML = `
        <div class="letter-content">
          <div class="letter-header">
            <span>✉️ From: ${currentLetter.from}</span>
            <span>📅 ${currentLetter.date}</span>
          </div>
          <div class="letter-body">
            "${currentLetter.content}"
          </div>
          <div class="letter-footer">
            💌 With love, ${currentLetter.from.split(' ')[0]}
          </div>
        </div>
      `;
      counter.textContent = `${i+1} / ${letters.length}`;
      envelope.innerHTML = '<i class="fas fa-envelope-open" style="color:#f9a8d4; font-size:2.5rem;"></i>';
      open = true;
    }
    envelope.addEventListener('click', () => { if (!open) showLetter(index); });
    prevBtn.addEventListener('click', () => { index = (index - 1 + letters.length) % letters.length; showLetter(index); });
    nextBtn.addEventListener('click', () => { index = (index + 1) % letters.length; showLetter(index); });
    closeBtn.addEventListener('click', () => { display.innerHTML = '❤️ Click the envelope to open a love letter 💌'; envelope.innerHTML = '<i class="fas fa-envelope" style="color:#f9a8d4; font-size:2.5rem;"></i>'; open = false; });
    setTimeout(() => showLetter(0), 300);
  }

  function initCounter() {
    const startDate = new Date('2026-06-29T00:00:00');
    function update() {
      const now = new Date();
      const diff = now - startDate;
      const seconds = Math.floor(diff / 1000);
      const minutes = Math.floor(seconds / 60);
      const hours = Math.floor(minutes / 60);
      const days = Math.floor(hours / 24);
      const months = Math.floor(days / 30.44);
      const years = Math.floor(months / 12);
      document.getElementById('cYears').textContent = years;
      document.getElementById('cMonths').textContent = months % 12;
      document.getElementById('cDays').textContent = days % 30;
      document.getElementById('cHours').textContent = hours % 24;
      document.getElementById('cMinutes').textContent = minutes % 60;
      document.getElementById('cSeconds').textContent = seconds % 60;
      const nextAnniv = new Date(2027, 5, 29);
      const annivDiff = nextAnniv - now;
      document.getElementById('annivDays').textContent = Math.max(0, Math.floor(annivDiff / (1000*60*60*24)));
    }
    update();
    setInterval(update, 1000);
  }

  function initDistanceMap() {
    const map = L.map('map').setView([12.9716, 77.5946], 8);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { 
      attribution: '© OpenStreetMap',
      maxZoom: 19
    }).addTo(map);
    const bangalore = [12.9716, 77.5946];
    const srinivaspur = [13.3333, 78.2167];
    const heartIcon = L.divIcon({
      html: '❤️',
      iconSize: [30, 30],
      className: 'heart-marker'
    });
    L.marker(bangalore).addTo(map).bindPopup('📍 Bangalore');
    L.marker(srinivaspur, {icon: heartIcon}).addTo(map).bindPopup('📍 Srinivaspur ❤️').openPopup();
    const polyline = L.polyline([bangalore, srinivaspur], { 
      color: '#f9a8d4', 
      weight: 4, 
      dashArray: '10, 10',
      opacity: 0.8
    }).addTo(map);
    let offset = 0;
    setInterval(() => {
      offset = (offset + 0.5) % 20;
      polyline.setStyle({ dashOffset: -offset });
    }, 100);
    function haversine(lat1, lon1, lat2, lon2) {
      const R = 6371; 
      const dLat = (lat2-lat1)*Math.PI/180; 
      const dLon = (lon2-lon1)*Math.PI/180;
      const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
      return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    }
    const dist = haversine(12.9716, 77.5946, 13.3333, 78.2167);
    document.getElementById('distInfo').textContent = `❤️ ~${Math.round(dist)} km apart`;
    setTimeout(() => map.invalidateSize(), 300);
  }

  function initGames() {
    const area = document.getElementById('gameArea');
    document.getElementById('gameHeart').addEventListener('click', () => {
      area.innerHTML = `<p>❤️ Catch the Hearts! Score: <span id="heartScore">0</span> Time: <span id="heartTimer">10</span>s</p><div id="heartZone" style="height:80px;position:relative;background:rgba(255,255,255,0.05);border-radius:20px;margin-top:0.5rem;"></div>`;
      let score = 0, time = 10;
      const timer = setInterval(() => { 
        time--; 
        document.getElementById('heartTimer').textContent = time; 
        if (time<=0) { 
          clearInterval(timer); 
          clearInterval(fall); 
          area.innerHTML += '<p>😘 +1000 Kisses!</p>'; 
          createConfetti(50);
        } 
      }, 1000);
      const fall = setInterval(() => {
        const h = document.createElement('div');
        h.textContent = '❤️';
        h.style.position = 'absolute'; 
        h.style.left = Math.random()*80+10+'%'; 
        h.style.top = '-10px';
        h.style.fontSize = '1.5rem'; 
        h.style.cursor = 'pointer';
        h.style.transition = 'none';
        h.addEventListener('click', () => { 
          score++; 
          document.getElementById('heartScore').textContent = score; 
          h.remove(); 
          createConfetti(5);
        });
        document.getElementById('heartZone').appendChild(h);
        const fallAnim = setInterval(() => {
          let top = parseInt(h.style.top || 0);
          if (top > 70) { 
            clearInterval(fallAnim); 
            h.remove(); 
          }
          else { 
            h.style.top = (top + 2) + 'px'; 
          }
        }, 50);
      }, 800);
    });
    document.getElementById('gameBalloon').addEventListener('click', () => {
      area.innerHTML = `<p>🎈 Pop Balloons! Score: <span id="balloonScore">0</span> Time: <span id="balloonTimer">8</span>s</p><div id="balloonZone" style="height:80px;position:relative;background:rgba(255,255,255,0.05);border-radius:20px;margin-top:0.5rem;"></div>`;
      let score = 0, time = 8;
      const timer = setInterval(() => { 
        time--; 
        document.getElementById('balloonTimer').textContent = time; 
        if (time<=0) { 
          clearInterval(timer); 
          clearInterval(fall); 
          area.innerHTML += '<p>🤗 Biggest Virtual Hug!</p>'; 
          createConfetti(50);
        } 
      }, 1000);
      const fall = setInterval(() => {
        const b = document.createElement('div');
        b.textContent = ['🎈','🎈','🎈'][Math.floor(Math.random()*3)];
        b.style.position = 'absolute'; 
        b.style.left = Math.random()*80+10+'%'; 
        b.style.top = '-10px';
        b.style.fontSize = '1.8rem'; 
        b.style.cursor = 'pointer';
        b.style.transition = 'none';
        b.addEventListener('click', () => { 
          score++; 
          document.getElementById('balloonScore').textContent = score; 
          b.remove(); 
          createConfetti(10);
          createHeartBurst();
        });
        document.getElementById('balloonZone').appendChild(b);
        const fallAnim = setInterval(() => {
          let top = parseInt(b.style.top || 0);
          if (top > 70) { 
            clearInterval(fallAnim); 
            b.remove(); 
          }
          else { 
            b.style.top = (top + 2) + 'px'; 
          }
        }, 50);
      }, 700);
    });
    document.getElementById('gameBox').addEventListener('click', () => {
      const boxes = ['🎁','🎁','🎁','🎁','🎁','🎁','🎁','🎁','❤️'];
      const shuffled = boxes.sort(() => Math.random() - 0.5);
      let html = '<p>🌹 Find the hidden heart!</p><div style="display:flex;flex-wrap:wrap;gap:0.5rem;justify-content:center;">';
      shuffled.forEach((item) => {
        html += `<div class="boxItem" data-val="${item}" style="font-size:2.5rem;cursor:pointer;padding:0.2rem;background:rgba(255,255,255,0.05);border-radius:10px;width:60px;text-align:center;transition:0.3s;">🎁</div>`;
      });
      html += '</div>';
      area.innerHTML = html;
      document.querySelectorAll('.boxItem').forEach(el => {
        el.addEventListener('click', function() {
          this.textContent = this.dataset.val;
          this.style.transform = 'scale(1.1)';
          setTimeout(() => this.style.transform = 'scale(1)', 200);
          if (this.dataset.val === '❤️') {
            area.innerHTML += '<p style="margin-top:0.5rem;font-size:1.2rem;">💌 Secret Love Message: You are my everything ❤️</p>';
            createConfetti(40); 
            createHeartBurst();
          }
        });
      });
    });
  }

  function initCoupons() {
    document.querySelectorAll('.redeemBtn').forEach(btn => {
      btn.addEventListener('click', function() {
        this.textContent = '✅ Redeemed';
        this.disabled = true;
        createConfetti(15);
      });
    });
  }

  function initReasons() {
    const reasons = [
      "Because your smile makes every bad day disappear 🥺",
      "Because your laugh is my favourite sound 🎵",
      "Because you believe in me when I don't 🌟",
      "Because you're the most beautiful person inside and out 🌸",
      "Because you make me want to be a better man 💪",
      "Because your hugs heal everything 🤗",
      "Because you're my best friend 🤝",
      "Because you light up my world ✨",
      "Because you're my peace 🕊️",
      "Because you're my home 🏡",
      "Because you make every moment special 💕",
      "Because your love gives me strength 🌈",
      "Because you understand me like no one else 💫",
      "Because your kindness touches my soul 🌺",
      "Because you're my dream come true 🌠"
    ];
    const fullReasons = [];
    for (let i = 0; i < 150; i++) {
      fullReasons.push(`${reasons[i % reasons.length]} ❤️ #${i+1}`);
    }
    let idx = 0;
    const display = document.getElementById('reasonDisplay');
    const counter = document.getElementById('reasonCounter');
    function showReason(i) {
      display.textContent = fullReasons[i % fullReasons.length];
      counter.textContent = `${(i % fullReasons.length)+1} / ${fullReasons.length}`;
      display.style.opacity = '0';
      setTimeout(() => {
        display.style.opacity = '1';
      }, 200);
    }
    document.getElementById('prevReason').addEventListener('click', () => { idx = (idx - 1 + fullReasons.length) % fullReasons.length; showReason(idx); });
    document.getElementById('nextReason').addEventListener('click', () => { idx = (idx + 1) % fullReasons.length; showReason(idx); });
    document.getElementById('randomReason').addEventListener('click', () => { idx = Math.floor(Math.random() * fullReasons.length); showReason(idx); });
    showReason(0);
  }

  window.scratchFireworksInterval = null;
  window.scratchRevealed = false;
  window.scratchSwipeCount = 0;

  function initScratch() {
    const canvas = document.getElementById('scratchCanvas');
    const ctx = canvas.getContext('2d');
    const result = document.getElementById('scratchResult');
    const w = canvas.width, h = canvas.height;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = 'assets/image/mine.jpg';
    let imageLoaded = false;
    let isDragging = false;
    let lastX = 0, lastY = 0;
    
    img.onload = function() {
      imageLoaded = true;
      drawScratchCard();
    };
    img.onerror = function() {
      ctx.fillStyle = '#1a0f1f';
      ctx.fillRect(0, 0, w, h);
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, '#f9a8d4');
      gradient.addColorStop(1, '#c084fc');
      ctx.fillStyle = gradient;
      ctx.font = 'bold 28px Inter';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('❤️ I Love You ❤️', w/2, h/2);
      ctx.font = '16px Inter';
      ctx.fillStyle = '#ffffff';
      ctx.fillText('✨ Forever & Always ✨', w/2, h/2 + 40);
      drawOverlay();
    };
    
    function drawScratchCard() {
      if (imageLoaded) {
        ctx.drawImage(img, 0, 0, w, h);
      } else {
        ctx.fillStyle = '#1a0f1f';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#f9a8d4';
        ctx.font = 'bold 24px Inter';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('❤️ Loading...', w/2, h/2);
      }
      drawOverlay();
    }
    
    function drawOverlay() {
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, 'rgba(192,132,252,0.9)');
      gradient.addColorStop(1, 'rgba(249,168,212,0.9)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px Inter';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const remaining = 4 - window.scratchSwipeCount;
      ctx.fillText(`✨ ${remaining} swipes left ✨`, w/2, h/2 - 20);
      ctx.font = '16px Inter';
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.fillText(`💝 Swipes: ${window.scratchSwipeCount}/4 💕`, w/2, h/2 + 30);
      for (let i = 0; i < 80; i++) {
        ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.4})`;
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
    
    function revealImage() {
      window.scratchRevealed = true;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
      if (imageLoaded) {
        ctx.drawImage(img, 0, 0, w, h);
      } else {
        ctx.fillStyle = '#1a0f1f';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#f9a8d4';
        ctx.font = 'bold 24px Inter';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('❤️ I Love You ❤️', w/2, h/2);
      }
      result.textContent = '💖 Revealed! Happy Girlfriend\'s Day!';
      createConfetti(50);
      createHeartBurst();
      if (window.scratchFireworksInterval) {
        clearInterval(window.scratchFireworksInterval);
        window.scratchFireworksInterval = null;
      }
    }
    
    function handleSwipe(x, y) {
      if (window.scratchRevealed) return;
      if (lastX !== 0 || lastY !== 0) {
        const dist = Math.sqrt(Math.pow(x - lastX, 2) + Math.pow(y - lastY, 2));
        if (dist > 30) {
          window.scratchSwipeCount++;
          lastX = x;
          lastY = y;
          const gradient = ctx.createLinearGradient(0, 0, w, h);
          gradient.addColorStop(0, 'rgba(192,132,252,0.9)');
          gradient.addColorStop(1, 'rgba(249,168,212,0.9)');
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 24px Inter';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const remaining = 4 - window.scratchSwipeCount;
          ctx.fillText(`✨ ${remaining} swipes left ✨`, w/2, h/2 - 20);
          ctx.font = '16px Inter';
          ctx.fillStyle = 'rgba(255,255,255,0.7)';
          ctx.fillText(`💝 Swipes: ${window.scratchSwipeCount}/4 💕`, w/2, h/2 + 30);
          createConfetti(10);
          if (window.scratchSwipeCount >= 4) {
            revealImage();
          }
        }
      } else {
        lastX = x;
        lastY = y;
      }
    }
    
    canvas.addEventListener('mousedown', (e) => { 
      if (window.scratchRevealed) return;
      isDragging = true; 
      const rect = canvas.getBoundingClientRect(); 
      lastX = (e.clientX - rect.left) * (w/rect.width);
      lastY = (e.clientY - rect.top) * (h/rect.height);
    });
    canvas.addEventListener('mousemove', (e) => { 
      if (!isDragging || window.scratchRevealed) return; 
      const rect = canvas.getBoundingClientRect(); 
      const x = (e.clientX - rect.left) * (w/rect.width);
      const y = (e.clientY - rect.top) * (h/rect.height);
      handleSwipe(x, y);
    });
    canvas.addEventListener('mouseup', () => { isDragging = false; lastX = 0; lastY = 0; });
    canvas.addEventListener('mouseleave', () => { isDragging = false; lastX = 0; lastY = 0; });
    canvas.addEventListener('touchstart', (e) => { 
      e.preventDefault(); 
      if (window.scratchRevealed) return;
      const rect = canvas.getBoundingClientRect(); 
      const touch = e.touches[0];
      lastX = (touch.clientX - rect.left) * (w/rect.width);
      lastY = (touch.clientY - rect.top) * (h/rect.height);
    });
    canvas.addEventListener('touchmove', (e) => { 
      e.preventDefault(); 
      if (window.scratchRevealed) return;
      const rect = canvas.getBoundingClientRect(); 
      const touch = e.touches[0];
      const x = (touch.clientX - rect.left) * (w/rect.width);
      const y = (touch.clientY - rect.top) * (h/rect.height);
      handleSwipe(x, y);
    });
    canvas.addEventListener('touchend', () => { isDragging = false; lastX = 0; lastY = 0; });
    drawScratchCard();
  }

  window.finalStage = 0;
  window.finalFireworksInterval = null;

  function initFinal() {
    const btn = document.getElementById('finalBtn');
    const msg = document.getElementById('finalMessage');
    const finalBtns = document.getElementById('finalButtons');
    const celebration = document.getElementById('finalCelebration');
    const yesBtn = document.getElementById('finalYes');
    const alwaysBtn = document.getElementById('finalAlways');

    btn.addEventListener('click', () => {
      if (window.finalStage === 0) {
        msg.innerHTML = '✨ Scene 1: The stars align ... 🌟';
        setTimeout(() => {
          msg.innerHTML = '🎆 Scene 2: Fireworks, hearts, and roses ... 🌹❤️';
          if (window.finalFireworksInterval) {
            clearInterval(window.finalFireworksInterval);
            window.finalFireworksInterval = null;
          }
          createFireworks(); 
          createConfetti(80); 
          createHeartBurst();
        }, 1200);
        setTimeout(() => {
          msg.innerHTML = '📸 Scene 3: A slideshow of our memories ... 💕';
          createConfetti(40);
        }, 2800);
        setTimeout(() => {
          msg.innerHTML = '💌 Scene 4: Animated love letter ... <br><span style="font-size:1.8rem;">Happy Girlfriend\'s Day ❤️</span><br>Thank you for choosing me 🥺<br>I promise to love you forever 💕';
          createHeartBurst();
        }, 4200);
        setTimeout(() => {
          msg.innerHTML = '❤️ Scene 5: A huge glowing heart ... <br><span style="font-size:3rem;color:#f9a8d4;">❤️ I LOVE YOU ❤️</span>';
          finalBtns.style.display = 'flex';
          window.finalStage = 1;
        }, 6000);
      }
    });

    function celebrate() {
      celebration.innerHTML = '🎆 Forever Begins Here ❤️ 🎆';
      if (window.scratchFireworksInterval) {
        clearInterval(window.scratchFireworksInterval);
        window.scratchFireworksInterval = null;
      }
      createFireworks(); 
      createConfetti(150); 
      createHeartBurst();
      if (window.finalFireworksInterval) {
        clearInterval(window.finalFireworksInterval);
      }
      window.finalFireworksInterval = setInterval(() => {
        createFireworks();
        createConfetti(30);
      }, 2000);
      const bgMusic = document.getElementById('musicPlayer');
      bgMusic.volume = 0.3;
      bgMusic.play().catch(()=>{});
      
      document.getElementById('nextSectionBtn').style.display = 'none';
      document.getElementById('restartBtn').style.display = 'inline-flex';
    }
    yesBtn.addEventListener('click', celebrate);
    alwaysBtn.addEventListener('click', celebrate);
  }

  function createConfetti(count = 40) {
    const colors = ['#f9a8d4', '#c084fc', '#ff6b9d', '#a78bfa', '#f472b6', '#ffb3c6'];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.left = Math.random() * 100 + 'vw';
      el.style.top = '-10px';
      el.style.width = (6 + Math.random() * 8) + 'px';
      el.style.height = (6 + Math.random() * 8) + 'px';
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      el.style.animation = `confettiFall ${2 + Math.random() * 2}s linear forwards`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }
    if (!document.getElementById('confettiStyle')) {
      const style = document.createElement('style');
      style.id = 'confettiStyle';
      style.textContent = `@keyframes confettiFall { 0% { transform: translateY(0) rotate(0deg); opacity: 1; } 100% { transform: translateY(100vh) rotate(720deg); opacity: 0; } }`;
      document.head.appendChild(style);
    }
  }

  function createFireworks() {
    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        const x = 20 + Math.random() * 60, y = 20 + Math.random() * 60;
        for (let j = 0; j < 20; j++) {
          const el = document.createElement('div');
          el.className = 'confetti-piece';
          el.style.left = x + 'vw'; 
          el.style.top = y + 'vh';
          const angle = Math.random() * 2 * Math.PI, dist = 80 + Math.random() * 120;
          el.style.width = (4 + Math.random() * 6) + 'px'; 
          el.style.height = (4 + Math.random() * 6) + 'px';
          el.style.background = ['#f9a8d4','#c084fc','#ff6b9d','#a78bfa','#f472b6','#ffb3c6','#fff'][Math.floor(Math.random() * 7)];
          el.style.borderRadius = '50%';
          el.style.animation = `fireworkBurst 1.2s ease-out forwards`;
          el.style.setProperty('--dx', Math.cos(angle)*dist + 'px');
          el.style.setProperty('--dy', Math.sin(angle)*dist + 'px');
          document.body.appendChild(el);
          setTimeout(() => el.remove(), 1500);
        }
      }, i * 300);
    }
    if (!document.getElementById('fireworkStyle')) {
      const style = document.createElement('style');
      style.id = 'fireworkStyle';
      style.textContent = `@keyframes fireworkBurst { 0% { transform: translate(0,0) scale(1); opacity: 1; } 100% { transform: translate(var(--dx), var(--dy)) scale(0); opacity: 0; } }`;
      document.head.appendChild(style);
    }
  }
});// script.js
document.addEventListener('DOMContentLoaded', function() {
  let isUnlocked = false;
  
  setTimeout(() => {
    document.getElementById('loading-screen').classList.add('hide');
    document.getElementById('app').style.display = 'block';
    AOS.init({ duration: 800, once: false, mirror: true });
    initParticles();
    initTyped();
    initNavButtons();
    initPassword();
    initCompliments();
    initWheel();
    initGift();
    initLoveMeter();
    initMusicPlayer();
    initLetters();
    initVideoPlayer();
    initCounter();
    initDistanceMap();
    initGames();
    initCoupons();
    initReasons();
    initScratch();
    initFinal();
    document.querySelectorAll('.full-page .glass').forEach(el => { el.style.opacity = '1'; el.style.visibility = 'visible'; });
  }, 1800);

  function initParticles() {
    tsParticles.load('welcome', {
      fullScreen: { enable: false, zIndex: -1 },
      particles: {
        number: { value: 40 },
        color: { value: ['#f9a8d4', '#c084fc', '#ffb3c6'] },
        shape: { type: 'heart' },
        opacity: { value: 0.6, random: true },
        size: { value: 12, random: true },
        move: { enable: true, speed: 1.8, direction: 'bottom', random: true, outModes: 'out' }
      },
      background: { color: 'transparent' }
    });
  }

  function initTyped() {
    new Typed('#typewriter', {
      strings: ['you are my world 🌸', 'my heart beats for you ❤️', 'happy girlfriend\'s day ✨'],
      typeSpeed: 60, backSpeed: 30, loop: true, showCursor: true
    });
  }

  function scrollToSection(targetId) {
    const target = document.getElementById(targetId);
    if (target) { 
      target.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' }); 
      setTimeout(() => AOS.refresh(), 300); 
    }
  }

  function showFlashMessage() {
    const flash = document.getElementById('flashMessage');
    flash.style.display = 'block';
    setTimeout(() => {
      flash.style.display = 'none';
    }, 3000);
  }

  function restartApp() {
    isUnlocked = false;
    document.getElementById('passInput').value = '';
    document.getElementById('passMsg').innerHTML = '';
    document.getElementById('passMsg').style.color = '';
    document.getElementById('nextSectionBtn').style.display = 'inline-flex';
    document.getElementById('restartBtn').style.display = 'none';
    
    if (window.finalFireworksInterval) {
      clearInterval(window.finalFireworksInterval);
      window.finalFireworksInterval = null;
    }
    if (window.scratchFireworksInterval) {
      clearInterval(window.scratchFireworksInterval);
      window.scratchFireworksInterval = null;
    }
    
    document.querySelectorAll('.confetti-piece').forEach(el => el.remove());
    document.querySelectorAll('.heart-float').forEach(el => el.remove());
    
    const finalMsg = document.getElementById('finalMessage');
    const finalBtns = document.getElementById('finalButtons');
    const celebration = document.getElementById('finalCelebration');
    const finalBtn = document.getElementById('finalBtn');
    
    finalMsg.innerHTML = '';
    finalBtns.style.display = 'none';
    celebration.innerHTML = '';
    finalBtn.textContent = '✨ Begin Finale';
    finalBtn.style.opacity = '1';
    finalBtn.disabled = false;
    window.finalStage = 0;
    
    const bgMusic = document.getElementById('musicPlayer');
    bgMusic.pause();
    bgMusic.currentTime = 0;
    
    const scratchCanvas = document.getElementById('scratchCanvas');
    if (scratchCanvas) {
      const ctx = scratchCanvas.getContext('2d');
      const w = scratchCanvas.width, h = scratchCanvas.height;
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, 'rgba(192,132,252,0.9)');
      gradient.addColorStop(1, 'rgba(249,168,212,0.9)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px Inter';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✨ Swipe 4 times ✨', w/2, h/2 - 20);
      ctx.font = '16px Inter';
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.fillText('💝 Swipes: 0/4 💕', w/2, h/2 + 30);
      for (let i = 0; i < 80; i++) {
        ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.4})`;
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 0, 2 * Math.PI);
        ctx.fill();
      }
      document.getElementById('scratchResult').textContent = '❤️ Scratch to reveal';
      window.scratchRevealed = false;
      window.scratchSwipeCount = 0;
    }
    
    document.getElementById('app').scrollTo({ left: 0, behavior: 'smooth' });
    createHeartBurst();
  }

  function initNavButtons() {
    const sections = document.querySelectorAll('.full-page');
    const app = document.getElementById('app');
    const nextBtn = document.getElementById('nextSectionBtn');
    const prevBtn = document.getElementById('prevSectionBtn');
    const restartBtn = document.getElementById('restartBtn');
    
    nextBtn.addEventListener('click', () => {
      if (!isUnlocked) {
        showFlashMessage();
        return;
      }
      const scrollLeft = app.scrollLeft;
      const sectionWidth = window.innerWidth;
      const nextIndex = Math.floor((scrollLeft + 10) / sectionWidth) + 1;
      if (nextIndex < sections.length) {
        app.scrollTo({ left: nextIndex * sectionWidth, behavior: 'smooth' });
      }
    });
    
    prevBtn.addEventListener('click', () => {
      if (!isUnlocked) {
        showFlashMessage();
        return;
      }
      const scrollLeft = app.scrollLeft;
      const sectionWidth = window.innerWidth;
      const prevIndex = Math.floor((scrollLeft - 10) / sectionWidth);
      if (prevIndex >= 0) {
        app.scrollTo({ left: prevIndex * sectionWidth, behavior: 'smooth' });
      }
    });
    
    restartBtn.addEventListener('click', restartApp);
    
    document.getElementById('enterBtn').addEventListener('click', () => {
      scrollToSection('password');
    });
  }

  function initPassword() {
    const input = document.getElementById('passInput');
    const btn = document.getElementById('passBtn');
    const msg = document.getElementById('passMsg');
    const correct = '2010';
    btn.addEventListener('click', () => {
      if (input.value === correct) {
        isUnlocked = true;
        msg.innerHTML = '❤️ unlocked! heart burst 💥';
        msg.style.color = '#f9a8d4';
        createHeartBurst();
        setTimeout(() => scrollToSection('compliments'), 800);
      } else {
        msg.innerHTML = '😅 wrong ... try again cutie';
        msg.style.color = '#ff8a8a';
        document.querySelector('#password .glass').classList.add('shake');
        setTimeout(() => document.querySelector('#password .glass').classList.remove('shake'), 500);
      }
    });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') btn.click(); });
  }

  function createHeartBurst() {
    for (let i = 0; i < 30; i++) {
      const heart = document.createElement('div');
      heart.className = 'heart-float';
      heart.innerHTML = '❤️';
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.top = Math.random() * 80 + 20 + '%';
      heart.style.fontSize = (1.2 + Math.random() * 2) + 'rem';
      heart.style.animationDuration = (1.5 + Math.random()) + 's';
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 3000);
    }
  }

  function initCompliments() {
    const compliments = ["You're the cutest person ever ❤️","You make my world brighter 🌸","My heart smiles because of you 😊","You're my favorite notification ❤️","Your laugh is my favorite sound 🎵","You're even more beautiful than the stars ✨","I fall for you every single day 🌹","You're my greatest adventure 🗺️","Your voice is my comfort zone 🫂","I love your soul so deeply 💫","You're the best thing that ever happened to me 🌈","Your smile heals everything 😍","You're my sunshine on cloudy days ☀️","I adore every little thing about you 💕","You're perfect just the way you are 🌺","My heart does a dance when I see you 💃","You're my favorite daydream 🌙","Your kindness inspires me 🌻","You're the queen of my heart 👑","I'm so lucky to have you 🍀","You're my forever Valentine 💌","Your eyes are like galaxies 🌌","You make everything better 🌟","I'm wrapped around your finger 💍","You're my happy place 🏝️","Your love is my strength 💪","You're a masterpiece 🎨","I love you more than coffee ☕","You're my dream come true 🌠","My world revolves around you 🌍","You're the sweetest soul 🍭","Your hugs are magical 🪄","I'm addicted to your love 💖","You're my angel 😇","You make life beautiful 🌷","I cherish every moment with you ⏳","You're my heart's desire ❤️‍🔥","Your love is my favorite song 🎶","You're my one and only ☝️","I love you to the moon and back 🌙","You're my everything 🥰","Your smile lights up my day 🌞","You're the best girlfriend ever 💯","My heart belongs to you 🔐","You're my forever love ♾️","I'm so proud of you 🌟","You're my inspiration 🦋","Your love is pure magic ✨","You're my safe harbor ⚓","I love you endlessly 🌊","You're my favorite person 🧡","Your touch is heaven 🕊️","You're my soulmate 💞","I'm crazy about you 🤪","You're my sunshine and rain 🌦️","Your love is my oxygen 🌬️","You're my everything bagel 🥯","I love you more than pizza 🍕","You're my lucky charm 🍀","Your heart is pure gold 🏅","You're my morning coffee ☕","I'm yours forever 💍","You're my favorite adventure 🧭","Your love is my guide 🌟","You're my star ⭐","I love your beautiful mind 🧠","You're my peace 🕊️","Your smile is contagious 😁","You're my queen 👸","I'm so grateful for you 🙏","You're my treasure 💎","Your love is my anchor ⚓","You're my rainbow 🌈","I love your quirks 🥴","You're my favorite hello 👋","Your love is my medicine 💊","You're my dream girl 💭","I'm head over heels 🤸","You're my world 🌏","Your love is my fire 🔥","You're my sweetheart 🍬","I love your voice 🎤","You're my happy ending 📖","Your love is my treasure chest 🗝️","You're my angel face 😇","I'm so in love with you 🥺","You're my favorite distraction 📱","Your love is my shelter 🏠","You're my moonlight 🌙","I love your laugh 🤣","You're my forever date 📅","Your love is my foundation 🧱","You're my sunshine ☀️","I'm yours completely 💖","You're my heart's home 🏡","Your love is my journey 🛤️","You're my beautiful flower 🌸","I love your soul 🕊️","You're my best friend 🤝","Your love is my adventure 🎢","You're my reason 💫","I love you today and always ❤️","You're my forever girl 💕","Your love is my everything 🌟"];
    let used = [];
    const display = document.getElementById('complimentDisplay');
    const btn = document.getElementById('complimentBtn');
    function getCompliment() {
      if (used.length === compliments.length) used = [];
      let available = compliments.filter(c => !used.includes(c));
      if (available.length === 0) { used = []; available = compliments; }
      const rand = available[Math.floor(Math.random() * available.length)];
      used.push(rand);
      return rand;
    }
    btn.addEventListener('click', () => {
      display.textContent = getCompliment();
      btn.style.transform = 'scale(0.92)';
      setTimeout(() => btn.style.transform = '', 200);
      for (let i = 0; i < 8; i++) {
        const h = document.createElement('div');
        h.className = 'heart-float';
        h.innerHTML = '❤️';
        h.style.left = (30 + Math.random() * 40) + '%';
        h.style.top = (40 + Math.random() * 30) + '%';
        h.style.fontSize = (1 + Math.random()) + 'rem';
        h.style.animationDuration = (1.2 + Math.random()) + 's';
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 2500);
      }
    });
    display.textContent = '✨ tap for a compliment';
  }

  function initWheel() {
    const canvas = document.getElementById('wheelCanvas');
    const ctx = canvas.getContext('2d');
    const spinBtn = document.getElementById('spinBtn');
    const result = document.getElementById('wheelResult');
    const resetBtn = document.getElementById('wheelReset');
    const addBtn = document.getElementById('wheelAdd');
    
    let rewards = ['100 Kisses 😘', 'Biggest Hug 🤗', 'Virtual Rose 🌹', 'Movie Date 🎬', 'Chocolate Treat 🍫', 'Secret Message 💌', 'Unlimited Love ❤️', 'Surprise Gift 🎁'];
    const defaultColors = ['#f9a8d4', '#c084fc', '#a78bfa', '#f472b6', '#e879b0', '#d4a0f0', '#f9a8d4', '#b794f4'];
    let currentAngle = 0, spinning = false;
    
    function drawWheel(angle) {
      const w = canvas.width, h = canvas.height, r = Math.min(w, h) / 2;
      const cx = w/2, cy = h/2;
      ctx.clearRect(0, 0, w, h);
      const slice = (2 * Math.PI) / rewards.length;
      rewards.forEach((reward, i) => {
        const start = angle + i * slice, end = start + slice;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, start, end); ctx.closePath();
        ctx.fillStyle = defaultColors[i % defaultColors.length]; ctx.fill();
        ctx.strokeStyle = '#1f1430'; ctx.lineWidth = 2; ctx.stroke();
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(start + slice/2);
        ctx.textAlign = 'center'; ctx.fillStyle = '#0b0710'; ctx.font = 'bold 12px Inter';
        ctx.fillText(reward.length > 10 ? reward.slice(0,8)+'..' : reward, r * 0.65, 6);
        ctx.restore();
      });
      ctx.beginPath(); ctx.arc(cx, cy, 14, 0, 2*Math.PI);
      ctx.fillStyle = '#f9a8d4'; ctx.fill(); 
      ctx.strokeStyle = '#0b0710'; ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2*Math.PI);
      ctx.strokeStyle = 'rgba(249,168,212,0.3)'; ctx.lineWidth = 4; ctx.stroke();
    }
    drawWheel(0);
    
    spinBtn.addEventListener('click', () => {
      if (spinning || rewards.length === 0) return;
      spinning = true; result.textContent = '🎡 spinning ...';
      const spins = 5 + Math.random() * 5, extra = Math.random() * 2 * Math.PI;
      const targetAngle = currentAngle + spins * 2 * Math.PI + extra;
      const start = performance.now(), duration = 4000, startAngle = currentAngle;
      
      function animate(now) {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const angle = startAngle + (targetAngle - startAngle) * eased;
        drawWheel(angle);
        if (t < 1) requestAnimationFrame(animate);
        else {
          currentAngle = targetAngle; spinning = false;
          const slice = (2 * Math.PI) / rewards.length;
          const normalized = ((targetAngle % (2*Math.PI)) + 2*Math.PI) % (2*Math.PI);
          const index = Math.floor(normalized / slice) % rewards.length;
          result.innerHTML = `🎉 ${rewards[index]}`;
          createConfetti(50);
          for (let i = 0; i < 30; i++) {
            setTimeout(() => createHeartBurst(), i * 100);
          }
        }
      }
      requestAnimationFrame(animate);
    });
    
    resetBtn.addEventListener('click', () => {
      rewards = ['100 Kisses 😘', 'Biggest Hug 🤗', 'Virtual Rose 🌹', 'Movie Date 🎬', 'Chocolate Treat 🍫', 'Secret Message 💌', 'Unlimited Love ❤️', 'Surprise Gift 🎁'];
      result.textContent = '🔄 Wheel reset!';
      drawWheel(currentAngle);
    });
    
    addBtn.addEventListener('click', () => {
      const newPrize = prompt('Enter new prize:');
      if (newPrize && newPrize.trim()) {
        rewards.push(newPrize.trim());
        drawWheel(currentAngle);
        result.textContent = `➕ Added: ${newPrize.trim()}`;
        createConfetti(20);
      }
    });
  }

  function initGift() {
    const box = document.getElementById('giftBox'), btn = document.getElementById('giftBtn'), msg = document.getElementById('giftMsg');
    const surprises = ['✨ A lifetime of love ❤️', '🌹 You are my rose', '💌 Secret: I love you endlessly', '🍫 Chocolate and kisses for you', '🎁 You are the best gift', '💖 My heart is yours forever'];
    btn.addEventListener('click', () => {
      box.style.transform = 'scale(1.2) rotate(10deg)';
      setTimeout(() => box.style.transform = 'scale(1) rotate(0)', 300);
      msg.textContent = surprises[Math.floor(Math.random() * surprises.length)];
      createConfetti(30); createHeartBurst();
      setTimeout(() => { box.textContent = '🎁'; }, 100);
    });
    box.addEventListener('click', () => btn.click());
  }

  function initLoveMeter() {
    const canvas = document.getElementById('loveMeterCanvas');
    const ctx = canvas.getContext('2d');
    const percentDisplay = document.getElementById('meterPercent');
    const msgDisplay = document.getElementById('meterMsg');
    const btn = document.getElementById('meterBtn');
    
    const w = canvas.width, h = canvas.height;
    const cx = w/2, cy = h/2;
    const radius = 85;
    let currentPercent = 0;
    let fillInterval = null;
    let isFilling = false;
    
    function drawMeter(percent) {
      ctx.clearRect(0, 0, w, h);
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.lineWidth = 12;
      ctx.stroke();
      const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      gradient.addColorStop(0, 'rgba(249,168,212,0.05)');
      gradient.addColorStop(1, 'rgba(192,132,252,0.02)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
      ctx.fill();
      const startAngle = -Math.PI / 2;
      const endAngle = startAngle + (percent / 100) * 2 * Math.PI;
      const fillGradient = ctx.createLinearGradient(0, 0, w, h);
      fillGradient.addColorStop(0, '#f9a8d4');
      fillGradient.addColorStop(0.5, '#c084fc');
      fillGradient.addColorStop(1, '#a78bfa');
      ctx.beginPath();
      ctx.arc(cx, cy, radius, startAngle, endAngle);
      ctx.strokeStyle = fillGradient;
      ctx.lineWidth = 12;
      ctx.lineCap = 'round';
      ctx.stroke();
      if (percent > 0) {
        ctx.beginPath();
        ctx.arc(cx, cy, radius - 2, startAngle, endAngle);
        ctx.strokeStyle = 'rgba(249,168,212,0.3)';
        ctx.lineWidth = 4;
        ctx.stroke();
        const tipAngle = endAngle;
        const tipX = cx + (radius - 6) * Math.cos(tipAngle);
        const tipY = cy + (radius - 6) * Math.sin(tipAngle);
        for (let i = 0; i < 8; i++) {
          const angle = tipAngle + (Math.random() - 0.5) * 0.8;
          const dist = 5 + Math.random() * 15;
          const x = tipX + dist * Math.cos(angle);
          const y = tipY + dist * Math.sin(angle);
          ctx.beginPath();
          ctx.arc(x, y, 1 + Math.random() * 2, 0, 2 * Math.PI);
          ctx.fillStyle = `rgba(249,168,212,${0.3 + Math.random() * 0.5})`;
          ctx.fill();
        }
      }
      const heartSize = 28;
      ctx.font = `${heartSize}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('❤️', cx, cy + 2);
    }
    
    function updateMeter(percent) {
      currentPercent = Math.min(100, Math.max(0, percent));
      drawMeter(currentPercent);
      percentDisplay.textContent = Math.round(currentPercent) + '%';
      if (currentPercent >= 100) {
        msgDisplay.innerHTML = '❤️ LOVE OVERFLOWING! ❤️';
        msgDisplay.style.color = '#f9a8d4';
        createConfetti(60);
        createHeartBurst();
        if (fillInterval) {
          clearInterval(fillInterval);
          fillInterval = null;
          isFilling = false;
        }
      } else {
        msgDisplay.textContent = '❤️ Keep holding... love is growing!';
      }
    }
    
    function startFilling() {
      if (isFilling || currentPercent >= 100) return;
      isFilling = true;
      msgDisplay.textContent = '❤️ Filling with love...';
      fillInterval = setInterval(() => {
        if (currentPercent < 100) {
          const increment = 0.8 + Math.random() * 1.2;
          updateMeter(currentPercent + increment);
        } else {
          clearInterval(fillInterval);
          fillInterval = null;
          isFilling = false;
        }
      }, 80);
    }
    
    function stopFilling() {
      if (fillInterval) {
        clearInterval(fillInterval);
        fillInterval = null;
        isFilling = false;
        if (currentPercent < 100) {
          msgDisplay.textContent = '❤️ Keep holding to fill completely!';
        }
      }
    }
    
    btn.addEventListener('mousedown', startFilling);
    btn.addEventListener('mouseup', stopFilling);
    btn.addEventListener('mouseleave', stopFilling);
    btn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      startFilling();
    });
    btn.addEventListener('touchend', (e) => {
      e.preventDefault();
      stopFilling();
    });
    btn.addEventListener('touchcancel', (e) => {
      e.preventDefault();
      stopFilling();
    });
    btn.addEventListener('dblclick', () => {
      stopFilling();
      updateMeter(0);
      msgDisplay.textContent = '❤️ Press and hold the heart to fill!';
      msgDisplay.style.color = '';
    });
    updateMeter(0);
  }

  function initMusicPlayer() {
    const audio = document.getElementById('musicPlayer');
    const playBtn = document.getElementById('mpPlay');
    const prevBtn = document.getElementById('mpPrev');
    const nextBtn = document.getElementById('mpNext');
    const shuffleBtn = document.getElementById('mpShuffle');
    const repeatBtn = document.getElementById('mpRepeat');
    const progress = document.getElementById('mpProgress');
    const volume = document.getElementById('mpVolume');
    const currentTime = document.getElementById('mpCurrentTime');
    const duration = document.getElementById('mpDuration');
    const title = document.getElementById('songTitle');
    const artist = document.getElementById('songArtist');
    const cdAnimation = document.getElementById('cdAnimation');
    const playlistItems = document.querySelectorAll('.playlist-item');
    
    const songs = [
      { title: 'Love Song 1', artist: '❤️ For You', src: 'assets/audio/1.mp3' },
      { title: 'Love Song 2', artist: '💕 My Heart', src: 'assets/audio/2.mp3' },
      { title: 'Love Song 3', artist: '✨ Forever', src: 'assets/audio/3.mp3' },
      { title: 'Love Song 4', artist: '🌹 Romance', src: 'assets/audio/4.mp3' },
      { title: 'Love Song 5', artist: '💖 Eternal', src: 'assets/audio/5.mp3' }
    ];
    
    let currentSong = 0;
    let isShuffle = false;
    let isRepeat = false;
    let isPlaying = false;
    
    function loadSong(index) {
      currentSong = index;
      audio.src = songs[index].src;
      title.textContent = songs[index].title;
      artist.textContent = songs[index].artist;
      audio.load();
      
      playlistItems.forEach((item, i) => {
        item.style.background = i === index ? 'rgba(249,168,212,0.2)' : 'rgba(255,255,255,0.05)';
      });
      
      if (isPlaying) {
        audio.play().catch(() => {});
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        cdAnimation.style.animationPlayState = 'running';
      }
    }
    
    function togglePlay() {
      if (audio.paused) {
        audio.play().catch(() => {});
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        cdAnimation.style.animationPlayState = 'running';
        isPlaying = true;
      } else {
        audio.pause();
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
        cdAnimation.style.animationPlayState = 'paused';
        isPlaying = false;
      }
    }
    
    function nextSong() {
      let nextIndex;
      if (isShuffle) {
        do {
          nextIndex = Math.floor(Math.random() * songs.length);
        } while (nextIndex === currentSong && songs.length > 1);
      } else {
        nextIndex = (currentSong + 1) % songs.length;
      }
      loadSong(nextIndex);
      if (isPlaying) {
        audio.play().catch(() => {});
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        cdAnimation.style.animationPlayState = 'running';
      }
    }
    
    function prevSong() {
      let prevIndex = (currentSong - 1 + songs.length) % songs.length;
      loadSong(prevIndex);
      if (isPlaying) {
        audio.play().catch(() => {});
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        cdAnimation.style.animationPlayState = 'running';
      }
    }
    
    playBtn.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', prevSong);
    nextBtn.addEventListener('click', nextSong);
    
    shuffleBtn.addEventListener('click', () => {
      isShuffle = !isShuffle;
      shuffleBtn.style.opacity = isShuffle ? '1' : '0.5';
      shuffleBtn.style.transform = isShuffle ? 'scale(1.1)' : 'scale(1)';
    });
    
    repeatBtn.addEventListener('click', () => {
      isRepeat = !isRepeat;
      repeatBtn.style.opacity = isRepeat ? '1' : '0.5';
      repeatBtn.style.transform = isRepeat ? 'scale(1.1)' : 'scale(1)';
    });
    
    playlistItems.forEach((item) => {
      item.addEventListener('click', function() {
        const index = parseInt(this.dataset.index);
        loadSong(index);
        isPlaying = true;
        audio.play().catch(() => {});
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        cdAnimation.style.animationPlayState = 'running';
      });
    });
    
    audio.addEventListener('timeupdate', () => {
      if (audio.duration) {
        const pct = (audio.currentTime / audio.duration) * 100;
        progress.value = pct;
        currentTime.textContent = formatTime(audio.currentTime);
        duration.textContent = formatTime(audio.duration);
      }
    });
    
    progress.addEventListener('input', () => {
      if (audio.duration) {
        audio.currentTime = (progress.value / 100) * audio.duration;
      }
    });
    
    volume.addEventListener('input', () => {
      audio.volume = volume.value;
    });
    
    audio.addEventListener('ended', () => {
      if (isRepeat) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } else {
        nextSong();
      }
    });
    
    audio.addEventListener('play', () => {
      isPlaying = true;
      playBtn.innerHTML = '<i class="fas fa-pause"></i>';
      cdAnimation.style.animationPlayState = 'running';
    });
    
    audio.addEventListener('pause', () => {
      isPlaying = false;
      playBtn.innerHTML = '<i class="fas fa-play"></i>';
      cdAnimation.style.animationPlayState = 'paused';
    });
    
    function formatTime(seconds) {
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
    
    loadSong(0);
    audio.volume = 0.5;
    volume.value = 0.5;
  }

  function initVideoPlayer() {
    const video = document.getElementById('customVideo');
    const playBtn = document.getElementById('vPlay');
    const pauseBtn = document.getElementById('vPause');
    const restartBtn = document.getElementById('vRestart');
    const fullscreenBtn = document.getElementById('vFullscreen');
    const progress = document.getElementById('vProgress');
    const volume = document.getElementById('vVolume');
    const currentTime = document.getElementById('vCurrentTime');
    const duration = document.getElementById('vDuration');
    const controls = document.getElementById('videoControls');
    const container = controls.parentElement;
    let controlsTimeout = null;
    let isPlaying = false;
    
    function togglePlay() {
      if (video.paused) {
        video.play().catch(() => {});
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        isPlaying = true;
      } else {
        video.pause();
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
        isPlaying = false;
      }
    }
    
    function toggleFullscreen() {
      if (!document.fullscreenElement) {
        if (container.requestFullscreen) {
          container.requestFullscreen();
        } else if (container.webkitRequestFullscreen) {
          container.webkitRequestFullscreen();
        }
        fullscreenBtn.innerHTML = '<i class="fas fa-compress"></i>';
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
        fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
      }
    }
    
    function showControls() {
      controls.style.opacity = '1';
      clearTimeout(controlsTimeout);
      if (isPlaying) {
        controlsTimeout = setTimeout(() => {
          controls.style.opacity = '0';
        }, 3000);
      }
    }
    
    playBtn.addEventListener('click', togglePlay);
    pauseBtn.addEventListener('click', () => {
      video.pause();
      playBtn.innerHTML = '<i class="fas fa-play"></i>';
      isPlaying = false;
    });
    restartBtn.addEventListener('click', () => {
      video.currentTime = 0;
      video.play().catch(() => {});
      playBtn.innerHTML = '<i class="fas fa-pause"></i>';
      isPlaying = true;
    });
    fullscreenBtn.addEventListener('click', toggleFullscreen);
    
    container.addEventListener('mouseenter', showControls);
    container.addEventListener('mousemove', showControls);
    container.addEventListener('mouseleave', () => {
      if (isPlaying) {
        controls.style.opacity = '0';
      }
    });
    
    container.addEventListener('click', (e) => {
      if (e.target === video || e.target === container) {
        togglePlay();
      }
    });
    
    video.addEventListener('timeupdate', () => {
      if (video.duration) {
        const pct = (video.currentTime / video.duration) * 100;
        progress.value = pct;
        currentTime.textContent = formatTime(video.currentTime);
        duration.textContent = formatTime(video.duration);
      }
    });
    
    progress.addEventListener('input', () => {
      if (video.duration) {
        video.currentTime = (progress.value / 100) * video.duration;
      }
    });
    
    volume.addEventListener('input', () => {
      video.volume = volume.value;
    });
    
    video.addEventListener('play', () => {
      isPlaying = true;
      playBtn.innerHTML = '<i class="fas fa-pause"></i>';
      showControls();
    });
    
    video.addEventListener('pause', () => {
      isPlaying = false;
      playBtn.innerHTML = '<i class="fas fa-play"></i>';
      controls.style.opacity = '1';
    });
    
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement) {
        fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
      }
    });
    
    function formatTime(seconds) {
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
    
    video.volume = 0.5;
    volume.value = 0.5;
    
    setTimeout(showControls, 500);
  }

  function initLetters() {
    const letters = [
      { from: "Your Love ❤️", date: "June 29, 2026", content: "From the moment I met you, I knew you were special. Every day with you is a blessing. You make my world brighter just by being in it. I fall for you more and more each day. You are my sunshine, my moon, and all my stars. I love you endlessly. Forever yours, Your Valentine 💕" },
      { from: "Your Heart 💖", date: "July 1, 2026", content: "My dearest, I wanted to write you this letter to tell you how much you mean to me. Your smile lights up my darkest days, and your laugh is music to my soul. Every moment spent with you is a treasure I'll always hold dear. You are my everything, my reason to smile. Love you to the moon and back 🌙" },
      { from: "Your Love 🌹", date: "July 5, 2026", content: "To my sweetheart, I think about you every single moment. You're the first thought in my morning and the last in my night. Your love fills my heart with joy and warmth. I cherish every memory we've created and can't wait to make many more. You are my dream come true. With all my love, Your Forever 💫" },
      { from: "Your Soulmate 💞", date: "July 10, 2026", content: "My love, I never knew what true love felt like until I met you. You complete me in ways I never thought possible. Your kindness, your warmth, your beautiful soul - everything about you is perfect. I promise to love you, cherish you, and stand by you through every storm. You are my home. Eternally yours, Your One and Only ✨" },
      { from: "Your Star ⭐", date: "July 15, 2026", content: "Dearest one, I'm writing this with a heart full of love for you. You are the most amazing person I've ever known. Your strength inspires me, your compassion moves me, and your love heals me. I want to spend forever making you smile and showing you how much you're loved. You deserve all the happiness in the world. Love always, Your Admirer 🌟" },
      { from: "Your Dream 💭", date: "July 20, 2026", content: "My precious love, every day I wake up grateful to have you in my life. You make everything better - the good days more beautiful and the hard days more bearable. Your love is my sanctuary, your arms are my safe place. I fall deeper in love with you with every passing moment. You are my greatest adventure. Forever yours, Your Beloved 💕" },
      { from: "Your Sunshine ☀️", date: "July 25, 2026", content: "To the light of my life, you bring so much joy and warmth into my world. Your presence makes everything feel right, and your love gives me strength. I want to spend my days making you happy and my nights dreaming of you. You are the best thing that ever happened to me. I love you more than words can say. Yours always, Your Sunshine 🌻" },
      { from: "Your Forever ♾️", date: "July 30, 2026", content: "My darling, as I write this letter, my heart overflows with love for you. You are my everything - my best friend, my soulmate, my forever love. I promise to always be by your side, to support you, to cherish you, and to love you with all my heart. Our journey together is just beginning, and I can't wait to spend the rest of my life with you. All my love, Your Forever ❤️" },
      { from: "Your Angel 😇", date: "August 1, 2026", content: "Happy Girlfriend's Day my love! You are truly an angel sent from heaven. Your love has transformed my life in the most beautiful way. I wake up each day grateful for your presence in my life. You are my happiness, my peace, my everything. I promise to love you today, tomorrow, and always. You deserve the world, and I'll spend forever trying to give it to you. Love you endlessly, Your Angel 🕊️" },
      { from: "Your Everything 💖", date: "August 1, 2026", content: "My dearest love, on this special day, I want you to know that you are my everything. My heart beats only for you. Every smile you give me is precious, every moment with you is magical. You are the most beautiful person inside and out. Thank you for choosing me, for loving me, for being my partner in this beautiful journey called life. I promise to love you forever and always. With all my heart, Your Everything 🌹" }
    ];
    let index = 0;
    const display = document.getElementById('letterText');
    const envelope = document.getElementById('envelopeIcon');
    const counter = document.getElementById('letterCounter');
    const prevBtn = document.getElementById('prevLetter');
    const nextBtn = document.getElementById('nextLetter');
    const closeBtn = document.getElementById('closeLetter');
    let open = false;
    let currentLetter = null;

    function showLetter(i) {
      currentLetter = letters[i];
      display.innerHTML = `
        <div class="letter-content">
          <div class="letter-header">
            <span>✉️ From: ${currentLetter.from}</span>
            <span>📅 ${currentLetter.date}</span>
          </div>
          <div class="letter-body">
            "${currentLetter.content}"
          </div>
          <div class="letter-footer">
            💌 With love, ${currentLetter.from.split(' ')[0]}
          </div>
        </div>
      `;
      counter.textContent = `${i+1} / ${letters.length}`;
      envelope.innerHTML = '<i class="fas fa-envelope-open" style="color:#f9a8d4; font-size:2.5rem;"></i>';
      open = true;
    }
    envelope.addEventListener('click', () => { if (!open) showLetter(index); });
    prevBtn.addEventListener('click', () => { index = (index - 1 + letters.length) % letters.length; showLetter(index); });
    nextBtn.addEventListener('click', () => { index = (index + 1) % letters.length; showLetter(index); });
    closeBtn.addEventListener('click', () => { display.innerHTML = '❤️ Click the envelope to open a love letter 💌'; envelope.innerHTML = '<i class="fas fa-envelope" style="color:#f9a8d4; font-size:2.5rem;"></i>'; open = false; });
    setTimeout(() => showLetter(0), 300);
  }

  function initCounter() {
    const startDate = new Date('2026-06-29T00:00:00');
    function update() {
      const now = new Date();
      const diff = now - startDate;
      const seconds = Math.floor(diff / 1000);
      const minutes = Math.floor(seconds / 60);
      const hours = Math.floor(minutes / 60);
      const days = Math.floor(hours / 24);
      const months = Math.floor(days / 30.44);
      const years = Math.floor(months / 12);
      document.getElementById('cYears').textContent = years;
      document.getElementById('cMonths').textContent = months % 12;
      document.getElementById('cDays').textContent = days % 30;
      document.getElementById('cHours').textContent = hours % 24;
      document.getElementById('cMinutes').textContent = minutes % 60;
      document.getElementById('cSeconds').textContent = seconds % 60;
      const nextAnniv = new Date(2027, 5, 29);
      const annivDiff = nextAnniv - now;
      document.getElementById('annivDays').textContent = Math.max(0, Math.floor(annivDiff / (1000*60*60*24)));
    }
    update();
    setInterval(update, 1000);
  }

  function initDistanceMap() {
    const map = L.map('map').setView([12.9716, 77.5946], 8);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { 
      attribution: '© OpenStreetMap',
      maxZoom: 19
    }).addTo(map);
    const bangalore = [12.9716, 77.5946];
    const srinivaspur = [13.3333, 78.2167];
    const heartIcon = L.divIcon({
      html: '❤️',
      iconSize: [30, 30],
      className: 'heart-marker'
    });
    L.marker(bangalore).addTo(map).bindPopup('📍 Bangalore');
    L.marker(srinivaspur, {icon: heartIcon}).addTo(map).bindPopup('📍 Srinivaspur ❤️').openPopup();
    const polyline = L.polyline([bangalore, srinivaspur], { 
      color: '#f9a8d4', 
      weight: 4, 
      dashArray: '10, 10',
      opacity: 0.8
    }).addTo(map);
    let offset = 0;
    setInterval(() => {
      offset = (offset + 0.5) % 20;
      polyline.setStyle({ dashOffset: -offset });
    }, 100);
    function haversine(lat1, lon1, lat2, lon2) {
      const R = 6371; 
      const dLat = (lat2-lat1)*Math.PI/180; 
      const dLon = (lon2-lon1)*Math.PI/180;
      const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
      return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    }
    const dist = haversine(12.9716, 77.5946, 13.3333, 78.2167);
    document.getElementById('distInfo').textContent = `❤️ ~${Math.round(dist)} km apart`;
    setTimeout(() => map.invalidateSize(), 300);
  }

  function initGames() {
    const area = document.getElementById('gameArea');
    document.getElementById('gameHeart').addEventListener('click', () => {
      area.innerHTML = `<p>❤️ Catch the Hearts! Score: <span id="heartScore">0</span> Time: <span id="heartTimer">10</span>s</p><div id="heartZone" style="height:80px;position:relative;background:rgba(255,255,255,0.05);border-radius:20px;margin-top:0.5rem;"></div>`;
      let score = 0, time = 10;
      const timer = setInterval(() => { 
        time--; 
        document.getElementById('heartTimer').textContent = time; 
        if (time<=0) { 
          clearInterval(timer); 
          clearInterval(fall); 
          area.innerHTML += '<p>😘 +1000 Kisses!</p>'; 
          createConfetti(50);
        } 
      }, 1000);
      const fall = setInterval(() => {
        const h = document.createElement('div');
        h.textContent = '❤️';
        h.style.position = 'absolute'; 
        h.style.left = Math.random()*80+10+'%'; 
        h.style.top = '-10px';
        h.style.fontSize = '1.5rem'; 
        h.style.cursor = 'pointer';
        h.style.transition = 'none';
        h.addEventListener('click', () => { 
          score++; 
          document.getElementById('heartScore').textContent = score; 
          h.remove(); 
          createConfetti(5);
        });
        document.getElementById('heartZone').appendChild(h);
        const fallAnim = setInterval(() => {
          let top = parseInt(h.style.top || 0);
          if (top > 70) { 
            clearInterval(fallAnim); 
            h.remove(); 
          }
          else { 
            h.style.top = (top + 2) + 'px'; 
          }
        }, 50);
      }, 800);
    });
    document.getElementById('gameBalloon').addEventListener('click', () => {
      area.innerHTML = `<p>🎈 Pop Balloons! Score: <span id="balloonScore">0</span> Time: <span id="balloonTimer">8</span>s</p><div id="balloonZone" style="height:80px;position:relative;background:rgba(255,255,255,0.05);border-radius:20px;margin-top:0.5rem;"></div>`;
      let score = 0, time = 8;
      const timer = setInterval(() => { 
        time--; 
        document.getElementById('balloonTimer').textContent = time; 
        if (time<=0) { 
          clearInterval(timer); 
          clearInterval(fall); 
          area.innerHTML += '<p>🤗 Biggest Virtual Hug!</p>'; 
          createConfetti(50);
        } 
      }, 1000);
      const fall = setInterval(() => {
        const b = document.createElement('div');
        b.textContent = ['🎈','🎈','🎈'][Math.floor(Math.random()*3)];
        b.style.position = 'absolute'; 
        b.style.left = Math.random()*80+10+'%'; 
        b.style.top = '-10px';
        b.style.fontSize = '1.8rem'; 
        b.style.cursor = 'pointer';
        b.style.transition = 'none';
        b.addEventListener('click', () => { 
          score++; 
          document.getElementById('balloonScore').textContent = score; 
          b.remove(); 
          createConfetti(10);
          createHeartBurst();
        });
        document.getElementById('balloonZone').appendChild(b);
        const fallAnim = setInterval(() => {
          let top = parseInt(b.style.top || 0);
          if (top > 70) { 
            clearInterval(fallAnim); 
            b.remove(); 
          }
          else { 
            b.style.top = (top + 2) + 'px'; 
          }
        }, 50);
      }, 700);
    });
    document.getElementById('gameBox').addEventListener('click', () => {
      const boxes = ['🎁','🎁','🎁','🎁','🎁','🎁','🎁','🎁','❤️'];
      const shuffled = boxes.sort(() => Math.random() - 0.5);
      let html = '<p>🌹 Find the hidden heart!</p><div style="display:flex;flex-wrap:wrap;gap:0.5rem;justify-content:center;">';
      shuffled.forEach((item) => {
        html += `<div class="boxItem" data-val="${item}" style="font-size:2.5rem;cursor:pointer;padding:0.2rem;background:rgba(255,255,255,0.05);border-radius:10px;width:60px;text-align:center;transition:0.3s;">🎁</div>`;
      });
      html += '</div>';
      area.innerHTML = html;
      document.querySelectorAll('.boxItem').forEach(el => {
        el.addEventListener('click', function() {
          this.textContent = this.dataset.val;
          this.style.transform = 'scale(1.1)';
          setTimeout(() => this.style.transform = 'scale(1)', 200);
          if (this.dataset.val === '❤️') {
            area.innerHTML += '<p style="margin-top:0.5rem;font-size:1.2rem;">💌 Secret Love Message: You are my everything ❤️</p>';
            createConfetti(40); 
            createHeartBurst();
          }
        });
      });
    });
  }

  function initCoupons() {
    document.querySelectorAll('.redeemBtn').forEach(btn => {
      btn.addEventListener('click', function() {
        this.textContent = '✅ Redeemed';
        this.disabled = true;
        createConfetti(15);
      });
    });
  }

  function initReasons() {
    const reasons = [
      "Because your smile makes every bad day disappear 🥺",
      "Because your laugh is my favourite sound 🎵",
      "Because you believe in me when I don't 🌟",
      "Because you're the most beautiful person inside and out 🌸",
      "Because you make me want to be a better man 💪",
      "Because your hugs heal everything 🤗",
      "Because you're my best friend 🤝",
      "Because you light up my world ✨",
      "Because you're my peace 🕊️",
      "Because you're my home 🏡",
      "Because you make every moment special 💕",
      "Because your love gives me strength 🌈",
      "Because you understand me like no one else 💫",
      "Because your kindness touches my soul 🌺",
      "Because you're my dream come true 🌠"
    ];
    const fullReasons = [];
    for (let i = 0; i < 150; i++) {
      fullReasons.push(`${reasons[i % reasons.length]} ❤️ #${i+1}`);
    }
    let idx = 0;
    const display = document.getElementById('reasonDisplay');
    const counter = document.getElementById('reasonCounter');
    function showReason(i) {
      display.textContent = fullReasons[i % fullReasons.length];
      counter.textContent = `${(i % fullReasons.length)+1} / ${fullReasons.length}`;
      display.style.opacity = '0';
      setTimeout(() => {
        display.style.opacity = '1';
      }, 200);
    }
    document.getElementById('prevReason').addEventListener('click', () => { idx = (idx - 1 + fullReasons.length) % fullReasons.length; showReason(idx); });
    document.getElementById('nextReason').addEventListener('click', () => { idx = (idx + 1) % fullReasons.length; showReason(idx); });
    document.getElementById('randomReason').addEventListener('click', () => { idx = Math.floor(Math.random() * fullReasons.length); showReason(idx); });
    showReason(0);
  }

  window.scratchFireworksInterval = null;
  window.scratchRevealed = false;
  window.scratchSwipeCount = 0;

  function initScratch() {
    const canvas = document.getElementById('scratchCanvas');
    const ctx = canvas.getContext('2d');
    const result = document.getElementById('scratchResult');
    const w = canvas.width, h = canvas.height;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = 'assets/image/mine.jpg';
    let imageLoaded = false;
    let isDragging = false;
    let lastX = 0, lastY = 0;
    
    img.onload = function() {
      imageLoaded = true;
      drawScratchCard();
    };
    img.onerror = function() {
      ctx.fillStyle = '#1a0f1f';
      ctx.fillRect(0, 0, w, h);
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, '#f9a8d4');
      gradient.addColorStop(1, '#c084fc');
      ctx.fillStyle = gradient;
      ctx.font = 'bold 28px Inter';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('❤️ I Love You ❤️', w/2, h/2);
      ctx.font = '16px Inter';
      ctx.fillStyle = '#ffffff';
      ctx.fillText('✨ Forever & Always ✨', w/2, h/2 + 40);
      drawOverlay();
    };
    
    function drawScratchCard() {
      if (imageLoaded) {
        ctx.drawImage(img, 0, 0, w, h);
      } else {
        ctx.fillStyle = '#1a0f1f';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#f9a8d4';
        ctx.font = 'bold 24px Inter';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('❤️ Loading...', w/2, h/2);
      }
      drawOverlay();
    }
    
    function drawOverlay() {
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, 'rgba(192,132,252,0.9)');
      gradient.addColorStop(1, 'rgba(249,168,212,0.9)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px Inter';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const remaining = 4 - window.scratchSwipeCount;
      ctx.fillText(`✨ ${remaining} swipes left ✨`, w/2, h/2 - 20);
      ctx.font = '16px Inter';
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.fillText(`💝 Swipes: ${window.scratchSwipeCount}/4 💕`, w/2, h/2 + 30);
      for (let i = 0; i < 80; i++) {
        ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.4})`;
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
    
    function revealImage() {
      window.scratchRevealed = true;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
      if (imageLoaded) {
        ctx.drawImage(img, 0, 0, w, h);
      } else {
        ctx.fillStyle = '#1a0f1f';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#f9a8d4';
        ctx.font = 'bold 24px Inter';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('❤️ I Love You ❤️', w/2, h/2);
      }
      result.textContent = '💖 Revealed! Happy Girlfriend\'s Day!';
      createConfetti(50);
      createHeartBurst();
      if (window.scratchFireworksInterval) {
        clearInterval(window.scratchFireworksInterval);
        window.scratchFireworksInterval = null;
      }
    }
    
    function handleSwipe(x, y) {
      if (window.scratchRevealed) return;
      if (lastX !== 0 || lastY !== 0) {
        const dist = Math.sqrt(Math.pow(x - lastX, 2) + Math.pow(y - lastY, 2));
        if (dist > 30) {
          window.scratchSwipeCount++;
          lastX = x;
          lastY = y;
          const gradient = ctx.createLinearGradient(0, 0, w, h);
          gradient.addColorStop(0, 'rgba(192,132,252,0.9)');
          gradient.addColorStop(1, 'rgba(249,168,212,0.9)');
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 24px Inter';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const remaining = 4 - window.scratchSwipeCount;
          ctx.fillText(`✨ ${remaining} swipes left ✨`, w/2, h/2 - 20);
          ctx.font = '16px Inter';
          ctx.fillStyle = 'rgba(255,255,255,0.7)';
          ctx.fillText(`💝 Swipes: ${window.scratchSwipeCount}/4 💕`, w/2, h/2 + 30);
          createConfetti(10);
          if (window.scratchSwipeCount >= 4) {
            revealImage();
          }
        }
      } else {
        lastX = x;
        lastY = y;
      }
    }
    
    canvas.addEventListener('mousedown', (e) => { 
      if (window.scratchRevealed) return;
      isDragging = true; 
      const rect = canvas.getBoundingClientRect(); 
      lastX = (e.clientX - rect.left) * (w/rect.width);
      lastY = (e.clientY - rect.top) * (h/rect.height);
    });
    canvas.addEventListener('mousemove', (e) => { 
      if (!isDragging || window.scratchRevealed) return; 
      const rect = canvas.getBoundingClientRect(); 
      const x = (e.clientX - rect.left) * (w/rect.width);
      const y = (e.clientY - rect.top) * (h/rect.height);
      handleSwipe(x, y);
    });
    canvas.addEventListener('mouseup', () => { isDragging = false; lastX = 0; lastY = 0; });
    canvas.addEventListener('mouseleave', () => { isDragging = false; lastX = 0; lastY = 0; });
    canvas.addEventListener('touchstart', (e) => { 
      e.preventDefault(); 
      if (window.scratchRevealed) return;
      const rect = canvas.getBoundingClientRect(); 
      const touch = e.touches[0];
      lastX = (touch.clientX - rect.left) * (w/rect.width);
      lastY = (touch.clientY - rect.top) * (h/rect.height);
    });
    canvas.addEventListener('touchmove', (e) => { 
      e.preventDefault(); 
      if (window.scratchRevealed) return;
      const rect = canvas.getBoundingClientRect(); 
      const touch = e.touches[0];
      const x = (touch.clientX - rect.left) * (w/rect.width);
      const y = (touch.clientY - rect.top) * (h/rect.height);
      handleSwipe(x, y);
    });
    canvas.addEventListener('touchend', () => { isDragging = false; lastX = 0; lastY = 0; });
    drawScratchCard();
  }

  window.finalStage = 0;
  window.finalFireworksInterval = null;

  function initFinal() {
    const btn = document.getElementById('finalBtn');
    const msg = document.getElementById('finalMessage');
    const finalBtns = document.getElementById('finalButtons');
    const celebration = document.getElementById('finalCelebration');
    const yesBtn = document.getElementById('finalYes');
    const alwaysBtn = document.getElementById('finalAlways');

    btn.addEventListener('click', () => {
      if (window.finalStage === 0) {
        msg.innerHTML = '✨ Scene 1: The stars align ... 🌟';
        setTimeout(() => {
          msg.innerHTML = '🎆 Scene 2: Fireworks, hearts, and roses ... 🌹❤️';
          if (window.finalFireworksInterval) {
            clearInterval(window.finalFireworksInterval);
            window.finalFireworksInterval = null;
          }
          createFireworks(); 
          createConfetti(80); 
          createHeartBurst();
        }, 1200);
        setTimeout(() => {
          msg.innerHTML = '📸 Scene 3: A slideshow of our memories ... 💕';
          createConfetti(40);
        }, 2800);
        setTimeout(() => {
          msg.innerHTML = '💌 Scene 4: Animated love letter ... <br><span style="font-size:1.8rem;">Happy Girlfriend\'s Day ❤️</span><br>Thank you for choosing me 🥺<br>I promise to love you forever 💕';
          createHeartBurst();
        }, 4200);
        setTimeout(() => {
          msg.innerHTML = '❤️ Scene 5: A huge glowing heart ... <br><span style="font-size:3rem;color:#f9a8d4;">❤️ I LOVE YOU ❤️</span>';
          finalBtns.style.display = 'flex';
          window.finalStage = 1;
        }, 6000);
      }
    });

    function celebrate() {
      celebration.innerHTML = '🎆 Forever Begins Here ❤️ 🎆';
      if (window.scratchFireworksInterval) {
        clearInterval(window.scratchFireworksInterval);
        window.scratchFireworksInterval = null;
      }
      createFireworks(); 
      createConfetti(150); 
      createHeartBurst();
      if (window.finalFireworksInterval) {
        clearInterval(window.finalFireworksInterval);
      }
      window.finalFireworksInterval = setInterval(() => {
        createFireworks();
        createConfetti(30);
      }, 2000);
      const bgMusic = document.getElementById('musicPlayer');
      bgMusic.volume = 0.3;
      bgMusic.play().catch(()=>{});
      
      document.getElementById('nextSectionBtn').style.display = 'none';
      document.getElementById('restartBtn').style.display = 'inline-flex';
    }
    yesBtn.addEventListener('click', celebrate);
    alwaysBtn.addEventListener('click', celebrate);
  }

  function createConfetti(count = 40) {
    const colors = ['#f9a8d4', '#c084fc', '#ff6b9d', '#a78bfa', '#f472b6', '#ffb3c6'];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.left = Math.random() * 100 + 'vw';
      el.style.top = '-10px';
      el.style.width = (6 + Math.random() * 8) + 'px';
      el.style.height = (6 + Math.random() * 8) + 'px';
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      el.style.animation = `confettiFall ${2 + Math.random() * 2}s linear forwards`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }
    if (!document.getElementById('confettiStyle')) {
      const style = document.createElement('style');
      style.id = 'confettiStyle';
      style.textContent = `@keyframes confettiFall { 0% { transform: translateY(0) rotate(0deg); opacity: 1; } 100% { transform: translateY(100vh) rotate(720deg); opacity: 0; } }`;
      document.head.appendChild(style);
    }
  }

  function createFireworks() {
    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        const x = 20 + Math.random() * 60, y = 20 + Math.random() * 60;
        for (let j = 0; j < 20; j++) {
          const el = document.createElement('div');
          el.className = 'confetti-piece';
          el.style.left = x + 'vw'; 
          el.style.top = y + 'vh';
          const angle = Math.random() * 2 * Math.PI, dist = 80 + Math.random() * 120;
          el.style.width = (4 + Math.random() * 6) + 'px'; 
          el.style.height = (4 + Math.random() * 6) + 'px';
          el.style.background = ['#f9a8d4','#c084fc','#ff6b9d','#a78bfa','#f472b6','#ffb3c6','#fff'][Math.floor(Math.random() * 7)];
          el.style.borderRadius = '50%';
          el.style.animation = `fireworkBurst 1.2s ease-out forwards`;
          el.style.setProperty('--dx', Math.cos(angle)*dist + 'px');
          el.style.setProperty('--dy', Math.sin(angle)*dist + 'px');
          document.body.appendChild(el);
          setTimeout(() => el.remove(), 1500);
        }
      }, i * 300);
    }
    if (!document.getElementById('fireworkStyle')) {
      const style = document.createElement('style');
      style.id = 'fireworkStyle';
      style.textContent = `@keyframes fireworkBurst { 0% { transform: translate(0,0) scale(1); opacity: 1; } 100% { transform: translate(var(--dx), var(--dy)) scale(0); opacity: 0; } }`;
      document.head.appendChild(style);
    }
  }
});