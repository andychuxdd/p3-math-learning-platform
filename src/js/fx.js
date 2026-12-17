// 遊戲戰鬥音效合成器 (Web Audio API) + 跨舞台角色攻擊動畫引擎 (HTML5 Canvas) + 煙花特效
(function() {
  let audioCtx = null;
  let muted = false;

  function getCtx() {
    if (muted) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, type, duration, delay = 0, vol = 0.15, slideToFreq = null) {
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideToFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function fireConfetti(burstCount = 85) {
    let canvas = document.getElementById("fx-confetti-canvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "fx-confetti-canvas";
      canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;";
      document.body.appendChild(canvas);
    }
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#22c55e", "#eab308", "#38bdf8", "#f97316", "#a855f7", "#ef4444"];
    const particles = [];
    for (let i = 0; i < burstCount; i++) {
      particles.push({
        x: canvas.width * (0.3 + Math.random() * 0.4),
        y: canvas.height * 0.32,
        vx: (Math.random() - 0.5) * 15,
        vy: -Math.random() * 14 - 4,
        size: 6 + Math.random() * 7,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1.0
      });
    }

    function step() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (let p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.36;
        p.vx *= 0.985;
        p.rot += p.vrot;
        p.life -= 0.014;
        if (p.life > 0 && p.y < canvas.height + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        }
      }
      if (alive) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(step);
  }

  // =========================================================================
  // 跨舞台角色專屬攻擊動畫引擎（自動量測勇者與魔王實際座標，適應任何視窗大小！）
  // =========================================================================
  function playBattleAttackAnimation({ mode = "crit", hero = {}, damage = 100 } = {}) {
    const arena = document.getElementById("rpg-battle-stage");
    const heroImg = document.getElementById("arena-hero-img");
    const bossImg = document.getElementById("arena-boss-img");
    if (!arena || !heroImg || !bossImg) return;

    const arenaRect = arena.getBoundingClientRect();
    const hRect = heroImg.getBoundingClientRect();
    const bRect = bossImg.getBoundingClientRect();

    const startX = hRect.left - arenaRect.left + hRect.width * 0.75;
    const startY = hRect.top - arenaRect.top + hRect.height * 0.5;
    const endX = bRect.left - arenaRect.left + bRect.width * 0.38;
    const endY = bRect.top - arenaRect.top + bRect.height * 0.5;

    const mainColor = hero.fxColor || "#f59e0b";
    const glowColor = hero.fxGlow || "#fde047";
    const fxType = hero.fxType || "star";

    // 建立覆蓋於戰鬥舞台上的特效 Canvas
    const oldCanvas = arena.querySelector(".arena-fx-canvas");
    if (oldCanvas) oldCanvas.remove();

    const canvas = document.createElement("canvas");
    canvas.className = "arena-fx-canvas";
    canvas.width = Math.max(300, Math.round(arenaRect.width));
    canvas.height = Math.max(140, Math.round(arenaRect.height));
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:25;";
    arena.appendChild(canvas);

    // 顯示角色招式名稱氣泡
    const oldShout = arena.querySelector(".skill-shout-pill");
    if (oldShout) oldShout.remove();
    const shout = document.createElement("div");
    shout.className = "skill-shout-pill";
    shout.style.borderColor = mainColor;
    shout.textContent = mode === "block"
      ? `${hero.weaponEmoji || "⚔️"} 攻擊被魔王護盾擋下！`
      : `${hero.weaponEmoji || "⚔️"} ${hero.skillName || "勇者斬擊"}！`;
    arena.appendChild(shout);
    setTimeout(() => { if (shout.parentNode) shout.remove(); }, 1150);

    // 勇者衝刺動作
    heroImg.classList.remove("hero-lunge");
    void heroImg.offsetWidth;
    heroImg.classList.add("hero-lunge");

    const ctx = canvas.getContext("2d");
    const flightDuration = 340; // 飛行毫秒
    const impactDuration = 560; // 命中爆炸／斬擊毫秒
    const t0 = performance.now();

    const trailParticles = [];
    const sparkParticles = [];
    let impactTriggered = false;

    function triggerImpact() {
      impactTriggered = true;
      if (mode === "crit" || mode === "followup") {
        // 魔王震動閃紅光 + 舞台震動
        bossImg.classList.remove("boss-hit-shake");
        arena.classList.remove("arena-shake-anim");
        void bossImg.offsetWidth;
        bossImg.classList.add("boss-hit-shake");
        if (mode === "crit") arena.classList.add("arena-shake-anim");

        // 產生命中爆炸火花粒子
        const count = mode === "crit" ? 30 : 18;
        for (let i = 0; i < count; i++) {
          const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
          const spd = (mode === "crit" ? 3.5 : 2.5) + Math.random() * 5.5;
          sparkParticles.push({
            x: endX,
            y: endY,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            r: 3 + Math.random() * 4.5,
            color: i % 2 === 0 ? mainColor : glowColor
          });
        }
      } else {
        // 格擋反彈粒子
        for (let i = 0; i < 14; i++) {
          const ang = Math.PI * (0.65 + Math.random() * 0.7);
          const spd = 2.5 + Math.random() * 4;
          sparkParticles.push({
            x: endX - 18,
            y: endY,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            r: 2.5 + Math.random() * 3,
            color: "#38bdf8"
          });
        }
      }
    }

    function drawStar(cx, cy, spikes, outerR, innerR, rot) {
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = rot + (i * Math.PI) / spikes;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
    }

    function frame(now) {
      const elapsed = now - t0;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (elapsed <= flightDuration) {
        // 階段一：角色專屬能量投射物高速飛向魔王
        const p = Math.min(1, elapsed / flightDuration);
        const ease = 1 - Math.pow(1 - p, 2);
        const curX = startX + (endX - startX) * ease;
        const curY = startY + (endY - startY) * ease - Math.sin(p * Math.PI) * 16;

        // 加入彗星尾跡粒子
        for (let k = 0; k < 2; k++) {
          trailParticles.push({
            x: curX + (Math.random() - 0.5) * 10,
            y: curY + (Math.random() - 0.5) * 10,
            r: 4 + Math.random() * 5,
            life: 1.0,
            color: k === 0 ? mainColor : glowColor
          });
        }

        // 雷射型角色同時畫貫穿能量束
        if (fxType === "laser" || fxType === "dragon") {
          ctx.save();
          ctx.strokeStyle = glowColor;
          ctx.shadowColor = mainColor;
          ctx.shadowBlur = 16;
          ctx.lineWidth = 10 * (1 - p * 0.3);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.lineTo(curX, curY);
          ctx.stroke();
          ctx.restore();
        }

        // 繪製飛行投射物本體
        ctx.save();
        ctx.translate(curX, curY);
        ctx.shadowColor = mainColor;
        ctx.shadowBlur = 18;
        ctx.fillStyle = glowColor;

        const angle = Math.atan2(endY - startY, endX - startX);
        if (fxType === "slash") {
          // 半月形劍氣波
          ctx.rotate(angle);
          ctx.beginPath();
          ctx.arc(0, 0, 22, -Math.PI * 0.45, Math.PI * 0.45, false);
          ctx.arc(-8, 0, 18, Math.PI * 0.4, -Math.PI * 0.4, true);
          ctx.closePath();
          ctx.fill();
        } else if (fxType === "arrow") {
          // 光箭
          ctx.rotate(angle);
          ctx.fillStyle = mainColor;
          ctx.fillRect(-20, -3, 30, 6);
          ctx.fillStyle = glowColor;
          ctx.beginPath();
          ctx.moveTo(18, 0);
          ctx.lineTo(2, -11);
          ctx.lineTo(2, 11);
          ctx.closePath();
          ctx.fill();
        } else {
          // 旋轉星光彈／能量球
          drawStar(0, 0, 5, 18, 8, elapsed * 0.015);
        }
        ctx.restore();
      } else {
        if (!impactTriggered) triggerImpact();
        const impElapsed = elapsed - flightDuration;
        const ip = Math.min(1, impElapsed / impactDuration);

        if (mode === "crit" || mode === "followup") {
          // 階段二：命中魔王震波環 + 十字斬擊光痕
          ctx.save();
          ctx.translate(endX, endY);
          ctx.globalAlpha = Math.max(0, 1 - ip);

          // 擴散震波光環
          ctx.strokeStyle = mainColor;
          ctx.shadowColor = glowColor;
          ctx.shadowBlur = 20;
          ctx.lineWidth = Math.max(2, 9 * (1 - ip));
          ctx.beginPath();
          ctx.arc(0, 0, 16 + ip * (mode === "crit" ? 68 : 46), 0, Math.PI * 2);
          ctx.stroke();

          // 十字能量斬擊紋 (X-Slash)
          const slashLen = (mode === "crit" ? 54 : 38) * Math.min(1, ip * 2.4);
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = Math.max(1.5, 7 * (1 - ip));
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-slashLen, -slashLen);
          ctx.lineTo(slashLen, slashLen);
          if (mode === "crit") {
            ctx.moveTo(slashLen, -slashLen);
            ctx.lineTo(-slashLen, slashLen);
          }
          ctx.stroke();
          ctx.restore();
        } else {
          // 魔王六角能量護盾格擋特效
          ctx.save();
          ctx.translate(endX - 14, endY);
          ctx.globalAlpha = Math.max(0, 1 - ip);
          ctx.strokeStyle = "#38bdf8";
          ctx.fillStyle = "rgba(56, 189, 248, 0.22)";
          ctx.lineWidth = 4;
          ctx.beginPath();
          for (let s = 0; s < 6; s++) {
            const a = (s * Math.PI) / 3;
            const rx = Math.cos(a) * 42;
            const ry = Math.sin(a) * 42;
            if (s === 0) ctx.moveTo(rx, ry);
            else ctx.lineTo(rx, ry);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }

      // 更新並繪製尾跡粒子
      for (let t of trailParticles) {
        t.life -= 0.07;
        if (t.life > 0) {
          ctx.save();
          ctx.globalAlpha = t.life;
          ctx.fillStyle = t.color;
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.r * t.life, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // 更新並繪製爆炸火花粒子
      for (let sp of sparkParticles) {
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.94;
        sp.vy *= 0.94;
        sp.r *= 0.95;
        if (sp.r > 0.5) {
          ctx.save();
          ctx.fillStyle = sp.color;
          ctx.shadowColor = sp.color;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      if (elapsed < flightDuration + impactDuration) {
        requestAnimationFrame(frame);
      } else {
        if (canvas.parentNode) canvas.remove();
      }
    }

    requestAnimationFrame(frame);
  }

  window.GameFX = {
    isMuted: () => muted,
    toggleMute: () => { muted = !muted; return muted; },
    playBattleAttackAnimation: playBattleAttackAnimation,
    playCorrectFirst(hero) {
      playTone(880, "sawtooth", 0.09, 0, 0.14, 220);
      playTone(150, "square", 0.14, 0.07, 0.18, 65);
      playTone(587.33, "triangle", 0.14, 0.16, 0.14);
      playTone(880, "triangle", 0.22, 0.24, 0.15);
      fireConfetti(28);
      setTimeout(() => playBattleAttackAnimation({ mode: "crit", hero: hero || {}, damage: 100 }), 25);
    },
    playCorrectSecond(hero) {
      playTone(660, "sawtooth", 0.08, 0, 0.12, 240);
      playTone(440, "triangle", 0.12, 0.10, 0.13);
      playTone(659.25, "triangle", 0.20, 0.18, 0.13);
      fireConfetti(16);
      setTimeout(() => playBattleAttackAnimation({ mode: "followup", hero: hero || {}, damage: 60 }), 25);
    },
    playHintPrompt(hero) {
      playTone(320, "triangle", 0.12, 0, 0.12, 240);
      playTone(493.88, "sine", 0.16, 0.14, 0.10);
      setTimeout(() => playBattleAttackAnimation({ mode: "block", hero: hero || {}, damage: 0 }), 25);
    },
    playRevealAnswer(hero) {
      playTone(260, "sine", 0.16, 0, 0.11);
      playTone(210, "sine", 0.22, 0.14, 0.11);
      setTimeout(() => playBattleAttackAnimation({ mode: "block", hero: hero || {}, damage: 0 }), 25);
    },
    playVictory() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => playTone(n, "triangle", 0.24, idx * 0.11, 0.17));
      fireConfetti(130);
    }
  };
})();
