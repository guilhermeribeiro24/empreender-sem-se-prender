(() => {
  'use strict';

  const STORAGE_KEY = 'empreender-sem-se-prender-progress-v1';
  const modules = Array.isArray(window.TRILHA_DATA) ? window.TRILHA_DATA : [];
  const config = window.SITE_CONFIG || {};
  const allLessons = modules.flatMap(module =>
    module.sections.flatMap(section =>
      section.lessons.map(lesson => ({
        ...lesson,
        moduleId: module.id,
        moduleNumber: module.number,
        moduleTitle: module.title,
        sectionId: section.id,
        sectionTitle: section.title
      }))
    )
  );

  const elements = {
    sidebar: document.getElementById('sidebar'),
    sidebarToggle: document.getElementById('sidebar-toggle'),
    backdrop: document.getElementById('sidebar-backdrop'),
    moduleNav: document.getElementById('module-nav'),
    main: document.getElementById('main-content'),
    headerProgressText: document.getElementById('header-progress-text'),
    headerProgressFill: document.getElementById('header-progress-fill'),
    sidebarProgressPercent: document.getElementById('sidebar-progress-percent'),
    sidebarProgressFill: document.getElementById('sidebar-progress-fill'),
    summaryButton: document.getElementById('summary-nav-button'),
    resetButton: document.getElementById('reset-progress'),
    toast: document.getElementById('toast')
  };

  let memoryOnly = false;
  let completedLessons = loadProgress();
  let currentView = { type: 'home', lessonId: null };
  let expandedModules = new Set();
  let player = null;
  let toastTimer = null;
  let youtubeApiPromise = null;
  let readingObserver = null;
  let readingFallbackListener = null;

  const totalLessons = allLessons.length;

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      const values = Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [];
      const validIds = new Set(allLessons.map(lesson => lesson.id));
      return new Set(values.filter(id => validIds.has(id)));
    } catch (error) {
      memoryOnly = true;
      return new Set();
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        version: 1,
        completedLessons: [...completedLessons],
        updatedAt: new Date().toISOString()
      }));
    } catch (error) {
      memoryOnly = true;
      showToast('Não foi possível salvar neste navegador. O progresso ficará disponível somente enquanto esta página estiver aberta.');
    }
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  function getModuleLessons(module) {
    return module.sections.flatMap(section => section.lessons);
  }

  function getModuleProgress(module) {
    const lessons = getModuleLessons(module);
    const done = lessons.filter(lesson => completedLessons.has(lesson.id)).length;
    return { done, total: lessons.length, complete: done === lessons.length };
  }

  function getOverallProgress() {
    const done = completedLessons.size;
    return { done, total: totalLessons, percent: totalLessons ? Math.round(done / totalLessons * 100) : 0 };
  }

  function getLesson(id) {
    return allLessons.find(lesson => lesson.id === id) || null;
  }

  function getNextIncompleteLesson() {
    return allLessons.find(lesson => !completedLessons.has(lesson.id)) || null;
  }

  function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => elements.toast.classList.remove('is-visible'), 3600);
  }

  function destroyReadingObserver() {
    if (readingObserver) {
      readingObserver.disconnect();
      readingObserver = null;
    }
    if (readingFallbackListener) {
      window.removeEventListener('scroll', readingFallbackListener);
      readingFallbackListener = null;
    }
  }

  function destroyPlayer() {
    destroyReadingObserver();
    if (player && typeof player.destroy === 'function') {
      try { player.destroy(); } catch (error) { /* player pode já ter sido removido */ }
    }
    player = null;
  }

  function updateProgressUI() {
    const progress = getOverallProgress();
    elements.headerProgressText.textContent = `${progress.done} de ${progress.total} aulas`;
    elements.headerProgressFill.style.width = `${progress.percent}%`;
    elements.sidebarProgressPercent.textContent = `${progress.percent}%`;
    elements.sidebarProgressFill.style.width = `${progress.percent}%`;
    renderSidebar();
  }

  function renderSidebar() {
    elements.moduleNav.innerHTML = modules.map(module => {
      const progress = getModuleProgress(module);
      const expanded = expandedModules.has(module.id);
      const lessonsHtml = module.sections.map(section => `
        <div class="nav-section">
          <div class="nav-section-title"><span>${escapeHtml(section.id)}</span> ${escapeHtml(section.title)}</div>
          ${section.lessons.map(lesson => {
            const done = completedLessons.has(lesson.id);
            const active = currentView.type === 'lesson' && currentView.lessonId === lesson.id;
            return `
              <button class="lesson-nav-item${active ? ' is-active' : ''}${done ? ' is-complete' : ''}" type="button" data-lesson-id="${escapeHtml(lesson.id)}" aria-current="${active ? 'page' : 'false'}">
                <span class="lesson-nav-status" aria-hidden="true">${done ? '✓' : ''}</span>
                <span class="lesson-nav-copy"><small>${escapeHtml(lesson.id)}</small><span>${escapeHtml(lesson.title)}</span></span>
              </button>`;
          }).join('')}
        </div>`).join('');

      return `
        <section class="module-nav-group${expanded ? ' is-expanded' : ''}${progress.complete ? ' is-complete' : ''}">
          <button class="module-nav-heading" type="button" data-module-id="${escapeHtml(module.id)}" aria-expanded="${expanded}">
            <span class="module-number">${String(module.number).padStart(2, '0')}</span>
            <span class="module-heading-copy"><strong>Módulo ${module.number}</strong><span>${escapeHtml(module.title)}</span></span>
            <span class="module-heading-side"><small>${progress.done}/${progress.total}</small><span class="module-chevron" aria-hidden="true">⌄</span></span>
          </button>
          <div class="module-nav-lessons" ${expanded ? '' : 'hidden'}>${lessonsHtml}</div>
          <div class="module-mini-progress"><span style="width:${progress.total ? progress.done / progress.total * 100 : 0}%"></span></div>
        </section>`;
    }).join('');

    elements.moduleNav.querySelectorAll('[data-module-id]').forEach(button => {
      button.addEventListener('click', () => {
        const id = button.dataset.moduleId;
        if (expandedModules.has(id)) expandedModules.delete(id);
        else expandedModules.add(id);
        renderSidebar();
      });
    });

    elements.moduleNav.querySelectorAll('[data-lesson-id]').forEach(button => {
      button.addEventListener('click', () => navigateToLesson(button.dataset.lessonId));
    });

    const summaryActive = currentView.type === 'summary';
    elements.summaryButton.classList.toggle('is-active', summaryActive);
  }

  function setSidebarOpen(open) {
    const isMobile = window.matchMedia('(max-width: 900px)').matches;
    if (isMobile) {
      elements.sidebar.classList.toggle('is-mobile-open', open);
      elements.backdrop.classList.toggle('is-visible', open);
      document.body.classList.toggle('menu-open', open);
    } else {
      document.body.classList.toggle('sidebar-collapsed', !open);
      elements.sidebarToggle.setAttribute('aria-expanded', String(open));
    }
  }

  function closeSidebarAfterNavigation() {
    if (window.matchMedia('(max-width: 900px)').matches) setSidebarOpen(false);
  }

  function navigateToHome() {
    destroyPlayer();
    currentView = { type: 'home', lessonId: null };
    renderHome();
    updateProgressUI();
    closeSidebarAfterNavigation();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigateToLesson(id) {
    const lesson = getLesson(id);
    if (!lesson) return;
    destroyPlayer();
    currentView = { type: 'lesson', lessonId: lesson.id };
    expandedModules.add(lesson.moduleId);
    renderLesson(lesson);
    updateProgressUI();
    closeSidebarAfterNavigation();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigateToSummary() {
    destroyPlayer();
    currentView = { type: 'summary', lessonId: null };
    renderSummary();
    updateProgressUI();
    closeSidebarAfterNavigation();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderHome() {
    const progress = getOverallProgress();
    const nextLesson = getNextIncompleteLesson();
    const action = progress.done === progress.total
      ? `<button class="primary-button" id="home-start-button" type="button">Ver resumo da trilha <span aria-hidden="true">→</span></button>`
      : `<button class="primary-button" id="home-start-button" type="button">${escapeHtml(config.introButton || 'Começar a trilha')} <span aria-hidden="true">→</span></button>`;

    elements.main.innerHTML = `
      <section class="home-view">
        <div class="hero-panel">
          <div class="hero-eyebrow"><span class="eyebrow-dot"></span> TRILHA DE APRENDIZAGEM</div>
          <h1>${escapeHtml(config.introTitle || 'Do primeiro passo à empresa estruturada')}</h1>
          <p class="hero-intro">${escapeHtml(config.introText || 'Aprenda no seu ritmo e acompanhe cada etapa da sua jornada empreendedora.')}</p>
          ${action}
          <div class="hero-footnote"><span class="hero-footnote-icon">✓</span> Seu progresso fica salvo automaticamente neste navegador.</div>
          <div class="hero-decoration hero-decoration-one"></div>
          <div class="hero-decoration hero-decoration-two"></div>
        </div>

        <div class="journey-stats">
          <article class="stat-card"><span class="stat-icon">▤</span><strong>10</strong><span>Módulos de aprendizagem</span></article>
          <article class="stat-card"><span class="stat-icon">▶</span><strong>${progress.total}</strong><span>Subtópicos de aprendizagem</span></article>
          <article class="stat-card"><span class="stat-icon">✓</span><strong>${progress.percent}%</strong><span>Da trilha concluída</span></article>
        </div>

        <section class="home-next-card">
          <div><span class="section-kicker">SEU PRÓXIMO PASSO</span><h2>${nextLesson ? `Aula ${escapeHtml(nextLesson.id)}` : 'Trilha concluída!'}</h2><p>${nextLesson ? escapeHtml(nextLesson.title) : 'Você concluiu todos os subtópicos. Consulte o resumo da sua jornada.'}</p></div>
          <button class="secondary-button" id="home-next-button" type="button">${nextLesson ? 'Continuar' : 'Ver resumo'} <span aria-hidden="true">→</span></button>
        </section>

        <div class="home-note"><strong>Como funciona?</strong><p>Cada subtópico tem uma aula própria. A conclusão é registrada automaticamente quando você chega ao final do texto ou quando o vídeo do YouTube termina. Basta concluir uma dessas atividades. Um módulo é concluído somente depois que todas as suas aulas forem finalizadas.</p></div>
      </section>`;

    document.getElementById('home-start-button')?.addEventListener('click', () => {
      const target = getNextIncompleteLesson();
      if (target) navigateToLesson(target.id);
      else navigateToSummary();
    });
    document.getElementById('home-next-button')?.addEventListener('click', () => {
      if (nextLesson) navigateToLesson(nextLesson.id);
      else navigateToSummary();
    });
  }

  function parseYouTubeId(input) {
    if (!input || typeof input !== 'string') return null;
    const value = input.trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(value)) return value;
    try {
      const url = new URL(value);
      const host = url.hostname.replace(/^www\./, '').toLowerCase();
      if (host === 'youtu.be') return url.pathname.split('/').filter(Boolean)[0] || null;
      if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
        if (url.searchParams.get('v')) return url.searchParams.get('v');
        const parts = url.pathname.split('/').filter(Boolean);
        const marker = parts.findIndex(part => ['embed', 'shorts', 'live'].includes(part));
        if (marker >= 0) return parts[marker + 1] || null;
      }
    } catch (error) {
      return null;
    }
    return null;
  }

  function renderLessonContent(lessonId) {
    const content = (window.LESSON_CONTENT || {})[lessonId];
    if (!content) return '';

    const paragraphs = Array.isArray(content.paragraphs)
      ? content.paragraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('')
      : '';
    const sources = Array.isArray(content.sources) && content.sources.length
      ? `<div class="lesson-sources"><h3>Fontes oficiais para aprofundar</h3><ul>${content.sources.map(source => {
          const url = String(source.url || '');
          if (!/^https:\/\//i.test(url)) return '';
          return `<li><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.label || 'Consultar fonte')}</a></li>`;
        }).join('')}</ul></div>`
      : '';

    return `
      <section class="lesson-content-card" aria-labelledby="lesson-content-title">
        <div class="lesson-content-heading">
          <span class="lesson-content-kicker">CONTEÚDO DE APOIO</span>
          <h2 id="lesson-content-title">Entenda o assunto</h2>
          <p>Leia a explicação e use o exemplo para relacionar o tema à realidade de um negócio.</p>
        </div>
        <div class="lesson-reading">${paragraphs}</div>
        <div class="lesson-content-callout lesson-example">
          <span>EXEMPLO PRÁTICO</span>
          <p>${escapeHtml(content.example || '')}</p>
        </div>
        <div class="lesson-content-callout lesson-action">
          <span>PARA COLOCAR EM PRÁTICA</span>
          <p>${escapeHtml(content.action || '')}</p>
        </div>
        ${sources}
        <p class="lesson-educational-note">Conteúdo educativo e geral. Regras podem variar conforme a atividade, o estado, o município e a legislação vigente. Antes de tomar decisões jurídicas, tributárias ou trabalhistas, confirme sua situação com um profissional habilitado ou órgão oficial.</p>
        <div class="lesson-reading-completion" id="lesson-reading-end" role="note">
          <span class="lesson-reading-completion-icon" aria-hidden="true">✓</span>
          <span>Fim da leitura. Ao chegar até aqui, esta aula será marcada como concluída automaticamente.</span>
        </div>
      </section>`;
  }

  function observeLessonReading(lessonId) {
    const marker = document.getElementById('lesson-reading-end');
    if (!marker || completedLessons.has(lessonId)) return;

    const finishReading = () => {
      if (currentView.type !== 'lesson' || currentView.lessonId !== lessonId) return;
      destroyReadingObserver();
      completeLesson(lessonId, 'reading');
    };

    if ('IntersectionObserver' in window) {
      readingObserver = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= 0.5)) {
          finishReading();
        }
      }, { threshold: 0.5 });
      readingObserver.observe(marker);
      return;
    }

    const checkReadingPosition = () => {
      const bounds = marker.getBoundingClientRect();
      if (bounds.top < window.innerHeight && bounds.bottom > 0) finishReading();
    };
    readingFallbackListener = checkReadingPosition;
    window.addEventListener('scroll', checkReadingPosition, { passive: true });
    checkReadingPosition();
  }

  function renderLesson(lesson) {
    const module = modules.find(item => item.id === lesson.moduleId);
    const index = allLessons.findIndex(item => item.id === lesson.id);
    const previous = index > 0 ? allLessons[index - 1] : null;
    const next = index < allLessons.length - 1 ? allLessons[index + 1] : null;
    const done = completedLessons.has(lesson.id);
    const videoId = parseYouTubeId(lesson.videoUrl);
    const moduleProgress = module ? getModuleProgress(module) : { done: 0, total: 0, complete: false };

    const lessonMediaContent = videoId
      ? `<section class="video-card" aria-label="Vídeo da aula">
          <div class="video-card-top"><span class="video-label"><span class="video-live-dot"></span> AULA EM VÍDEO</span>${done ? '<span class="video-complete-label">CONCLUÍDA</span>' : '<span class="video-watch-label">ASSISTA ATÉ O FINAL</span>'}</div>
          <div class="youtube-frame"><div id="youtube-player" title="Vídeo da aula"></div></div>
          <div class="video-card-footer"><span>Ao chegar ao fim do vídeo, esta aula será marcada automaticamente como concluída.</span><span class="video-youtube-mark">YouTube</span></div>
        </section>`
      : `<p class="no-video-message" role="status">O vídeo desta aula ainda não foi disponibilizado.</p>`;

    elements.main.innerHTML = `
      <section class="lesson-view">
        <div class="lesson-breadcrumb"><button id="back-home" type="button">Início</button><span>/</span><span>Módulo ${module.number}</span><span>/</span><span>${escapeHtml(lesson.id)}</span></div>
        <div class="lesson-heading-row">
          <div class="lesson-heading-copy">
            <div class="lesson-eyebrow">MÓDULO ${module.number} <span>•</span> ${escapeHtml(lesson.sectionId)} ${escapeHtml(lesson.sectionTitle)}</div>
            <h1>${escapeHtml(lesson.title)}</h1>
            <p class="lesson-subtitle">Aula ${escapeHtml(lesson.id)} · ${escapeHtml(module.title)}</p>
          </div>
          <div class="lesson-status ${done ? 'is-complete' : ''}" id="lesson-status"><span>${done ? '✓' : '○'}</span>${done ? 'Aula concluída' : 'Aguardando conclusão'}</div>
        </div>

        <div class="lesson-module-progress"><div><span>Progresso do módulo ${module.number}</span><strong>${moduleProgress.done} de ${moduleProgress.total} aulas</strong></div><div class="progress-track"><span style="width:${moduleProgress.total ? moduleProgress.done / moduleProgress.total * 100 : 0}%"></span></div></div>

        ${lessonMediaContent}

        ${renderLessonContent(lesson.id)}

        <div class="lesson-navigation">
          <button class="lesson-prev-button" id="previous-lesson" type="button" ${previous ? '' : 'disabled'}><span aria-hidden="true">←</span><span><small>AULA ANTERIOR</small><strong>${previous ? escapeHtml(previous.id + ' · ' + previous.title) : 'Esta é a primeira aula'}</strong></span></button>
          <button class="lesson-next-button" id="next-lesson" type="button"><span><small>${next ? 'PRÓXIMA AULA' : 'FIM DAS AULAS'}</small><strong>${next ? escapeHtml(next.id + ' · ' + next.title) : 'Ir para o resumo'}</strong></span><span aria-hidden="true">→</span></button>
        </div>
      </section>`;

    document.getElementById('back-home')?.addEventListener('click', navigateToHome);
    document.getElementById('previous-lesson')?.addEventListener('click', () => previous && navigateToLesson(previous.id));
    document.getElementById('next-lesson')?.addEventListener('click', () => next ? navigateToLesson(next.id) : navigateToSummary());

    observeLessonReading(lesson.id);
    if (videoId) mountYouTubePlayer(videoId, lesson.id);
  }

  function loadYouTubeApi() {
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
    if (youtubeApiPromise) return youtubeApiPromise;

    youtubeApiPromise = new Promise((resolve, reject) => {
      const previousCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof previousCallback === 'function') previousCallback();
        resolve(window.YT);
      };
      const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
      if (!existing) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        script.onerror = () => reject(new Error('Não foi possível carregar a API do YouTube.'));
        document.head.appendChild(script);
      }
      window.setTimeout(() => {
        if (!window.YT || !window.YT.Player) {
          youtubeApiPromise = null;
          reject(new Error('O YouTube demorou para responder.'));
        }
      }, 15000);
    }).catch(error => {
      youtubeApiPromise = null;
      throw error;
    });
    return youtubeApiPromise;
  }

  async function mountYouTubePlayer(videoId, lessonId) {
    try {
      await loadYouTubeApi();
      if (currentView.type !== 'lesson' || currentView.lessonId !== lessonId) return;
      const target = document.getElementById('youtube-player');
      if (!target) return;
      player = new window.YT.Player('youtube-player', {
        videoId,
        playerVars: {
          rel: 0,
          playsinline: 1,
          // Informa ao YouTube a origem do site. Isso é importante para a
          // identificação do cliente do player incorporado (erro 153).
          ...(window.location.protocol === 'http:' || window.location.protocol === 'https:'
            ? { origin: window.location.origin }
            : {}),
          enablejsapi: 1
        },
        events: {
          onStateChange: event => {
            if (event.data === window.YT.PlayerState.ENDED && currentView.type === 'lesson' && currentView.lessonId === lessonId) {
              completeLesson(lessonId);
            }
          },
          onError: event => {
            const errorMessages = {
              2: 'O link do vídeo parece inválido.',
              5: 'O vídeo não pôde ser reproduzido no player HTML5.',
              100: 'Este vídeo não foi encontrado ou está indisponível.',
              101: 'O proprietário não permite a reprodução deste vídeo incorporado.',
              150: 'O proprietário não permite a reprodução deste vídeo incorporado.'
            };
            showToast(errorMessages[event.data] || 'Não foi possível reproduzir este vídeo. Verifique o link e as permissões de incorporação.');
          }
        }
      });
    } catch (error) {
      if (currentView.type === 'lesson' && currentView.lessonId === lessonId) {
        showToast('Não foi possível carregar o player do YouTube. Confira sua conexão e tente novamente.');
      }
    }
  }

  function completeLesson(lessonId, source = 'video') {
    if (completedLessons.has(lessonId)) return;
    completedLessons.add(lessonId);
    saveProgress();
    const lesson = getLesson(lessonId);
    const module = lesson && modules.find(item => item.id === lesson.moduleId);
    const moduleProgress = module ? getModuleProgress(module) : null;
    const status = document.getElementById('lesson-status');
    if (status) {
      status.classList.add('is-complete');
      status.innerHTML = '<span>✓</span>Aula concluída';
    }
    const completeLabel = document.querySelector('.video-card-top .video-watch-label');
    if (completeLabel) {
      completeLabel.className = 'video-complete-label';
      completeLabel.textContent = 'CONCLUÍDA';
    }
    updateProgressUI();
    const moduleProgressBox = document.querySelector('.lesson-module-progress');
    if (moduleProgressBox && module && moduleProgress) {
      const summary = moduleProgressBox.querySelector('div:first-child');
      const fill = moduleProgressBox.querySelector('.progress-track > span');
      if (summary) summary.innerHTML = `<span>Progresso do módulo ${module.number}</span><strong>${moduleProgress.done} de ${moduleProgress.total} aulas</strong>`;
      if (fill) fill.style.width = `${moduleProgress.total ? moduleProgress.done / moduleProgress.total * 100 : 0}%`;
    }
    if (moduleProgress?.complete) {
      showToast(`Módulo ${module.number} concluído! Você finalizou todas as aulas deste módulo.`);
    } else if (source === 'reading') {
      showToast('Leitura concluída! Seu progresso foi salvo.');
    } else {
      showToast('Aula concluída! Seu progresso foi salvo.');
    }
  }

  function renderSummary() {
    const progress = getOverallProgress();
    const isComplete = progress.done === progress.total;
    const moduleCards = modules.map(module => {
      const moduleProgress = getModuleProgress(module);
      return `
        <article class="summary-module-card ${moduleProgress.complete ? 'is-complete' : ''}">
          <div class="summary-module-top"><span>MÓDULO ${module.number}</span><strong>${moduleProgress.complete ? '✓ Concluído' : `${moduleProgress.done}/${moduleProgress.total} aulas`}</strong></div>
          <h3>${escapeHtml(module.title)}</h3>
          <div class="progress-track"><span style="width:${moduleProgress.total ? moduleProgress.done / moduleProgress.total * 100 : 0}%"></span></div>
          <div class="summary-section-list">${module.sections.map(section => `<span><b>${escapeHtml(section.id)}</b> ${escapeHtml(section.title)}</span>`).join('')}</div>
        </article>`;
    }).join('');

    elements.main.innerHTML = `
      <section class="summary-view">
        <div class="summary-hero">
          <div class="hero-eyebrow"><span class="eyebrow-dot"></span> ETAPA FINAL</div>
          <h1>Resumo da sua jornada</h1>
          <p>Confira o que foi percorrido na trilha e acompanhe o andamento de cada módulo.</p>
          <div class="summary-total-progress"><div class="summary-progress-number">${progress.percent}<small>%</small></div><div class="summary-progress-details"><strong>${progress.done} de ${progress.total} aulas concluídas</strong><span>${isComplete ? 'Parabéns! Você concluiu todos os subtópicos da trilha.' : 'Continue de onde parou. A leitura ou o vídeo concluído atualiza seu progresso automaticamente.'}</span><div class="progress-track"><span style="width:${progress.percent}%"></span></div></div></div>
        </div>
        <div class="summary-module-grid">${moduleCards}</div>
        <div class="summary-bottom-actions"><button class="secondary-button" id="summary-back-home" type="button">Voltar ao início</button><button class="primary-button" id="summary-continue" type="button">${isComplete ? 'Revisar aulas' : 'Continuar a trilha'} <span aria-hidden="true">→</span></button></div>
        <p class="summary-disclaimer">Este resumo registra a conclusão das leituras (ao chegar ao final do conteúdo) ou dos vídeos nesta plataforma. Ele não substitui orientações profissionais contábeis ou jurídicas quando necessárias.</p>
      </section>`;

    document.getElementById('summary-back-home')?.addEventListener('click', navigateToHome);
    document.getElementById('summary-continue')?.addEventListener('click', () => {
      const target = getNextIncompleteLesson();
      if (target) navigateToLesson(target.id);
      else navigateToLesson(allLessons[0].id);
    });
  }

  elements.sidebarToggle.addEventListener('click', () => {
    const isMobile = window.matchMedia('(max-width: 900px)').matches;
    if (isMobile) setSidebarOpen(!elements.sidebar.classList.contains('is-mobile-open'));
    else setSidebarOpen(document.body.classList.contains('sidebar-collapsed'));
  });

  elements.backdrop.addEventListener('click', () => setSidebarOpen(false));
  elements.summaryButton.addEventListener('click', navigateToSummary);
  elements.resetButton.addEventListener('click', () => {
    const confirmed = window.confirm('Tem certeza de que deseja apagar todo o progresso desta trilha neste navegador?');
    if (!confirmed) return;
    completedLessons = new Set();
    saveProgress();
    if (currentView.type === 'lesson') {
      const lesson = getLesson(currentView.lessonId);
      if (lesson) { destroyPlayer(); renderLesson(lesson); }
    } else if (currentView.type === 'summary') renderSummary();
    else renderHome();
    updateProgressUI();
    showToast('Progresso reiniciado.');
  });
  document.getElementById('brand-home').addEventListener('click', event => {
    event.preventDefault();
    navigateToHome();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && elements.sidebar.classList.contains('is-mobile-open')) setSidebarOpen(false);
  });

  window.addEventListener('resize', () => {
    if (!window.matchMedia('(max-width: 900px)').matches) {
      elements.sidebar.classList.remove('is-mobile-open');
      elements.backdrop.classList.remove('is-visible');
      document.body.classList.remove('menu-open');
    }
  });

  if (window.matchMedia('(max-width: 900px)').matches) setSidebarOpen(false);
  else setSidebarOpen(true);
  renderSidebar();
  renderHome();
  updateProgressUI();
  if (memoryOnly) showToast('O armazenamento local não está disponível. O progresso não poderá ser salvo após fechar a página.');
})();
