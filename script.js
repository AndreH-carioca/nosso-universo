(() => {
  const PLANETS = [
    { id: 'mercurio', name: 'Mercúrio', subtitle: 'O mais próximo do Sol', orbitPercent: 21, size: 'clamp(12px, 2.6vw, 18px)', duration: 14, startAngle: 35, bg: 'radial-gradient(circle at 30% 30%, #e5e0d8, #a9a29a 58%, #5e5953 100%)', glow: 'rgba(229, 224, 216, 0.55)', message: 'Como Mercúrio bem pertinho do Sol, é assim que o meu coração gosta de ficar: o mais perto possível do seu calor, bem quentinho kk.' },
    { id: 'venus', name: 'Vênus', subtitle: 'A estrela mais brilhante', orbitPercent: 30, size: 'clamp(15px, 3.2vw, 23px)', duration: 21, startAngle: 140, bg: 'radial-gradient(circle at 30% 30%, #fff0d1, #e8b48a 55%, #a86c4c 100%)', glow: 'rgba(243, 213, 165, 0.7)', message: 'Vênus é a estrela da manhã que anuncia dias bonitos, exatamente como suas mensagens que iluminam cada amanhecer meu.' },
    { id: 'terra', name: 'Terra', subtitle: 'O nosso lar', orbitPercent: 40, size: 'clamp(16px, 3.4vw, 24px)', duration: 29, startAngle: 235, bg: 'radial-gradient(circle at 30% 30%, #93e2ff, #3b82f6 50%, #1d4e89 82%, #1e4b3a 100%)', glow: 'rgba(96, 165, 250, 0.75)', message: 'Entre bilhões de mundos no universo inteiro, a Terra é onde o meu coração encontrou casa. Porque você está nela.' },
    { id: 'marte', name: 'Marte', subtitle: 'Paixão e coragem', orbitPercent: 50, size: 'clamp(13px, 2.8vw, 19px)', duration: 38, startAngle: 60, bg: 'radial-gradient(circle at 30% 30%, #f5a98c, #c85c3c 60%, #7a2d1b 100%)', glow: 'rgba(232, 130, 100, 0.65)', message: 'Marte carrega o tom quente da paixão e da coragem, a mesma coragem que me faz amar você mais a cada novo ano.' },
    { id: 'jupiter', name: 'Júpiter', subtitle: 'O gigante protetor', orbitPercent: 62, size: 'clamp(22px, 4.8vw, 34px)', duration: 50, startAngle: 295, bg: 'repeating-linear-gradient(-15deg, #f3d5a5 0px, #d9a77e 5px, #b87c5a 9px, #edd0a8 13px)', glow: 'rgba(243, 213, 165, 0.55)', message: 'Júpiter protege o sistema solar com sua grandeza; assim como eu quero ser sempre abrigo, força e paz para você.' },
    { id: 'saturno', name: 'Saturno', subtitle: 'Os anéis das promessas', orbitPercent: 75, size: 'clamp(19px, 4vw, 29px)', duration: 64, startAngle: 175, hasRing: true, bg: 'radial-gradient(circle at 35% 30%, #fff1cc, #dfbd83 55%, #9f7e4e 100%)', glow: 'rgba(243, 213, 165, 0.65)', message: 'Os anéis de Saturno me lembram cada ciclo e cada promessa nossa: sem começo, sem fim, sempre girando em harmonia.' },
    { id: 'urano', name: 'Urano', subtitle: 'Doce e único', orbitPercent: 86, size: 'clamp(15px, 3.2vw, 22px)', duration: 78, startAngle: 15, bg: 'radial-gradient(circle at 30% 30%, #d8f8ff, #7dd3fc 58%, #3b93a8 100%)', glow: 'rgba(125, 211, 252, 0.65)', message: 'Urano gira de um jeitinho só dele no espaço, assim como o nosso amor tem um amor colinho e uma beleza única no mundo.' },
    { id: 'netuno', name: 'Netuno', subtitle: 'Profundo e infinito', orbitPercent: 96, size: 'clamp(15px, 3.1vw, 21px)', duration: 94, startAngle: 210, bg: 'radial-gradient(circle at 30% 30%, #b5c6ff, #4f6ef7 58%, #212c7c 100%)', glow: 'rgba(129, 140, 248, 0.7)', message: 'Como o azul profundo de Netuno, é o meu carinho por você: calmo, misterioso e bonito de se perder por uma vida inteira.' }
  ];

  const GALLERY_ITEMS = [
    { caption: 'Uma noite especial para guardar', rotate: '-3deg', floatClass: 'float-slow', gradient: 'linear-gradient(135deg, #1b1f44 0%, #3b264e 52%, #b07484 100%)', imageUrl: 'images/memoria-1.webp' },
    { caption: 'Um carinho que diz tudo', rotate: '2.5deg', floatClass: 'float-delay', gradient: 'linear-gradient(135deg, #142240 0%, #2e3e6e 50%, #c9a47c 100%)', imageUrl: 'images/memoria-2.webp' },
    { caption: 'Celebrando a vida e o nosso amor', rotate: '-2deg', floatClass: 'float-delay', gradient: 'linear-gradient(135deg, #21183c 0%, #4b3159 55%, #e0a7a8 100%)', imageUrl: 'images/memoria-3.webp' },
    { caption: 'Mais um sorriso no nosso universo ♡', rotate: '3deg', floatClass: 'float-slow', gradient: 'linear-gradient(135deg, #111836 0%, #2b2754 48%, #d9b88c 100%)', imageUrl: 'images/memoria-4.webp' }
  ];

  const solarStage = document.getElementById('solar-stage');
  const planetChips = document.getElementById('planet-chips');
  const planetModal = document.getElementById('planet-modal');

  function openPlanetModal(p) {
    const visual = document.getElementById('modal-planet-visual');
    visual.style.background = p.bg;
    visual.style.boxShadow = `0 0 38px ${p.glow}`;
    visual.innerHTML = p.hasRing ? '<span class="saturn-ring"></span>' : '';
    document.getElementById('modal-planet-subtitle').textContent = p.subtitle;
    document.getElementById('modal-planet-name').textContent = p.name;
    document.getElementById('modal-planet-text').textContent = `“${p.message}”`;
    planetModal.classList.remove('hidden');
    planetModal.classList.add('flex');
  }

  PLANETS.forEach((p) => {
    const ring = document.createElement('div');
    ring.className = 'orbit-ring';
    ring.style.width = `${p.orbitPercent}%`;
    ring.style.height = `${p.orbitPercent}%`;

    const spinner = document.createElement('div');
    spinner.className = 'orbit-spinner';
    spinner.style.animationDuration = `${p.duration}s`;
    spinner.style.animationDelay = `-${(p.startAngle / 360) * p.duration}s`;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'planet-btn';
    btn.setAttribute('aria-label', `Abrir mensagem do planeta ${p.name}`);
    btn.style.width = p.size;
    btn.style.height = p.size;
    btn.style.background = p.bg;
    btn.style.boxShadow = `0 0 16px ${p.glow}`;
    btn.addEventListener('click', () => openPlanetModal(p));
    if (p.hasRing) btn.innerHTML = '<span class="saturn-ring"></span>';

    spinner.appendChild(btn);
    ring.appendChild(spinner);
    solarStage.appendChild(ring);

    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'px-3 py-1.5 rounded-full text-[11px] sm:text-xs text-indigo-100/90 border border-champagne/20 bg-midnight/60 hover:bg-champagne/15 hover:text-champagne transition flex items-center gap-1.5';
    chip.innerHTML = `<span class="w-2.5 h-2.5 rounded-full inline-block" style="background:${p.bg}; box-shadow:0 0 6px ${p.glow}"></span>${p.name}`;
    chip.addEventListener('click', () => openPlanetModal(p));
    planetChips.appendChild(chip);
  });

  const toggleOrbitBtn = document.getElementById('toggle-orbit-btn');
  toggleOrbitBtn.addEventListener('click', () => {
    const paused = solarStage.classList.toggle('paused');
    toggleOrbitBtn.textContent = paused ? 'Retomar órbita' : 'Pausar órbita';
  });

  document.getElementById('close-planet-modal').addEventListener('click', () => {
    planetModal.classList.add('hidden');
    planetModal.classList.remove('flex');
  });
  planetModal.addEventListener('click', (e) => {
    if (e.target === planetModal) {
      planetModal.classList.add('hidden');
      planetModal.classList.remove('flex');
    }
  });

  const galleryGrid = document.getElementById('gallery-grid');
  const lightboxModal = document.getElementById('lightbox-modal');

  function openLightbox(item) {
    const content = document.getElementById('lightbox-content');
    content.innerHTML = item.imageUrl
      ? `<img src="${item.imageUrl}" alt="${item.caption}" class="w-full max-h-[70vh] object-contain mx-auto bg-obsidian" />`
      : `<div class="w-full h-80 flex items-center justify-center p-6 text-center" style="background:${item.gradient}"><span class="font-serif italic text-3xl text-champagne">Espaço reservado para uma memória nossa ♡</span></div>`;
    document.getElementById('lightbox-caption').textContent = item.caption;
    lightboxModal.classList.remove('hidden');
    lightboxModal.classList.add('flex');
  }

  function renderGallery() {
    galleryGrid.innerHTML = '';
    GALLERY_ITEMS.forEach((item, index) => {
      const wrapper = document.createElement('div');
      wrapper.className = item.floatClass;

      const card = document.createElement('div');
      card.className = 'polaroid-card flex flex-col';
      card.style.transform = `rotate(${item.rotate})`;

      const frame = document.createElement('div');
      frame.className = 'relative w-full aspect-[4/5] rounded-lg overflow-hidden cursor-pointer group';
      frame.style.background = item.gradient;
      frame.innerHTML = item.imageUrl
        ? `<img src="${item.imageUrl}" alt="${item.caption}" class="w-full h-full object-cover transition duration-500 group-hover:scale-105" />`
        : `<div class="w-full h-full flex flex-col items-center justify-center p-4 text-center text-white/90"><span class="font-serif italic text-lg text-champagne">Nosso Registro ${index + 1}</span><span class="text-[11px] text-white/70 mt-1">Adicione uma foto especial</span></div>`;
      frame.addEventListener('click', () => openLightbox(item));

      const captionInput = document.createElement('input');
      captionInput.type = 'text';
      captionInput.value = item.caption;
      captionInput.className = 'mt-3 bg-transparent text-center font-serif italic text-base text-[#2b2338] focus:outline-none focus:bg-amber-50/80 rounded px-1 py-0.5 w-full';
      captionInput.addEventListener('input', (e) => { item.caption = e.target.value; });

      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = 'image/*';
      fileInput.className = 'hidden';
      fileInput.id = `photo-upload-${index}`;
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => { item.imageUrl = ev.target.result; renderGallery(); };
        reader.readAsDataURL(file);
      });

      const uploadLabel = document.createElement('label');
      uploadLabel.htmlFor = `photo-upload-${index}`;
      uploadLabel.className = 'mt-2 self-center inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium text-[#4b384c] bg-[#f4e7e1] hover:bg-[#ebd3c8] cursor-pointer transition';

      card.append(frame, captionInput, uploadLabel, fileInput);
      wrapper.appendChild(card);
      galleryGrid.appendChild(wrapper);
    });
  }

  document.getElementById('close-lightbox').addEventListener('click', () => {
    lightboxModal.classList.add('hidden');
    lightboxModal.classList.remove('flex');
  });
  renderGallery();

  // Audio Engine (MP3 upload + Web Audio ambient pad)
  const bgAudio = document.getElementById('bg-audio');
  const musicPill = document.getElementById('music-pill');
  let hasCustomAudio = true, isPlaying = false, isMuted = false;
  let audioCtx = null, padGain = null;

  function startAmbientPad() {
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        padGain = audioCtx.createGain();
        padGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
        padGain.connect(audioCtx.destination);
        [174.61, 220.0, 261.63, 329.63, 392.0].forEach((f, idx) => {
          const osc = audioCtx.createOscillator();
          osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(f, audioCtx.currentTime);
          const g = audioCtx.createGain();
          g.gain.setValueAtTime(idx < 2 ? 0.035 : 0.018, audioCtx.currentTime);
          osc.connect(g); g.connect(padGain); osc.start();
        });
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      padGain.gain.setTargetAtTime(isMuted ? 0.0001 : 0.55, audioCtx.currentTime, 0.8);
      isPlaying = true;
      updateMusicUI();
    } catch (_) {}
  }

  function pauseAmbientPad() {
    if (padGain && audioCtx) padGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.35);
  }

  function startMusic() {
    if (hasCustomAudio) {
      pauseAmbientPad();
      bgAudio.muted = isMuted;
      bgAudio.volume = 0;
      bgAudio.play().then(() => {
        isPlaying = true;
        let v = 0;
        const fade = setInterval(() => {
          v = Math.min(0.85, v + 0.05);
          bgAudio.volume = v;
          if (v >= 0.85) clearInterval(fade);
        }, 120);
        updateMusicUI();
      }).catch(startAmbientPad);
    } else {
      startAmbientPad();
    }
  }

  function updateMusicUI() {
    musicPill.classList.toggle('playing', isPlaying && !isMuted);
    document.getElementById('icon-play').classList.toggle('hidden', isPlaying);
    document.getElementById('icon-pause').classList.toggle('hidden', !isPlaying);
    document.getElementById('song-status-display').textContent = isPlaying ? (isMuted ? 'Silenciada' : 'Tocando agora') : 'Pausada';
  }

  document.getElementById('music-toggle-btn').addEventListener('click', () => {
    if (isPlaying) { if (hasCustomAudio) bgAudio.pause(); else pauseAmbientPad(); isPlaying = false; updateMusicUI(); }
    else startMusic();
  });

  document.getElementById('mute-toggle-btn').addEventListener('click', () => {
    isMuted = !isMuted;
    if (hasCustomAudio) bgAudio.muted = isMuted;
    else if (padGain && audioCtx && isPlaying) padGain.gain.setTargetAtTime(isMuted ? 0.0001 : 0.55, audioCtx.currentTime, 0.25);
    document.getElementById('icon-vol-on').classList.toggle('hidden', isMuted);
    document.getElementById('icon-vol-off').classList.toggle('hidden', !isMuted);
    updateMusicUI();
  });

  const musicModal = document.getElementById('music-modal');
  document.querySelectorAll('[data-open-music-modal]').forEach((b) => b.addEventListener('click', () => { musicModal.classList.remove('hidden'); musicModal.classList.add('flex'); }));
  const closeMusicModal = () => { musicModal.classList.add('hidden'); musicModal.classList.remove('flex'); };
  document.getElementById('close-music-modal').addEventListener('click', closeMusicModal);
  document.getElementById('confirm-music-btn').addEventListener('click', closeMusicModal);

  document.getElementById('audio-file-input').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    bgAudio.src = URL.createObjectURL(file);
    hasCustomAudio = true;
    const cleanName = file.name.replace(/\.[^/.]+$/, '');
    document.getElementById('song-title-display').textContent = cleanName;
    document.getElementById('uploaded-file-name').textContent = `Música carregada: ${file.name}`;
    document.getElementById('opening-song-hint').textContent = `Música pronta: “${cleanName}” — tocará ao iniciar a órbita`;
    if (isPlaying) startMusic();
  });

  document.getElementById('use-ambient-btn').addEventListener('click', () => {
    hasCustomAudio = false; bgAudio.pause(); bgAudio.removeAttribute('src');
    document.getElementById('song-title-display').textContent = 'Trilha Cósmica Suave';
    document.getElementById('uploaded-file-name').textContent = 'Usando trilha cósmica suave padrão';
    if (isPlaying) startAmbientPad();
  });

  // Canvas Starfield + Supernova + Fireworks
  const canvas = document.getElementById('cosmos-canvas');
  const ctx = canvas.getContext('2d');
  let W = (canvas.width = window.innerWidth), H = (canvas.height = window.innerHeight);
  let stars = [], shootingStars = [], particles = [];

  const initStars = () => {
    stars = Array.from({ length: Math.min(200, Math.floor((W * H) / 7000)) }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.6 + 0.3,
      a: Math.random() * 0.8 + 0.2, speed: Math.random() * 0.015 + 0.005, phase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.78 ? '#f3d5a5' : Math.random() > 0.55 ? '#e8b4b8' : '#ffffff'
    }));
  };
  initStars();
  window.addEventListener('resize', () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; initStars(); });

  const spawnBurst = (cx, cy, count, power = 10, colors = ['#fff5e6', '#f3d5a5', '#e8b4b8', '#c4b5fd']) => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2, speed = (Math.random() * 0.85 + 0.15) * power;
      particles.push({ x: cx, y: cy, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, r: Math.random() * 3.2 + 0.9, color: colors[i % colors.length], alpha: 1, decay: Math.random() * 0.012 + 0.007, gravity: power > 11 ? 0.025 : 0.045 });
    }
  };

  setInterval(() => {
    if (Math.random() < 0.7) shootingStars.push({ x: Math.random() * W * 0.85, y: Math.random() * H * 0.4, len: Math.random() * 90 + 60, speed: Math.random() * 9 + 7, angle: Math.PI / 5 + Math.random() * 0.15, life: 1 });
  }, 3600);

  (function animateCanvas() {
    ctx.clearRect(0, 0, W, H);
    for (const s of stars) {
      s.phase += s.speed;
      ctx.globalAlpha = s.a * (0.55 + 0.45 * Math.sin(s.phase));
      ctx.fillStyle = s.color;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      st.x += Math.cos(st.angle) * st.speed; st.y += Math.sin(st.angle) * st.speed; st.life -= 0.018;
      ctx.globalAlpha = st.life; ctx.strokeStyle = '#f3d5a5'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(st.x, st.y); ctx.lineTo(st.x - Math.cos(st.angle) * st.len, st.y - Math.sin(st.angle) * st.len); ctx.stroke();
      if (st.life <= 0) shootingStars.splice(i, 1);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy; p.vy += p.gravity; p.vx *= 0.985; p.vy *= 0.985; p.alpha -= p.decay;
      ctx.globalAlpha = Math.max(0, p.alpha); ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      if (p.alpha <= 0) particles.splice(i, 1);
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(animateCanvas);
  })();

  // Supernova Launch
  document.getElementById('start-orbit-btn').addEventListener('click', () => {
    startMusic();
    const flashEl = document.getElementById('supernova-flash');
    const shockwaveEl = document.getElementById('shockwave-ring');
    flashEl.classList.add('active');
    shockwaveEl.classList.add('animate');
    spawnBurst(W / 2, H / 2, 160, 15, ['#fff9eb', '#f3d5a5', '#e8b4b8', '#c4b5fd', '#93c5fd']);
    setTimeout(() => flashEl.classList.remove('active'), 380);
    setTimeout(() => {
      document.getElementById('opening-screen').classList.add('screen-fade-out');
      document.getElementById('main-experience').classList.remove('opacity-0', 'pointer-events-none');
    }, 550);
    setTimeout(() => document.getElementById('opening-screen').classList.add('hidden'), 1500);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
  }, { threshold: 0.2 });
  document.querySelectorAll('.reveal-item').forEach((el) => observer.observe(el));

  let wishCount = 0;
  document.getElementById('wish-btn').addEventListener('click', () => {
    wishCount += 1;
    const msg = document.getElementById('final-wish-message');
    msg.classList.remove('opacity-0', 'translate-y-4');
    document.getElementById('wish-counter-label').textContent = `${wishCount} ${wishCount === 1 ? 'pedido enviado' : 'pedidos enviados'} às estrelas ♡`;
    for (let i = 0; i < 5; i++) {
      setTimeout(() => spawnBurst(W * (0.18 + Math.random() * 0.64), H * (0.18 + Math.random() * 0.45), 65, 7.5), i * 320);
    }
    const host = document.getElementById('floating-wishes');
    for (let i = 0; i < 14; i++) {
      const el = document.createElement('span');
      el.className = 'floating-wish-item';
      el.textContent = ['♡', '✦', '✧', '♥'][i % 4];
      el.style.left = `${10 + Math.random() * 80}%`;
      el.style.fontSize = `${16 + Math.random() * 18}px`;
      el.style.animationDuration = `${4.5 + Math.random() * 3.5}s`;
      el.style.color = i % 2 === 0 ? '#f3d5a5' : '#e8b4b8';
      host.appendChild(el);
      setTimeout(() => el.remove(), 9000);
    }
  });
})();
