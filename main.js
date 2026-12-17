/**
 * KAYROX STUDIOS — Kairo Studios
 * Lógica modular limpia en JavaScript puro para GitHub Pages.
 */

/**
 * Configuración de URLs externas y precarga.
 * Añade aquí los enlaces reales cuando los tengas listos.
 * Mientras estén vacíos (''), los botones mostrarán la ficha informativa.
 */
const STUDIO_URLS = {
  veyraDownload: '',
  veyraRepo: '',
  vixyUrl: '',
  boxshellUrl: '',
  preloadUrls: [
    './assets/aistudio/be62e67be012da3f3f058fcddcb08c92_1b19605d.jpg',
    './assets/aistudio/1797431891480_698b7c03.jpg',
    './assets/aistudio/4166b6c81675816f2cda221c9927c16b_094abd63.jpg',
    './assets/aistudio/a64cfc9a829a077d5f06f6cddb60e99f_d337e83e.jpg',
  ],
};

const MODAL_CONTENT = {
  'veyra-download': {
    kicker: 'Veyra: Missions & Friends · Estado: Listo',
    title: 'Descarga y disponibilidad',
    body: `
      <p>
        <strong>Veyra: Missions &amp; Friends</strong> está completado y operativo dentro del
        ecosistema de Kairo Studios.
      </p>
      <ul class="modal-list">
        <li>Compilación estable v1.0 lista para empaquetado.</li>
        <li>Almacenamiento local inmediato sin cuentas obligatorias.</li>
        <li>Compatible con escritorio y dispositivos móviles.</li>
      </ul>
      <p>
        Añade tu enlace real en <code>STUDIO_URLS.veyraDownload</code> dentro de
        <code>main.js</code> para que este botón inicie la pantalla de carga y abra la URL.
      </p>
    `,
    actionLabel: 'Copiar enlace de release',
    actionToast: 'Enlace placeholder de descarga copiado para Veyra v1.0.',
  },
  'veyra-repo': {
    kicker: 'Veyra: Missions & Friends · Código fuente',
    title: 'Repositorio del proyecto',
    body: `
      <p>
        Estructura preparada para enlazar el repositorio público o privado de
        <strong>Veyra: Missions &amp; Friends</strong> bajo la organización de Kairo Studios.
      </p>
      <ul class="modal-list">
        <li>Módulo principal de misiones y seguimiento diario.</li>
        <li>Gestión de amigos y retos sin telemetría de terceros.</li>
        <li>Activos geométricos en «V» y brújula incluidos.</li>
      </ul>
      <p>
        Configura <code>STUDIO_URLS.veyraRepo</code> en <code>main.js</code> para cargarlo con el
        Loading Screen.
      </p>
    `,
    actionLabel: 'Copiar URL del repositorio',
    actionToast: 'URL placeholder del repositorio de Veyra copiada.',
  },
  'veyra-info': {
    kicker: 'Veyra: Missions & Friends · Ficha técnica',
    title: 'Resumen del ecosistema Veyra',
    body: `
      <p>
        Veyra inaugura el catálogo terminado de <strong>Kairo Studios</strong>. Su objetivo es
        convertir objetivos diarios en misiones compartibles con círculos de confianza,
        manteniendo la rapidez de una app local.
      </p>
      <ul class="modal-list">
        <li>Estado actual: Listo / Disponible.</li>
        <li>Identidad visual: Brújula geométrica y variantes «V» en bucle suave.</li>
        <li>Privacidad: Datos prioritariamente locales.</li>
      </ul>
    `,
    actionLabel: 'Entendido',
    actionToast: null,
  },
  'vixy-info': {
    kicker: 'Vixy : Wave · En desarrollo',
    title: 'Arquitectura 100% Offline-First',
    body: `
      <p>
        <strong>Vixy : Wave</strong> nace como un reproductor de audio puro para quienes conservan
        su biblioteca en almacenamiento local.
      </p>
      <ul class="modal-list">
        <li>Indexación rápida de archivos locales sin subida a servidores.</li>
        <li>Interfaz de onda sonora minimalista optimizada para bajo consumo.</li>
        <li>Módulo opcional futuro para enriquecer carátulas y metadatos sin perder autonomía.</li>
      </ul>
    `,
    actionLabel: 'Cerrar ficha',
    actionToast: null,
  },
  'vixy-roadmap': {
    kicker: 'Vixy : Wave · Proyección técnica',
    title: 'Hoja de ruta de metadatos opcionales',
    body: `
      <p>
        El núcleo de reproducción funcionará siempre sin internet. En fases posteriores, el usuario
        podrá activar consultas puntuales de metadatos bajo demanda.
      </p>
      <ul class="modal-list">
        <li>Fase 1: Motor local estable y listas sin conexión.</li>
        <li>Fase 2: Caché local de letras, carátulas y etiquetas ID3.</li>
        <li>Fase 3: Puente de metadatos desactivable con un toque.</li>
      </ul>
    `,
    actionLabel: 'Cerrar hoja de ruta',
    actionToast: null,
  },
  'boxshell-info': {
    kicker: 'BoxShell · Godot 4 / Android',
    title: 'Diseño de puzzles y ruptura silenciosa',
    body: `
      <p>
        <strong>BoxShell</strong> se construye íntegramente en Godot 4 para Android, sin conexión
        ni anuncios.
      </p>
      <ul class="modal-list">
        <li>Más de 50 mecánicas y niveles entre 2D, 3D e ilusiones ópticas.</li>
        <li>Transiciones espaciales que juegan con la perspectiva del jugador.</li>
        <li>Ruptura silenciosa de reglas sin avisos ni pausas mediante un pantallazo rojo distorsionado.</li>
      </ul>
    `,
    actionLabel: 'Probar ruptura silenciosa',
    actionTriggerGlitch: true,
  },
};

const VARIANT_META = {
  capsule: {
    name: 'V Capsular · Trazo orgánico en bucle',
    desc: 'Sincronizada con la transición cinética K ↔ V',
  },
  compass: {
    name: 'V Brújula · Precisión direccional',
    desc: 'Inspirada en el emblema principal de Veyra',
  },
  split: {
    name: 'V Dual · Geometría modular',
    desc: 'Pensada para insignias compactas e iconos de estado',
  },
};

/**
 * Precarga una lista de URLs (imágenes o enlaces externos) con límite de tiempo seguro.
 */
function preloadUrlResource(url) {
  return new Promise((resolve) => {
    if (!url) {
      resolve();
      return;
    }

    const timer = window.setTimeout(resolve, 2500);
    const done = () => {
      window.clearTimeout(timer);
      resolve();
    };

    if (/\.(jpg|jpeg|png|webp|svg|gif)(\?.*)?$/i.test(url)) {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.onload = done;
      img.onerror = done;
      img.src = url;
      return;
    }

    fetch(url, { mode: 'no-cors', cache: 'default' })
      .then(done)
      .catch(done);
  });
}

/**
 * Controla el Loading Screen inicial, las previsualizaciones y las transiciones a URLs externas.
 */
function createLoadingController() {
  const screen = document.getElementById('loadingScreen');
  const statusEl = document.getElementById('loadingStatusText');
  const barFill = document.getElementById('loadingBarFill');
  const percentEl = document.getElementById('loadingPercent');
  const loopVideo = document.getElementById('loadingLoopVideo');

  if (!screen || !statusEl || !barFill || !percentEl) {
    return {
      runInitial: () => {},
      preview: () => {},
      openUrl: (url) => {
        if (url) window.location.assign(url);
      },
    };
  }

  let currentProgress = 0;
  let rafId = 0;

  const setProgress = (value) => {
    const clamped = Math.max(0, Math.min(100, Math.round(value)));
    currentProgress = clamped;
    barFill.style.transform = `scaleX(${clamped / 100})`;
    percentEl.textContent = `${clamped}%`;
  };

  const animateProgressTo = (target, durationMs) => {
    return new Promise((resolve) => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || durationMs <= 0) {
        setProgress(target);
        resolve();
        return;
      }

      const startValue = currentProgress;
      const startTime = performance.now();

      const step = (now) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        setProgress(startValue + (target - startValue) * eased);
        if (t < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          resolve();
        }
      };

      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(step);
    });
  };

  const showScreen = (statusText) => {
    statusEl.textContent = statusText || 'LOADING SYSTEMS...';
    setProgress(0);
    screen.hidden = false;
    screen.classList.remove('is-hidden');
    document.body.classList.add('is-loading');
    if (loopVideo instanceof HTMLVideoElement) {
      loopVideo.currentTime = 0;
      loopVideo.play().catch(() => {});
    }
  };

  const hideScreen = () => {
    screen.classList.add('is-hidden');
    document.body.classList.remove('is-loading');
    window.setTimeout(() => {
      screen.hidden = true;
    }, 340);
  };

  const runSequence = async ({ statusText, urls = [], minDuration = 1300, onComplete }) => {
    showScreen(statusText);

    const targets = urls.filter(Boolean);
    const total = targets.length;
    let completed = 0;

    const preloadPromise = total
      ? Promise.allSettled(
          targets.map((url) =>
            preloadUrlResource(url).then(() => {
              completed += 1;
              const ratio = 20 + (completed / total) * 65;
              if (ratio > currentProgress) {
                setProgress(ratio);
              }
            })
          )
        )
      : Promise.resolve();

    await animateProgressTo(68, Math.round(minDuration * 0.55));
    await preloadPromise;
    await animateProgressTo(100, Math.round(minDuration * 0.45));

    if (typeof onComplete === 'function') {
      onComplete();
      return;
    }

    hideScreen();
  };

  return {
    runInitial: () => {
      const urls = [
        ...STUDIO_URLS.preloadUrls,
        STUDIO_URLS.veyraDownload,
        STUDIO_URLS.veyraRepo,
        STUDIO_URLS.vixyUrl,
        STUDIO_URLS.boxshellUrl,
      ];
      return runSequence({
        statusText: 'LOADING SYSTEMS...',
        urls,
        minDuration: 1350,
      });
    },
    preview: () => {
      return runSequence({
        statusText: 'LOADING SYSTEMS...',
        urls: STUDIO_URLS.preloadUrls,
        minDuration: 1400,
      });
    },
    openUrl: (url, statusText = 'CARGANDO URL...') => {
      return runSequence({
        statusText,
        urls: [url],
        minDuration: 1000,
        onComplete: () => {
          window.location.assign(url);
        },
      });
    },
  };
}

function initMobileMenu() {
  const toggleBtn = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!toggleBtn || !mobileMenu) return;

  const setOpen = (open) => {
    toggleBtn.setAttribute('aria-expanded', String(open));
    mobileMenu.hidden = !open;
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isExpanded);
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

function initHeroStageSwitcher(loadingController) {
  const tabs = document.querySelectorAll('.stage-tab[data-stage]');
  const loopVideo = document.getElementById('heroLoopVideo');
  const splashImage = document.getElementById('heroSplashImage');
  const stageTitle = document.getElementById('stageTitle');
  const stageSub = document.getElementById('stageSub');
  const replayBtn = document.getElementById('replayLoadingBtn');

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      loadingController.preview();
    });
  }

  if (!tabs.length || !loopVideo || !splashImage || !stageTitle || !stageSub) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-stage');

      tabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      if (target === 'splash') {
        loopVideo.classList.remove('is-active');
        splashImage.classList.add('is-active');
        stageTitle.textContent = 'KAYROX STUDIOS';
        stageSub.textContent = 'Secuencia de arranque del sistema';
      } else {
        splashImage.classList.remove('is-active');
        loopVideo.classList.add('is-active');
        if (loopVideo instanceof HTMLVideoElement) {
          loopVideo.play().catch(() => {});
        }
        stageTitle.textContent = 'Transición K ↔ V';
        stageSub.textContent = 'Identidad cinética del estudio';
      }
    });
  });
}

function initVeyraVariants() {
  const buttons = document.querySelectorAll('.variant-btn');
  const svg = document.getElementById('veyraVariantSvg');
  const nameEl = document.getElementById('variantName');
  const descEl = document.getElementById('variantDesc');

  if (!buttons.length || !svg || !nameEl || !descEl) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const variant = btn.getAttribute('data-variant');
      if (!variant || !VARIANT_META[variant]) return;

      buttons.forEach((item) => item.classList.toggle('is-active', item === btn));

      svg.classList.remove('is-capsule', 'is-compass', 'is-split');
      svg.classList.add(`is-${variant}`);

      nameEl.textContent = VARIANT_META[variant].name;
      descEl.textContent = VARIANT_META[variant].desc;
    });
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast || !message) return;

  toast.textContent = message;
  toast.hidden = false;

  window.clearTimeout(Number(toast.dataset.timerId || 0));
  const timerId = window.setTimeout(() => {
    toast.hidden = true;
  }, 2800);
  toast.dataset.timerId = String(timerId);
}

function triggerBoxShellGlitch() {
  const overlay = document.getElementById('glitchOverlay');
  if (!overlay) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  overlay.hidden = false;
  overlay.classList.remove('is-active');

  if (!prefersReduced) {
    void overlay.offsetWidth;
    overlay.classList.add('is-active');
  }

  window.setTimeout(() => {
    overlay.classList.remove('is-active');
    overlay.hidden = true;
  }, prefersReduced ? 350 : 420);
}

function initModalSystem(loadingController) {
  const modal = document.getElementById('projectModal');
  const kickerEl = document.getElementById('modalKicker');
  const titleEl = document.getElementById('modalTitle');
  const bodyEl = document.getElementById('modalBody');
  const footerEl = document.getElementById('modalFooter');
  const closeBtn = document.getElementById('modalCloseBtn');

  if (!modal || !kickerEl || !titleEl || !bodyEl || !footerEl || !closeBtn) return;

  let lastFocused = null;

  const closeModal = () => {
    modal.hidden = true;
    if (lastFocused instanceof HTMLElement) {
      lastFocused.focus();
    }
  };

  const openModal = (key) => {
    const entry = MODAL_CONTENT[key];
    if (!entry) return;

    lastFocused = document.activeElement;
    kickerEl.textContent = entry.kicker;
    titleEl.textContent = entry.title;
    bodyEl.innerHTML = entry.body;
    footerEl.innerHTML = '';

    const primaryBtn = document.createElement('button');
    primaryBtn.type = 'button';
    primaryBtn.className = 'btn btn-primary btn-sm';
    primaryBtn.textContent = entry.actionLabel;
    primaryBtn.addEventListener('click', () => {
      closeModal();
      if (entry.actionTriggerGlitch) {
        triggerBoxShellGlitch();
      } else if (entry.actionToast) {
        showToast(entry.actionToast);
      }
    });

    const dismissBtn = document.createElement('button');
    dismissBtn.type = 'button';
    dismissBtn.className = 'btn btn-ghost btn-sm';
    dismissBtn.textContent = 'Cerrar';
    dismissBtn.addEventListener('click', closeModal);

    footerEl.append(dismissBtn, primaryBtn);
    modal.hidden = false;
    closeBtn.focus();
  };

  document.querySelectorAll('[data-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const urlKey = trigger.getAttribute('data-url-key');
      const configuredUrl = urlKey ? STUDIO_URLS[urlKey] : '';

      // Si hay una URL configurada para este botón, carga usando el Loading Screen
      if (typeof configuredUrl === 'string' && configuredUrl.trim() !== '') {
        loadingController.openUrl(configuredUrl.trim(), 'CARGANDO URL...');
        return;
      }

      const key = trigger.getAttribute('data-modal');
      if (key) openModal(key);
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

function initBoxShellGlitchButton() {
  const btn = document.getElementById('triggerGlitchBtn');
  if (!btn) return;
  btn.addEventListener('click', triggerBoxShellGlitch);
}

document.addEventListener('DOMContentLoaded', () => {
  const loadingController = createLoadingController();
  loadingController.runInitial();

  initMobileMenu();
  initHeroStageSwitcher(loadingController);
  initVeyraVariants();
  initModalSystem(loadingController);
  initBoxShellGlitchButton();
});
