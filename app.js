/* ==========================================================================
   NoMetaNoMate — Portfolio ASCII
   JavaScript vanilla, sans dépendance.
   Sommaire : 01 Données · 02 Utilitaires · 03 Thème · 04 Header
              05 Révélations au scroll · 06 Aperçu au survol · 07 Filtres
              08 Modale · 09 Sphère ASCII du hero
   ========================================================================== */
(function () {
  'use strict';

  window.__NMM_READY = true;

  /* ── 01 · Données des pièces ──────────────────────────────────────────── */
  var PIECES = [
    {
      id: 'scarlet-darkness',
      num: '01',
      title: { lead: 'Scarlet', accent: 'Darkness' },
      category: 'original',
      description: 'Une silhouette d’argent se découpe dans une nuée de braises rouges. Entre figure et abstraction, cette pièce originale joue sur la tension du contraste et le vertige de la trame.',
      tags: ['Original', 'Rouge', 'Silhouette', 'Abstrait'],
      file: 'scarlet-darkness-ascii-1080p.mp4',
      poster: 'assets/posters/scarlet-darkness.webp',
      format: 'MP4 · H.264 · 30 i/s',
      resolution: '1920 × 1080',
      duration: '12,1 s',
      size: '13,7 Mo',
      credit: 'Création originale.'
    },
    {
      id: 'aurora',
      num: '02',
      title: { lead: 'Aurora', accent: 'Boréale' },
      category: 'nature-espace',
      description: 'Une aurore boréale se déploie en caractères verts et améthyste au-dessus d’une ligne de crête. La lumière ondule, la grille tient.',
      tags: ['Nature', 'Aurore', 'Vert', 'Nuit'],
      file: 'aurora-ascii-1080p.mp4',
      poster: 'assets/posters/aurora.webp',
      format: 'MP4 · H.264 · 30 i/s',
      resolution: '1920 × 1080',
      duration: '10,0 s',
      size: '10,6 Mo',
      credit: ''
    },
    {
      id: 'malenia',
      num: '03',
      title: { lead: 'Malenia', accent: 'l’Écarlate' },
      category: 'dark-fantasy',
      description: 'Malenia avance dans un champ de cendres, cape écarlate et armure d’argent. La pièce maîtresse de la série, gravée en 4K, à la frontière du textile et du code.',
      tags: ['Dark Fantasy', 'Elden Ring', 'Écarlate', '4K'],
      file: 'malenia-ascii-4k.mp4',
      poster: 'assets/posters/malenia.webp',
      format: 'MP4 · H.264 · 30 i/s',
      resolution: '3840 × 2160',
      duration: '16,5 s',
      size: '44,8 Mo',
      credit: 'Personnage : Malenia — Elden Ring (FromSoftware).'
    },
    {
      id: 'goth-girl',
      num: '04',
      title: { lead: 'Goth Girl', accent: 'Violette' },
      category: 'dark-fantasy',
      description: 'Un portrait gothique sculpté dans un maillage de points violet et argent. Le regard demeure, spectral, derrière la trame.',
      tags: ['Dark Fantasy', 'Portrait', 'Violet', 'Gothique'],
      file: 'goth-girl-violet-moewalls-com-ascii-couleurs-1080p.mp4',
      poster: 'assets/posters/goth-girl.webp',
      format: 'MP4 · H.264 · 60 i/s',
      resolution: '1920 × 1080',
      duration: '7,2 s',
      size: '11,2 Mo',
      credit: 'Trame source : moewalls.com.'
    },
    {
      id: 'blackhole',
      num: '05',
      title: { lead: 'Singularité', accent: 'Dorée' },
      category: 'nature-espace',
      description: 'La lumière se courbe autour d’un disque d’accrétion ambré ; au centre, le vide. Une étude de gravité et d’équilibre, entièrement composée de caractères.',
      tags: ['Espace', 'Or', 'Gravité', 'Orbite'],
      file: 'blackhole-ascii-1080p.mp4',
      poster: 'assets/posters/blackhole.webp',
      format: 'MP4 · H.264 · 30 i/s',
      resolution: '1920 × 1080',
      duration: '10,0 s',
      size: '10,7 Mo',
      credit: ''
    },
    {
      id: 'madara',
      num: '06',
      title: { lead: 'Madara', accent: 'Uchiha' },
      category: 'anime',
      description: 'Le fondateur du clan Uchiha fixe l’objectif, réduit à une trame d’argent sur fond de nuit. Un portrait monochrome, dense et magnétique.',
      tags: ['Anime', 'Naruto', 'Monochrome', 'Portrait'],
      file: 'madara-uchiha-silver-surfer-moewalls-com-ascii-couleurs-1080p.mp4',
      poster: 'assets/posters/madara.webp',
      format: 'MP4 · H.264 · 60 i/s',
      resolution: '1920 × 1080',
      duration: '15,3 s',
      size: '27,5 Mo',
      credit: 'Personnage : Madara Uchiha — Naruto (Masashi Kishimoto) · trame source : moewalls.com.'
    },
    {
      id: 'betta-fish',
      num: '07',
      title: { lead: 'Betta', accent: 'Nocturne' },
      category: 'nature-espace',
      description: 'Un combattant traverse l’obscurité, nageoires déployées comme une calligraphie rose et vert acide. Un ballet liquide suspendu entre deux caractères.',
      tags: ['Nature', 'Betta', 'Rose', 'Fluide'],
      file: 'betta-fish-ascii-1080p.mp4',
      poster: 'assets/posters/betta-fish.webp',
      format: 'MP4 · H.264 · 30 i/s',
      resolution: '1920 × 1080',
      duration: '10,0 s',
      size: '8,3 Mo',
      credit: ''
    },
    {
      id: 'vegeta',
      num: '08',
      title: { lead: 'Vegeta', accent: 'Ultra Ego' },
      category: 'anime',
      description: 'La fierté du prince des Saiyans embrase la trame en ondes violettes. Une composition dense, presque électrique, portée par un mouvement perpétuel.',
      tags: ['Anime', 'Dragon Ball', 'Violet', 'Énergie'],
      file: 'vegeta-ultra-ego-ascii-1080p.mp4',
      poster: 'assets/posters/vegeta.webp',
      format: 'MP4 · H.264 · 30 i/s',
      resolution: '1920 × 1080',
      duration: '19,4 s',
      size: '34,2 Mo',
      credit: 'Personnage : Vegeta — Dragon Ball (Akira Toriyama).'
    },
    {
      id: 'jellyfish',
      num: '09',
      title: { lead: 'Méduse', accent: 'Fantôme' },
      category: 'nature-espace',
      description: 'Une méduse translucide pulse dans le noir, tentacules de cyan et de magenta. Un organisme lumineux né du code, en dérive lente.',
      tags: ['Nature', 'Méduse', 'Cyan', 'Biologie'],
      file: 'jellyfish-ascii-1080p.mp4',
      poster: 'assets/posters/jellyfish.webp',
      format: 'MP4 · H.264 · 30 i/s',
      resolution: '1920 × 1080',
      duration: '10,0 s',
      size: '8,1 Mo',
      credit: ''
    }
  ];

  var CATEGORY_LABELS = {
    'original': 'Original',
    'anime': 'Anime',
    'dark-fantasy': 'Dark Fantasy',
    'nature-espace': 'Nature/Espace'
  };

  var FILTER_LABELS = {
    'all': 'Tout',
    'original': 'Original',
    'anime': 'Anime',
    'dark-fantasy': 'Dark Fantasy',
    'nature-espace': 'Nature/Espace'
  };

  /* ── 02 · Utilitaires & raccourcis ────────────────────────────────────── */
  function $(selector, scope) { return (scope || document).querySelector(selector); }
  function $all(selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); }

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ── 03 · Thème clair / sombre ────────────────────────────────────────── */
  var THEME_KEY = 'nmm-theme';
  var themeToggle = $('#theme-toggle');
  var themeToggleLabel = $('#theme-toggle-label');
  var metaThemeColor = $('#meta-theme-color');
  var themeTransitionTimer = 0;

  function applyTheme(theme, options) {
    options = options || {};
    var isLight = theme === 'light';

    if (options.animate && !reduceMotion.matches) {
      root.classList.add('theme-transition');
      window.clearTimeout(themeTransitionTimer);
      themeTransitionTimer = window.setTimeout(function () {
        root.classList.remove('theme-transition');
      }, 480);
    }

    root.dataset.theme = theme;
    if (themeToggle) themeToggle.setAttribute('aria-checked', String(isLight));
    if (themeToggleLabel) themeToggleLabel.textContent = isLight ? 'Clair' : 'Sombre';
    if (metaThemeColor) metaThemeColor.setAttribute('content', isLight ? '#F2F0EA' : '#070707');

    if (options.persist) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* stockage indisponible */ }
    }
  }

  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(next, { persist: true, animate: true });
    });
  }

  /* ── 04 · Header au scroll ────────────────────────────────────────────── */
  var header = $('#site-header');
  var headerTicking = false;

  function refreshHeader() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
    headerTicking = false;
  }
  window.addEventListener('scroll', function () {
    if (headerTicking) return;
    headerTicking = true;
    window.requestAnimationFrame(refreshHeader);
  }, { passive: true });
  refreshHeader();

  /* ── 05 · Révélations au scroll ───────────────────────────────────────── */
  var revealElements = $all('[data-reveal]');

  function revealAll() {
    revealElements.forEach(function (el) { el.classList.add('is-visible'); });
  }

  if (!('IntersectionObserver' in window) || reduceMotion.matches) {
    revealAll();
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -7% 0px' });
    revealElements.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ── 06 · Aperçu vidéo au survol ──────────────────────────────────────── */
  var pieces = $all('.piece');
  var previewStates = new WeakMap();
  var activePreview = null;
  var modalIsOpen = false; // déclaré ici, utilisé par les aperçus et la modale

  function stopPreview(piece) {
    var state = previewStates.get(piece);
    if (!state) return;
    var video = $('.piece__video', piece);

    if (state.timer) {
      window.clearTimeout(state.timer);
      state.timer = 0;
    }
    state.playToken += 1;
    piece.classList.remove('is-playing', 'is-loading');
    if (activePreview === piece) activePreview = null;
    if (!video) return;

    video.pause();
    if (state.used) {
      state.used = false;
      try {
        // Retire complètement la source : le navigateur libère le tampon réseau,
        // annule les requêtes en cours et réaffiche le poster. Aucun octet de la
        // vidéo n'est conservé tant que la souris ne survole pas la carte.
        video.removeAttribute('src');
        video.load();
      } catch (e) { /* ignoré */ }
    }
  }

  function stopAllPreviews() {
    pieces.forEach(stopPreview);
    activePreview = null;
  }

  function startPreview(piece) {
    if (!finePointer.matches || reduceMotion.matches || modalIsOpen) return;
    var state = previewStates.get(piece);
    var video = $('.piece__video', piece);
    if (!state || !video) return;

    if (activePreview && activePreview !== piece) stopPreview(activePreview);

    activePreview = piece;
    state.used = true;
    state.playToken += 1;
    var token = state.playToken;

    video.muted = true;
    video.defaultMuted = true;

    // Chargement paresseux : la source MP4 n'est attachée qu'au premier survol.
    // Le preload="metadata" de la balise évite de télécharger le fichier entier.
    if (!video.getAttribute('src')) {
      var source = video.dataset.src;
      if (!source) return;
      video.src = encodeURI(source);
      video.load();
    }
    piece.classList.add('is-loading');

    var playPromise;
    try {
      playPromise = video.play();
    } catch (err) {
      piece.classList.remove('is-loading');
      piece.classList.add('is-error');
      if (activePreview === piece) activePreview = null;
      return;
    }

    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(function () {
        if (activePreview === piece && state.playToken === token && !modalIsOpen) {
          piece.classList.remove('is-loading');
          piece.classList.add('is-playing');
        } else {
          try { video.pause(); } catch (e) { /* ignoré */ }
        }
      }).catch(function () {
        if (state.playToken !== token) return;
        piece.classList.remove('is-loading');
        piece.classList.add('is-error');
        piece.classList.remove('is-playing');
        if (activePreview === piece) activePreview = null;
      });
    } else if (activePreview === piece && state.playToken === token) {
      piece.classList.remove('is-loading');
      piece.classList.add('is-playing');
    }
  }

  pieces.forEach(function (piece) {
    var state = { timer: 0, used: false, playToken: 0 };
    previewStates.set(piece, state);

    piece.addEventListener('pointerenter', function (event) {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      if (!finePointer.matches) return;
      if (state.timer) window.clearTimeout(state.timer);
      state.timer = window.setTimeout(function () {
        state.timer = 0;
        startPreview(piece);
      }, 140);
    });

    piece.addEventListener('pointerleave', function () { stopPreview(piece); });
    piece.addEventListener('pointercancel', function () { stopPreview(piece); });
  });

  window.addEventListener('blur', stopAllPreviews);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopAllPreviews();
  });

  /* ── 07 · Filtres par catégorie ───────────────────────────────────────── */
  var filterButtons = $all('.filter');
  var visibleCountEl = $('#visible-count');
  var filterStatusEl = $('#filter-status');
  var galleryGrid = $('#gallery-grid');
  var currentFilter = 'all';

  if (galleryGrid) {
    galleryGrid.addEventListener('animationend', function (event) {
      if (event.animationName === 'piece-in' && event.target.classList) {
        event.target.classList.remove('is-entering');
      }
    });
  }

  function applyFilterState(filter) {
    currentFilter = filter;
    filterButtons.forEach(function (button) {
      var isActive = button.dataset.filter === filter;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    stopAllPreviews();

    var shown = 0;
    var viewportH = window.innerHeight || document.documentElement.clientHeight;
    pieces.forEach(function (piece) {
      var matches = filter === 'all' || piece.dataset.category === filter;
      piece.hidden = !matches;
      piece.classList.remove('is-entering');
      if (!matches) return;
      shown += 1;
      // Les cartes qui réapparaissent dans le viewport doivent être visibles immédiatement.
      if (!piece.classList.contains('is-visible')) {
        var rect = piece.getBoundingClientRect();
        if (rect.top < viewportH * 0.96 && rect.bottom > 0) piece.classList.add('is-visible');
      }
    });

    if (visibleCountEl) visibleCountEl.textContent = String(shown).padStart(2, '0');
    if (filterStatusEl) {
      filterStatusEl.textContent = shown + ' pièce' + (shown > 1 ? 's' : '') + ' affichée' + (shown > 1 ? 's' : '') +
        ' sur 9 — ' + (FILTER_LABELS[filter] || filter) + '.';
    }
    return shown;
  }

  function setFilter(filter, animate) {
    if (filter === currentFilter) return;
    var canViewTransition = animate !== false && !reduceMotion.matches &&
      typeof document.startViewTransition === 'function';

    if (canViewTransition) {
      document.startViewTransition(function () { applyFilterState(filter); });
      return;
    }

    applyFilterState(filter);
    if (reduceMotion.matches) return;

    // Fallback : petite animation d'entrée sur les cartes nouvellement affichées.
    var index = 0;
    pieces.forEach(function (piece) {
      if (piece.hidden) return;
      piece.classList.remove('is-entering');
      // Force le redémarrage de l'animation sans déclencher de reflow global.
      void piece.offsetWidth;
      piece.style.setProperty('animation-delay', Math.min(index * 45, 220) + 'ms');
      piece.classList.add('is-entering');
      index += 1;
    });
  }

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () { setFilter(button.dataset.filter); });
  });

  /* ── 08 · Modale plein écran ──────────────────────────────────────────── */
  var modal = $('#piece-modal');
  var modalVideo = $('#modal-video');
  var modalFallback = $('#modal-fallback');
  var modalClose = $('#modal-close');
  var modalPrev = $('#modal-prev');
  var modalNext = $('#modal-next');
  var modalIndexEl = $('#modal-index');
  var modalCategory = $('#modal-category');
  var modalTitle = $('#modal-title');
  var modalDesc = $('#modal-desc');
  var modalTags = $('#modal-tags');
  var modalSpecs = $('#modal-specs');
  var modalDownload = $('#modal-download');
  var modalDownloadMeta = $('#modal-download-meta');
  var modalCredit = $('#modal-credit');
  var modalPrevTitle = $('#modal-prev-title');
  var modalNextTitle = $('#modal-next-title');
  var modalInfoScroll = $('#modal-info-scroll');
  var modalContent = $('.modal__content', modal);
  var modalStatus = $('#modal-status');
  var modalStatusDot = $('#modal-status-dot');
  var modalTime = $('#modal-time');

  var modalIndex = 0;
  var modalCurrentId = null;
  var modalLoadToken = 0;
  var ignorePauseUntil = 0;
  var modalAudioBlocked = false;

  /* Son : préférence globale, coupée par défaut, jamais de lecture sonore au survol. */
  var SOUND_KEY = 'nmm-sound';
  var soundButtons = $all('[data-sound-toggle]');
  var soundEnabled = false;
  try { soundEnabled = localStorage.getItem(SOUND_KEY) === 'on'; } catch (e) { /* stockage indisponible */ }

  function refreshSoundUI() {
    var live = Boolean(soundEnabled && modalIsOpen && modalVideo && !modalVideo.muted && !modalVideo.paused && !modalVideo.ended);
    soundButtons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(soundEnabled));
      button.classList.toggle('is-live', live);
    });
  }

  soundButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      soundEnabled = !soundEnabled;
      try { localStorage.setItem(SOUND_KEY, soundEnabled ? 'on' : 'off'); } catch (e) { /* ignoré */ }
      if (modalIsOpen && modalVideo) {
        modalAudioBlocked = false;
        modalVideo.muted = !soundEnabled;
      }
      refreshSoundUI();
    });
  });
  refreshSoundUI();

  function formatTime(seconds) {
    if (!isFinite(seconds) || seconds < 0) return '00:00';
    var total = Math.floor(seconds);
    var mins = Math.floor(total / 60);
    var secs = total % 60;
    return (mins < 10 ? '0' : '') + mins + ':' + (secs < 10 ? '0' : '') + secs;
  }

  function setModalStatus(text, live) {
    if (modalStatus) modalStatus.textContent = text;
    if (modalStatusDot) modalStatusDot.classList.toggle('is-live', Boolean(live));
  }

  function refreshModalTime() {
    if (!modalTime || !modalVideo) return;
    var duration = isFinite(modalVideo.duration) ? modalVideo.duration : 0;
    modalTime.textContent = formatTime(modalVideo.currentTime) + ' / ' + formatTime(duration);
  }

  function fullTitle(piece) {
    return piece.title.lead + ' ' + piece.title.accent;
  }

  function loadModalVideo(piece) {
    modalLoadToken += 1;
    var token = modalLoadToken;
    ignorePauseUntil = performance.now() + 220;
    modalAudioBlocked = false;

    if (modalFallback) modalFallback.hidden = true;
    try { modalVideo.pause(); } catch (e) { /* ignoré */ }

    modalVideo.poster = piece.poster;
    modalVideo.src = encodeURI(piece.file);
    modalVideo.muted = !soundEnabled;
    modalVideo.load();
    modalVideo.muted = !soundEnabled;
    refreshSoundUI();

    if (modalTime) modalTime.textContent = '00:00 / 00:00';
    setModalStatus('Chargement…', false);

    var playPromise;
    try {
      playPromise = modalVideo.play();
    } catch (err) {
      setModalStatus('Prête à lire', false);
      refreshSoundUI();
      return;
    }

    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(function () {
        if (token === modalLoadToken && modalIsOpen) {
          modalVideo.loop = true;
          setModalStatus('Lecture en cours', true);
          refreshSoundUI();
        }
      }).catch(function (err) {
        if (token !== modalLoadToken || !modalIsOpen) return;
        if (err && err.name === 'NotAllowedError') {
          if (!modalVideo.muted) {
            // Lecture sonore refusée sans geste utilisateur (lien profond) :
            // secours muet, le premier geste dans la modale rétablit le son.
            modalAudioBlocked = true;
            modalVideo.muted = true;
            refreshSoundUI();
            var retry = modalVideo.play();
            if (retry && typeof retry.then === 'function') {
              retry.catch(function () {
                if (token !== modalLoadToken || !modalIsOpen) return;
                setModalStatus('Prête à lire', false);
                refreshSoundUI();
              });
            }
          } else {
            setModalStatus('Prête à lire', false);
            refreshSoundUI();
          }
        }
      });
    }
  }

  function fillModal(piece, index) {
    modalIndex = index;
    modalCurrentId = piece.id;

    if (modalIndexEl) modalIndexEl.textContent = piece.num;
    if (modalCategory) modalCategory.textContent = CATEGORY_LABELS[piece.category] || piece.category;

    if (modalTitle) {
      modalTitle.textContent = '';
      modalTitle.appendChild(document.createTextNode(piece.title.lead + ' '));
      var em = document.createElement('em');
      em.textContent = piece.title.accent;
      modalTitle.appendChild(em);
    }
    if (modalDesc) modalDesc.textContent = piece.description;

    if (modalTags) {
      modalTags.textContent = '';
      piece.tags.forEach(function (tag) {
        var li = document.createElement('li');
        li.textContent = tag;
        modalTags.appendChild(li);
      });
    }

    if (modalSpecs) {
      modalSpecs.textContent = '';
      [
        ['Format', piece.format],
        ['Résolution', piece.resolution],
        ['Durée', piece.duration],
        ['Poids', piece.size],
        ['Audio', 'Bande originale — AAC 192 kbps']
      ].forEach(function (row) {
        var wrapper = document.createElement('div');
        wrapper.className = 'modal__spec-row';
        var dt = document.createElement('dt');
        dt.textContent = row[0];
        var dd = document.createElement('dd');
        dd.textContent = row[1];
        wrapper.appendChild(dt);
        wrapper.appendChild(dd);
        modalSpecs.appendChild(wrapper);
      });
    }

    if (modalDownload) {
      modalDownload.href = encodeURI(piece.file);
      modalDownload.setAttribute('download', piece.file);
      modalDownload.setAttribute('aria-label', 'Télécharger ' + fullTitle(piece) + ' — MP4, ' + piece.size);
    }
    if (modalDownloadMeta) {
      modalDownloadMeta.textContent = 'MP4 · ' + piece.resolution + ' · ' + piece.size;
    }
    if (modalCredit) modalCredit.textContent = [piece.credit, 'Son : composition originale.'].filter(Boolean).join(' · ');

    var prev = PIECES[(index - 1 + PIECES.length) % PIECES.length];
    var next = PIECES[(index + 1) % PIECES.length];
    if (modalPrevTitle) modalPrevTitle.textContent = fullTitle(prev);
    if (modalNextTitle) modalNextTitle.textContent = fullTitle(next);
    if (modalPrev) modalPrev.setAttribute('aria-label', 'Pièce précédente : ' + fullTitle(prev));
    if (modalNext) modalNext.setAttribute('aria-label', 'Pièce suivante : ' + fullTitle(next));

    if (modalInfoScroll) modalInfoScroll.scrollTop = 0;
    if (modalContent) modalContent.scrollTop = 0;

    loadModalVideo(piece);
  }

  function openPiece(id, options) {
    options = options || {};
    if (!modal) return;
    var index = -1;
    for (var i = 0; i < PIECES.length; i += 1) {
      if (PIECES[i].id === id) { index = i; break; }
    }
    if (index < 0) return;

    stopAllPreviews();

    if (!modalIsOpen || !modal.open) {
      modalIsOpen = true;
      root.classList.add('modal-open');
      if (typeof modal.showModal === 'function') {
        if (!modal.open) modal.showModal();
      } else {
        modal.setAttribute('open', '');
      }
    }

    fillModal(PIECES[index], index);

    if (options.updateHash !== false) {
      try {
        history.replaceState(null, '', '#piece-' + encodeURIComponent(id));
      } catch (e) { /* historique indisponible */ }
    }
  }

  function closeModal(options) {
    options = options || {};
    if (!modal || !modal.open) return;

    modalIsOpen = false;
    modalLoadToken += 1;
    modalCurrentId = null;
    modalAudioBlocked = false;
    root.classList.remove('modal-open');
    refreshSoundUI();

    try { modalVideo.pause(); } catch (e) { /* ignoré */ }
    modalVideo.removeAttribute('src');
    modalVideo.removeAttribute('poster');
    try { modalVideo.load(); } catch (e) { /* ignoré */ }

    if (typeof modal.close === 'function') {
      modal.close();
    } else {
      modal.removeAttribute('open');
    }

    if (options.updateHash !== false) {
      try {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch (e) { /* historique indisponible */ }
    }
  }

  function stepPiece(direction) {
    if (!modalIsOpen) return;
    var nextIndex = (modalIndex + direction + PIECES.length) % PIECES.length;
    openPiece(PIECES[nextIndex].id, { updateHash: true });
  }

  if (modal) {
    $all('[data-open]').forEach(function (button) {
      button.addEventListener('click', function () { openPiece(button.dataset.open); });
    });

    if (modalClose) modalClose.addEventListener('click', function () { closeModal(); });
    if (modalPrev) modalPrev.addEventListener('click', function () { stepPiece(-1); });
    if (modalNext) modalNext.addEventListener('click', function () { stepPiece(1); });

    // Clic sur le fond éventuel de la modale (hors boîte de contenu)
    modal.addEventListener('click', function (event) {
      if (event.target === modal) closeModal();
    });

    // Échap : on intercepte « cancel » pour garder un seul chemin de fermeture.
    modal.addEventListener('cancel', function (event) {
      event.preventDefault();
      closeModal();
    });

    modal.addEventListener('close', function () {
      if (modalIsOpen) {
        modalIsOpen = false;
        root.classList.remove('modal-open');
      }
      refreshSoundUI();
    });

    // Si un lien profond a lancé la lecture muette faute de geste utilisateur,
    // le premier appui ou touche clavier dans la modale rétablit le son.
    function unmuteIfBlocked() {
      if (!modalIsOpen || !soundEnabled || !modalAudioBlocked) return;
      if (modalVideo && modalVideo.muted) {
        modalAudioBlocked = false;
        modalVideo.muted = false;
        refreshSoundUI();
      }
    }
    modal.addEventListener('pointerdown', unmuteIfBlocked, true);
    modal.addEventListener('keydown', unmuteIfBlocked, true);

    modalVideo.addEventListener('play', function () {
      if (modalIsOpen) setModalStatus('Lecture en cours', true);
      refreshSoundUI();
    });
    modalVideo.addEventListener('playing', function () {
      if (!modalIsOpen) return;
      if (modalFallback) modalFallback.hidden = true;
      setModalStatus('Lecture en cours', true);
      refreshSoundUI();
    });
    modalVideo.addEventListener('waiting', function () {
      if (modalIsOpen) setModalStatus('Chargement…', false);
    });
    modalVideo.addEventListener('pause', function () {
      if (!modalIsOpen) return;
      if (performance.now() < ignorePauseUntil) return;
      if (modalVideo.ended) return;
      if (!modalVideo.currentSrc) return;
      setModalStatus('En pause', false);
      refreshSoundUI();
    });
    modalVideo.addEventListener('volumechange', refreshSoundUI);
    modalVideo.addEventListener('loadedmetadata', refreshModalTime);
    modalVideo.addEventListener('durationchange', refreshModalTime);
    modalVideo.addEventListener('timeupdate', refreshModalTime);
    modalVideo.addEventListener('error', function () {
      if (!modalIsOpen) return;
      if (!modalVideo.getAttribute('src')) return;
      if (modalFallback) modalFallback.hidden = false;
      setModalStatus('Lecture indisponible', false);
    });

    document.addEventListener('keydown', function (event) {
      if (!modalIsOpen || !modal.open) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }

      // Piège à focus explicite : boucle proprement du dernier au premier élément
      // (le focus natif de <dialog> repasse parfois par <body> entre les deux).
      if (event.key === 'Tab') {
        var focusables = $all('button:not([disabled]), a[href], video[controls], [tabindex]:not([tabindex="-1"])', modal).filter(function (el) {
          if (el.hidden || el.closest('[hidden]')) return false;
          var style = window.getComputedStyle(el);
          return style.display !== 'none' && style.visibility !== 'hidden' && el.getClientRects().length > 0;
        });
        if (focusables.length) {
          var firstFocusable = focusables[0];
          var lastFocusable = focusables[focusables.length - 1];
          var active = document.activeElement;
          if (!modal.contains(active)) {
            event.preventDefault();
            firstFocusable.focus();
          } else if (event.shiftKey && active === firstFocusable) {
            event.preventDefault();
            lastFocusable.focus();
          } else if (!event.shiftKey && active === lastFocusable) {
            event.preventDefault();
            firstFocusable.focus();
          }
        }
        return;
      }

      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

      var target = event.target;
      if (target === modalVideo) return; // laisse les contrôles natifs gérer les flèches
      if (target && typeof target.closest === 'function' && target.closest('input, textarea, select, [contenteditable="true"]')) return;

      event.preventDefault();
      stepPiece(event.key === 'ArrowLeft' ? -1 : 1);
    });

    function idFromHash() {
      var match = window.location.hash.match(/^#piece-([a-z0-9-]+)$/i);
      if (!match) return null;
      try { return decodeURIComponent(match[1]); } catch (e) { return match[1]; }
    }

    window.addEventListener('hashchange', function () {
      var id = idFromHash();
      if (id) {
        if (!modalIsOpen || modalCurrentId !== id) openPiece(id, { updateHash: false });
      } else if (modalIsOpen) {
        closeModal({ updateHash: false });
      }
    });

    // Lien profond : /#piece-malenia ouvre directement la pièce.
    var initialId = idFromHash();
    if (initialId) {
      var exists = PIECES.some(function (piece) { return piece.id === initialId; });
      if (exists) openPiece(initialId, { updateHash: false });
    }
  }

  /* ── 09 · Sphère ASCII du hero (canvas, ~30 i/s) ──────────────────────── */
  function initOrb() {
    var canvas = $('#hero-orb');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var wrap = canvas.parentElement;
    var yawLabel = $('#orb-yaw');
    var staticMode = reduceMotion.matches;

    var width = 0;
    var height = 0;
    var dpr = 1;
    var running = false;
    var inView = true;
    var rafId = 0;
    var lastFrameTime = 0;
    var yaw = 0.62;
    var tilt = 0.36;
    var lastYawText = '';
    var FONT_STACK = '"Geist Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';
    var GLYPHS = ['.', '.', ':', '-', '=', '+', '*', '#', '%', '@'];

    // Maillage régulier : parallèles et méridiens d’une sphère unité.
    var points = [];
    for (var latDeg = -78; latDeg <= 78.01; latDeg += 6.2) {
      var lat = latDeg * Math.PI / 180;
      var ringCount = Math.max(8, Math.round(72 * Math.cos(lat)));
      var isEquatorRing = latDeg > -4.2 && latDeg < 4.2;
      for (var j = 0; j < ringCount; j += 1) {
        var lon = (j / ringCount) * Math.PI * 2;
        points.push({
          x: Math.cos(lat) * Math.sin(lon),
          y: Math.sin(lat),
          z: Math.cos(lat) * Math.cos(lon),
          ring: isEquatorRing,
          phase: latDeg * 0.11 + lon * 0.8
        });
      }
    }

    function resizeOrb() {
      var rect = wrap.getBoundingClientRect();
      var cssW = Math.max(1, Math.round(rect.width));
      var cssH = Math.max(1, Math.round(rect.height));
      var nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      if (cssW === width && cssH === height && nextDpr === dpr) return;
      width = cssW;
      height = cssH;
      dpr = nextDpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      if (!running) drawOrb(0);
    }

    function drawOrb(time) {
      if (!width || !height) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      var cx = width * 0.5;
      var cy = height * 0.5;
      var R = Math.min(width, height) * 0.36;
      var fontSize = Math.max(9, Math.round(R * 0.112));
      ctx.font = '600 ' + fontSize + 'px ' + FONT_STACK;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Orbite pointillée + satellite rouge
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.38);
      ctx.strokeStyle = 'rgba(242, 240, 235, 0.16)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 5]);
      ctx.beginPath();
      ctx.ellipse(0, 0, R * 1.34, R * 0.42, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      var satAngle = yaw * 0.9 + 0.5;
      ctx.fillStyle = '#FF3B3B';
      ctx.beginPath();
      ctx.arc(Math.cos(satAngle) * R * 1.34, Math.sin(satAngle) * R * 0.42, 2.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Rotation de la sphère
      var cosY = Math.cos(yaw);
      var sinY = Math.sin(yaw);
      var cosT = Math.cos(tilt);
      var sinT = Math.sin(tilt);
      var lx = -0.38;
      var ly = -0.52;
      var lz = 0.77;
      var projected = [];

      for (var i = 0; i < points.length; i += 1) {
        var p = points[i];
        var x1 = p.x * cosY + p.z * sinY;
        var z1 = -p.x * sinY + p.z * cosY;
        var y2 = p.y * cosT - z1 * sinT;
        var z2 = p.y * sinT + z1 * cosT;

        if (z2 < -0.08) continue; // face avant uniquement

        var light = x1 * lx + y2 * ly + z2 * lz + Math.sin(yaw * 1.25 + p.phase) * 0.045;
        var depthScale = 1 + z2 * 0.06;
        projected.push({
          x: cx + x1 * R * depthScale,
          y: cy + y2 * R * depthScale,
          z: z2,
          light: Math.max(0, Math.min(1, light)),
          ring: p.ring
        });
      }

      projected.sort(function (a, b) { return a.z - b.z; });

      for (var k = 0; k < projected.length; k += 1) {
        var q = projected[k];
        if (q.light < 0.045 && !q.ring) continue;

        var glyph;
        var alpha;
        if (q.ring) {
          glyph = q.light > 0.42 ? '=' : '-';
          alpha = Math.min(1, 0.5 + q.light * 0.72);
          ctx.fillStyle = 'rgba(255, 59, 59, ' + alpha.toFixed(3) + ')';
        } else {
          var glyphIndex = Math.min(GLYPHS.length - 1, Math.floor(q.light * GLYPHS.length));
          glyph = GLYPHS[glyphIndex];
          alpha = Math.min(1, 0.16 + q.light * 0.9);
          if (q.z < 0.14) alpha *= 0.62;
          ctx.fillStyle = 'rgba(242, 240, 235, ' + Math.max(0.08, alpha).toFixed(3) + ')';
        }
        ctx.fillText(glyph, q.x, q.y);
      }

      // Repères de cadrage aux quatre coins
      ctx.strokeStyle = 'rgba(242, 240, 235, 0.22)';
      ctx.lineWidth = 1;
      var margin = 13;
      var tick = 7;
      var corners = [
        [margin, margin, 1, 1],
        [width - margin, margin, -1, 1],
        [margin, height - margin, 1, -1],
        [width - margin, height - margin, -1, -1]
      ];
      ctx.beginPath();
      for (var c = 0; c < corners.length; c += 1) {
        var corner = corners[c];
        ctx.moveTo(corner[0] + corner[2] * tick, corner[1]);
        ctx.lineTo(corner[0], corner[1]);
        ctx.lineTo(corner[0], corner[1] + corner[3] * tick);
      }
      ctx.stroke();

      if (yawLabel) {
        var deg = Math.round(((yaw * 180 / Math.PI) % 360 + 360) % 360);
        var label = 'YAW ' + String(deg).padStart(3, '0') + '°';
        if (label !== lastYawText) {
          lastYawText = label;
          yawLabel.textContent = label;
        }
      }
    }

    function frame(timestamp) {
      if (!running) return;
      rafId = window.requestAnimationFrame(frame);
      if (!inView || document.hidden) return;
      if (timestamp - lastFrameTime < 32) return; // ~30 i/s

      var dt = lastFrameTime ? Math.min(0.06, (timestamp - lastFrameTime) / 1000) : 0.016;
      lastFrameTime = timestamp;
      yaw += dt * 0.32;
      tilt = 0.36 + Math.sin(timestamp * 0.00034) * 0.035;
      drawOrb(timestamp);
    }

    function startOrb() {
      if (running || staticMode) return;
      running = true;
      lastFrameTime = 0;
      rafId = window.requestAnimationFrame(frame);
    }

    function stopOrb() {
      running = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = 0;
    }

    resizeOrb();

    if ('ResizeObserver' in window) {
      var resizeObserver = new ResizeObserver(function () { resizeOrb(); });
      resizeObserver.observe(wrap);
    } else {
      window.addEventListener('resize', resizeOrb);
    }

    if (staticMode) {
      drawOrb(0);
    } else if ('IntersectionObserver' in window) {
      var visibilityObserver = new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView && !document.hidden) startOrb(); else stopOrb();
      }, { threshold: 0.04 });
      visibilityObserver.observe(wrap);
    } else {
      startOrb();
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopOrb();
      else if (inView) startOrb();
    });

    if (document.fonts && document.fonts.load) {
      document.fonts.load('600 12px "Geist Mono"').then(function () {
        if (!running) drawOrb(0);
      }).catch(function () { /* police de secours */ });
    }
  }

  initOrb();
}());
