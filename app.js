/* ==========================================================================
   AureusSec — Interactive Logic (Vanilla JS, Zero Dependencies)
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Site Configuration ---------- */
  // Reemplazá whatsappNumber por tu número en formato internacional sin +, espacios ni guiones.
  // Ejemplo Argentina (celular): '5491112345678'
  const CONFIG = {
    brandName: 'AureusSec',
    whatsappNumber: '', // Ej: '5491112345678'
    whatsappDisplay: '' // Opcional, ej: '+54 9 11 1234-5678'
  };

  /* ---------- Domain Data ---------- */
  const SERVICES = [
    {
      id: 'pentesting',
      num: '01',
      title: 'Pentesting Web y APIs',
      category: 'startup',
      categoryLabel: 'Startups SaaS',
      time: '7–12 días',
      short: 'Pruebas de intrusión manuales sobre tu app, panel admin y endpoints críticos antes de lanzar o cerrar clientes enterprise.',
      description: 'Simulamos ataques reales combinando metodología OWASP Top 10 y lógica de negocio propia de tu producto. Sin escaneos automáticos vacíos: validamos manualmente cada hallazgo explotable.',
      audience: 'SaaS B2B, fintechs y apps web',
      deliverables: [
        'Reporte ejecutivo de riesgo para fundadores y clientes',
        'Hallazgos técnicos con pasos de reproducción y severidad CVSS',
        'Sesión de revisión con tu equipo de desarrollo',
        'Re-test gratuito dentro de los 30 días posteriores'
      ]
    },
    {
      id: 'cloud-hardening',
      num: '02',
      title: 'Hardening Cloud (AWS, GCP, Azure)',
      category: 'startup',
      categoryLabel: 'Startups SaaS',
      time: '5–8 días',
      short: 'Blindaje de permisos IAM, buckets públicos, redes privadas y secretos expuestos para evitar fugas y facturas sorpresa.',
      description: 'Auditamos tu arquitectura en la nube buscando configuraciones peligrosas, accesos excesivos y claves compartidas. Dejamos una línea base segura compatible con tus despliegues actuales.',
      audience: 'Equipos con infraestructura cloud activa',
      deliverables: [
        'Revisión integral de IAM, MFA y roles con mínimo privilegio',
        'Cierre de puertos, buckets y bases de datos expuestas',
        'Configuración de alertas de costos y actividad anómala',
        'Checklist replicable en Terraform o consola'
      ]
    },
    {
      id: 'ransomware-phishing',
      num: '03',
      title: 'Protección contra Ransomware y Phishing',
      category: 'pyme',
      categoryLabel: 'Pymes',
      time: '1–2 semanas',
      short: 'Endurecimiento de correo, equipos de oficina, copias de seguridad offline y concientización práctica para todo tu personal.',
      description: 'La mayoría de los ataques a pymes comienzan con un correo fraudulento o una contraseña débil. Implementamos controles esenciales de bajo costo y entrenamos al equipo en escenarios reales.',
      audience: 'Pymes de 10 a 100 empleados',
      deliverables: [
        'Configuración de SPF, DKIM y DMARC para evitar suplantación',
        'Plan de backups aislados (regla 3-2-1) y prueba de restauración',
        'Simulacro de phishing controlado con métricas de mejora',
        'Taller práctico de 60 minutos en español para el equipo'
      ]
    },
    {
      id: 'devsecops',
      num: '04',
      title: 'Auditoría de Código y CI/CD',
      category: 'startup',
      categoryLabel: 'Startups SaaS',
      time: '5–10 días',
      short: 'Integramos controles automáticos en GitHub, GitLab o Bitbucket para frenar vulnerabilidades y secretos antes de producción.',
      description: 'Revisamos tus pipelines de despliegue, dependencias vulnerables y políticas de repositorio para que la seguridad avance al mismo ritmo que tus releases semanales.',
      audience: 'Equipos técnicos de 3 a 40 devs',
      deliverables: [
        'Detección automática de tokens y API keys en commits',
        'Análisis de dependencias críticas (SCA) y contenedores',
        'Protección de ramas y revisión segura de pull requests',
        'Guía de codificación segura adaptada a tu stack'
      ]
    },
    {
      id: 'compliance',
      num: '05',
      title: 'Preparación ISO 27001 / SOC 2',
      category: 'compliance',
      categoryLabel: 'Cumplimiento',
      time: '6–12 semanas',
      short: 'Acompañamiento pragmático para ordenar políticas, evidencias y controles técnicos exigidos por grandes empresas o bancos.',
      description: 'Dejamos tu empresa lista para auditorías internacionales y respondemos junto a vos los cuestionarios de seguridad de tus prospects corporativos para destrabar ventas.',
      audience: 'Startups y pymes que venden B2B',
      deliverables: [
        'Gap analysis inicial frente a SOC 2 Tipo I/II o ISO 27001',
        'Plantillas claras de políticas adaptadas a tu operación',
        'Matriz de evidencias listas para el auditor externo',
        'Soporte en cuestionarios de seguridad de clientes'
      ]
    },
    {
      id: 'incident-response',
      num: '06',
      title: 'Respuesta a Incidentes 24/7',
      category: 'pyme',
      categoryLabel: 'Pymes',
      time: 'Activación < 24h',
      short: 'Contención rápida ante cuentas comprometidas, filtraciones o cifrado de equipos, con plan de recuperación ordenado.',
      description: 'Cuando ocurre un incidente cada hora cuenta. Ayudamos a aislar el problema, preservar evidencia, recuperar sistemas críticos y comunicar de forma transparente a clientes o socios.',
      audience: 'Cualquier empresa con operación digital crítica',
      deliverables: [
        'Canal de escalamiento directo con ingenieros senior',
        'Contención de accesos comprometidos y análisis forense básico',
        'Acompañamiento en recuperación de datos y servicios',
        'Informe post-incidente con medidas preventivas'
      ]
    }
  ];

  const QUIZ_QUESTIONS = [
    {
      id: 'mfa',
      text: '¿Todo tu equipo usa autenticación en dos pasos (MFA) en correo, cloud y repositorios?',
      hint: 'Evita más del 80% de robos de cuenta por contraseñas filtradas.',
      action: 'Activar MFA obligatorio en Google/Microsoft 365, cloud, GitHub y ERP.'
    },
    {
      id: 'backups',
      text: '¿Tenés backups automáticos aislados y probaste restaurarlos en los últimos 3 meses?',
      hint: 'Un backup conectado al mismo usuario no sobrevive al ransomware.',
      action: 'Implementar copias offline inmutables (regla 3-2-1) y simular una restauración.'
    },
    {
      id: 'pentest',
      text: '¿Realizaste una auditoría o pentest manual en los últimos 12 meses?',
      hint: 'Las apps y APIs cambian rápido; cada release puede abrir una brecha.',
      action: 'Agendar un pentesting manual enfocado en endpoints, roles y flujos críticos.'
    },
    {
      id: 'passwords',
      text: '¿Usan un gestor de contraseñas empresarial en lugar de planillas o chats?',
      hint: 'Compartir claves por WhatsApp o Slack impide revocar accesos al salir alguien.',
      action: 'Adoptar un gestor corporativo (Bitwarden/1Password) y rotar credenciales compartidas.'
    },
    {
      id: 'phishing',
      text: '¿El equipo recibió capacitación o simulacros breves anti-phishing este año?',
      hint: 'Un solo clic en una factura falsa puede frenar la operación completa.',
      action: 'Correr un simulacro controlado y un taller práctico de 60 minutos para todo el equipo.'
    },
    {
      id: 'monitoring',
      text: '¿Recibís alertas ante inicios de sesión sospechosos o permisos elevados en la nube?',
      hint: 'Detectar rápido reduce drásticamente el impacto de una intrusión.',
      action: 'Configurar alertas básicas de IAM, logins inusuales y SPF/DKIM/DMARC en el dominio.'
    }
  ];

  const PLANS = [
    {
      id: 'seed',
      name: 'Startup Seed',
      audience: 'Equipos de hasta 15 personas',
      monthlyUsd: 490,
      featured: false,
      badge: '',
      features: [
        'Revisión inicial de seguridad cloud y accesos',
        'Configuración de MFA, DMARC y gestor de claves',
        'Monitoreo básico de exposición externa',
        '2 horas mensuales de consultoría técnica directa',
        'Soporte por canal privado (respuesta < 24h hábil)'
      ]
    },
    {
      id: 'growth',
      name: 'Crecimiento Pyme',
      audience: 'Equipos de hasta 60 personas',
      monthlyUsd: 1190,
      featured: true,
      badge: 'Más elegido',
      features: [
        '1 pentesting anual de aplicación web o API',
        'Hardening continuo de AWS / GCP / Azure',
        'Simulacro semestral de phishing y capacitación',
        'Revisión trimestral de backups y permisos',
        'Soporte prioritario ante incidentes (< 12h)'
      ]
    },
    {
      id: 'scale',
      name: 'Escala & Compliance',
      audience: 'Equipos de hasta 150 personas',
      monthlyUsd: 2450,
      featured: false,
      badge: '',
      features: [
        'Pentesting semestral web, API y mobile',
        'Hoja de ruta completa para ISO 27001 o SOC 2',
        'Integración DevSecOps en pipelines CI/CD',
        'Respuesta a cuestionarios de clientes enterprise',
        'Guardia dedicada de incidentes críticos 24/7'
      ]
    }
  ];

  const FAQS = [
    {
      q: '¿Las pruebas de seguridad pueden tirar abajo mi sitio o app?',
      a: 'No trabajamos con escaneos agresivos automáticos. Definimos ventanas seguras, límites claros y pruebas manuales controladas (preferentemente en staging para flujos sensibles) para garantizar cero interrupciones.'
    },
    {
      q: '¿Sirve si no tenemos equipo técnico interno?',
      a: 'Sí. En muchas pymes coordinamos directamente con tu proveedor de IT, estudio de desarrollo o administrador de correo. Traducimos cada recomendación a tareas concretas sin tecnicismos innecesarios.'
    },
    {
      q: '¿Cuánto tarda una auditoría o pentest inicial?',
      a: 'Para una aplicación SaaS o infraestructura pyme estándar, entregamos el reporte priorizado en 7 a 10 días hábiles desde la firma del NDA y confirmación de accesos.'
    },
    {
      q: '¿Cómo ayudan los planes a cerrar ventas con empresas grandes?',
      a: 'Cada vez más clientes corporativos exigen un pentest reciente o respuestas formales de seguridad (SOC 2 / ISO 27001). Te preparamos los reportes y cartas de certificación para destrabar esos procesos comerciales.'
    },
    {
      q: '¿Puedo contratar solo un servicio puntual sin abono mensual?',
      a: 'Por supuesto. Muchos clientes comienzan con un pentest o una revisión cloud puntual y, si ven valor, pasan luego a un plan trimestral o mensual de acompañamiento.'
    },
    {
      q: '¿Cómo protegen la información confidencial que compartimos?',
      a: 'Firmamos acuerdo de confidencialidad (NDA) mutuo antes de empezar. Toda evidencia se comparte por canales cifrados y se elimina de forma verificable una vez finalizado el proyecto.'
    }
  ];

  /* ---------- State ---------- */
  const state = {
    activeFilter: 'todos',
    billing: 'monthly',
    currency: 'USD',
    arsRate: 1200, // Reference illustrative exchange rate
    quizAnswers: {},
    selectedServiceId: null
  };

  const DRAFT_KEY = 'aureussec_contact_draft_v1';

  /* ---------- Helpers ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const checkIcon = () => `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  `;

  const arrowIcon = () => `
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="13 6 19 12 13 18"/>
    </svg>
  `;

  let toastTimer = null;
  function showToast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2600);
  }

  function formatNumber(num) {
    return num.toLocaleString('es-AR');
  }

  function getPlanPrice(monthlyUsd) {
    const discounted = state.billing === 'annual' ? Math.round(monthlyUsd * 0.85) : monthlyUsd;
    if (state.currency === 'ARS') {
      return Math.round((discounted * state.arsRate) / 1000) * 1000;
    }
    return discounted;
  }

  /* ---------- Header & Mobile Menu ---------- */
  function initNavigation() {
    const header = $('#site-header');
    const toggle = $('#nav-toggle');
    const drawer = $('#mobile-drawer');
    const closeBtn = $('#mobile-drawer-close');
    const navAnchors = $$('.nav-links a');
    const trackedSections = navAnchors
      .map(a => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
      const scrollPos = window.scrollY + 140;
      let activeId = '';
      trackedSections.forEach(sec => {
        if (sec.offsetTop <= scrollPos) activeId = sec.id;
      });
      navAnchors.forEach(a => {
        a.classList.toggle('is-active', a.getAttribute('href') === `#${activeId}`);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const setDrawer = open => {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    toggle.addEventListener('click', () => setDrawer(true));
    closeBtn.addEventListener('click', () => setDrawer(false));
    drawer.addEventListener('click', e => {
      if (e.target === drawer) setDrawer(false);
    });
    $$('a', drawer).forEach(a => a.addEventListener('click', () => setDrawer(false)));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) setDrawer(false);
    });
  }

  /* ---------- Scroll Reveal ---------- */
  function initReveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    items.forEach(el => {
      if (!el.classList.contains('is-visible')) observer.observe(el);
    });
  }

  /* ---------- Services & Detail Modal ---------- */
  function renderServices() {
    const grid = $('#services-grid');
    grid.innerHTML = SERVICES.map(srv => `
      <article class="service-card" data-category="${srv.category}" data-id="${srv.id}">
        <div class="service-card__top">
          <span class="service-card__num">${srv.num}</span>
          <span class="service-card__tag">${srv.categoryLabel}</span>
        </div>
        <h3 class="service-card__title">${srv.title}</h3>
        <p class="service-card__desc">${srv.short}</p>
        <div class="service-card__meta">
          <span class="service-card__time">${srv.time}</span>
          <button type="button" class="btn btn--ghost" data-open-service="${srv.id}">
            Ver alcance ${arrowIcon()}
          </button>
        </div>
      </article>
    `).join('');

    $$('[data-open-service]', grid).forEach(btn => {
      btn.addEventListener('click', () => openServiceModal(btn.dataset.openService));
    });
  }

  function applyServiceFilter(filter) {
    state.activeFilter = filter;
    $$('.filter-tab').forEach(tab => {
      const active = tab.dataset.filter === filter;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    $$('.service-card').forEach(card => {
      const visible = filter === 'todos' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !visible);
    });
  }

  function openServiceModal(serviceId) {
    const srv = SERVICES.find(s => s.id === serviceId);
    if (!srv) return;
    state.selectedServiceId = srv.id;

    $('#modal-category').textContent = srv.categoryLabel;
    $('#modal-title').textContent = srv.title;
    $('#modal-desc').textContent = srv.description;
    $('#modal-duration').textContent = srv.time;
    $('#modal-audience').textContent = srv.audience;
    $('#modal-deliverables').innerHTML = srv.deliverables
      .map(item => `<li>${checkIcon()}<span>${item}</span></li>`)
      .join('');

    const modal = $('#service-modal');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('#modal-close-btn').focus();
  }

  function closeServiceModal() {
    const modal = $('#service-modal');
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initServices() {
    renderServices();
    $$('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => applyServiceFilter(tab.dataset.filter));
    });

    const modal = $('#service-modal');
    $('#modal-close-btn').addEventListener('click', closeServiceModal);
    $('#modal-dismiss-btn').addEventListener('click', closeServiceModal);
    modal.addEventListener('click', e => {
      if (e.target === modal) closeServiceModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeServiceModal();
    });

    $('#modal-select-btn').addEventListener('click', () => {
      const srv = SERVICES.find(s => s.id === state.selectedServiceId);
      closeServiceModal();
      if (srv) {
        prefillContact(srv.title === 'Auditoría de Código y CI/CD' ? 'Auditoría de Código y CI/CD' : srv.title, `Me interesa solicitar información sobre "${srv.title}".`);
      }
    });
  }

  /* ---------- Security Self-Assessment Quiz ---------- */
  function renderQuiz() {
    const list = $('#quiz-list');
    list.innerHTML = QUIZ_QUESTIONS.map((q, idx) => `
      <div class="quiz-item" data-qid="${q.id}">
        <div class="quiz-item__row">
          <div class="quiz-item__text">
            ${idx + 1}. ${q.text}
            <span class="quiz-item__hint">${q.hint}</span>
          </div>
          <div class="quiz-options" role="group" aria-label="${q.text}">
            <button type="button" class="quiz-opt" data-qid="${q.id}" data-value="2">Sí</button>
            <button type="button" class="quiz-opt" data-qid="${q.id}" data-value="1">Parcial</button>
            <button type="button" class="quiz-opt" data-qid="${q.id}" data-value="0">No</button>
          </div>
        </div>
      </div>
    `).join('');

    $$('.quiz-opt', list).forEach(btn => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        const val = Number(btn.dataset.value);
        state.quizAnswers[qid] = val;

        const parent = btn.closest('.quiz-item');
        parent.classList.add('is-answered');
        $$('.quiz-opt', parent).forEach(b => b.classList.toggle('is-selected', b === btn));

        updateQuizSummary();
      });
    });
  }

  function getQuizEvaluation() {
    const total = QUIZ_QUESTIONS.length;
    const answered = Object.keys(state.quizAnswers).length;
    if (answered === 0) return null;

    const maxPossible = total * 2;
    const sum = Object.values(state.quizAnswers).reduce((acc, v) => acc + v, 0);
    const score = Math.round((sum / maxPossible) * 100);

    const weaknesses = QUIZ_QUESTIONS.filter(q => {
      const val = state.quizAnswers[q.id];
      return val !== undefined && val < 2;
    }).sort((a, b) => state.quizAnswers[a.id] - state.quizAnswers[b.id]);

    let tier = 'Exposición alta';
    let color = 'hsl(8, 68%, 60%)';
    let summary = 'Hay controles críticos sin cubrir que suelen ser puerta de entrada de ransomware o robo de cuentas. Conviene priorizar medidas rápidas esta misma semana.';
    let plan = 'Plan Crecimiento Pyme';

    if (score >= 80) {
      tier = 'Postura sólida';
      color = 'hsl(152, 42%, 52%)';
      summary = 'Tu equipo ya tiene buenas bases. El siguiente paso es validar con pentesting manual y mantener evidencias listas para clientes exigentes.';
      plan = 'Plan Escala & Compliance';
    } else if (score >= 55) {
      tier = 'Madurez intermedia';
      color = 'hsl(44, 62%, 52%)';
      summary = 'Vas por buen camino, aunque todavía hay brechas puntuales que pueden afectar tu continuidad o frenar auditorías de clientes B2B.';
      plan = 'Plan Crecimiento Pyme';
    } else if (score >= 30) {
      tier = 'Nivel básico';
      color = 'hsl(38, 76%, 58%)';
      summary = 'Existen riesgos importantes en accesos, backups o detección temprana. Recomendamos cerrar lo esencial con un sprint de 2 semanas.';
      plan = 'Plan Startup Seed';
    }

    return { answered, total, score, tier, color, summary, weaknesses, plan };
  }

  function updateQuizSummary() {
    const evalData = getQuizEvaluation();
    const arc = $('#gauge-arc');
    const circumference = 263.89;

    if (!evalData) {
      $('#quiz-progress-label').textContent = `0 de ${QUIZ_QUESTIONS.length} respondidas`;
      $('#quiz-progress-fill').style.width = '0%';
      $('#gauge-score').innerHTML = '—<small>/100</small>';
      $('#gauge-tier').textContent = 'Pendiente';
      $('#gauge-tier').style.color = 'var(--gold-primary)';
      arc.style.strokeDashoffset = String(circumference);
      arc.style.stroke = 'var(--gold-primary)';
      $('#result-summary').textContent = 'Seleccioná una respuesta en cada control para calcular tu nivel actual de exposición y recibir un plan de acción priorizado.';
      $('#priority-list').innerHTML = '<li>Evaluá tus controles de acceso, backups y monitoreo para ver tus brechas principales.</li>';
      $('#recommended-plan-name').textContent = 'Completá el diagnóstico';
      return;
    }

    const progressPct = Math.round((evalData.answered / evalData.total) * 100);
    $('#quiz-progress-label').textContent = `${evalData.answered} de ${evalData.total} respondidas`;
    $('#quiz-progress-fill').style.width = `${progressPct}%`;

    $('#gauge-score').innerHTML = `${evalData.score}<small>/100</small>`;
    $('#gauge-tier').textContent = evalData.answered < evalData.total
      ? `${evalData.tier} (parcial)`
      : evalData.tier;
    $('#gauge-tier').style.color = evalData.color;
    arc.style.stroke = evalData.color;
    arc.style.strokeDashoffset = String(circumference * (1 - evalData.score / 100));

    $('#result-summary').textContent = evalData.summary;
    $('#recommended-plan-name').textContent = evalData.plan;

    const listEl = $('#priority-list');
    if (evalData.weaknesses.length === 0) {
      listEl.innerHTML = '<li>Excelente: no detectamos brechas críticas en las preguntas respondidas. Te recomendamos validar con un pentest anual.</li>';
    } else {
      listEl.innerHTML = evalData.weaknesses
        .slice(0, 3)
        .map(w => `<li>${w.action}</li>`)
        .join('');
    }
  }

  function initQuiz() {
    renderQuiz();
    $('#quiz-reset-btn').addEventListener('click', () => {
      state.quizAnswers = {};
      $$('.quiz-item').forEach(item => item.classList.remove('is-answered'));
      $$('.quiz-opt').forEach(btn => btn.classList.remove('is-selected'));
      updateQuizSummary();
      showToast('Diagnóstico reiniciado');
    });

    $('#quiz-send-btn').addEventListener('click', () => {
      const evalData = getQuizEvaluation();
      if (!evalData) {
        showToast('Respondé al menos una pregunta para adjuntar el diagnóstico');
        return;
      }
      const prioritiesText = evalData.weaknesses.length
        ? evalData.weaknesses.slice(0, 3).map(w => `- ${w.action}`).join('\n')
        : '- Sin brechas críticas detectadas; buscamos validación externa.';
      const msg = `Completé el diagnóstico rápido (${evalData.answered}/${evalData.total} respondidas): puntaje ${evalData.score}/100 (${evalData.tier}).\n\nPrioridades detectadas:\n${prioritiesText}\n\nMe gustaría revisar próximos pasos.`;
      prefillContact(evalData.plan, msg);
    });
  }

  /* ---------- Pricing Plans ---------- */
  function renderPlans() {
    const grid = $('#pricing-grid');
    grid.innerHTML = PLANS.map(plan => {
      const amount = getPlanPrice(plan.monthlyUsd);
      const currencySymbol = state.currency === 'USD' ? 'USD' : 'ARS';
      return `
        <article class="plan-card ${plan.featured ? 'plan-card--featured' : ''}">
          ${plan.badge ? `<span class="plan-badge">${plan.badge}</span>` : ''}
          <h3 class="plan-name">${plan.name}</h3>
          <p class="plan-audience">${plan.audience}</p>
          <div class="plan-price">
            <span class="plan-price__currency">${currencySymbol}</span>
            <span class="plan-price__amount">${formatNumber(amount)}</span>
            <span class="plan-price__period">/ mes</span>
          </div>
          <ul class="plan-features">
            ${plan.features.map(f => `<li>${checkIcon()}<span>${f}</span></li>`).join('')}
          </ul>
          <button
            type="button"
            class="btn ${plan.featured ? 'btn--primary' : 'btn--secondary'} btn--full"
            data-choose-plan="${plan.id}"
          >
            Elegir ${plan.name}
          </button>
        </article>
      `;
    }).join('');

    $$('[data-choose-plan]', grid).forEach(btn => {
      btn.addEventListener('click', () => {
        const plan = PLANS.find(p => p.id === btn.dataset.choosePlan);
        if (!plan) return;
        const cycleLabel = state.billing === 'annual' ? 'anual (-15%)' : 'mensual';
        const priceLabel = `${state.currency} ${formatNumber(getPlanPrice(plan.monthlyUsd))}/mes`;
        prefillContact(
          `Plan ${plan.name}`,
          `Me interesa el Plan ${plan.name} con facturación ${cycleLabel} (${priceLabel} de referencia).`
        );
      });
    });
  }

  function initPricing() {
    renderPlans();
    $$('[data-billing]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.billing = btn.dataset.billing;
        $$('[data-billing]').forEach(b => b.classList.toggle('is-active', b === btn));
        renderPlans();
      });
    });
    $$('[data-currency]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.currency = btn.dataset.currency;
        $$('[data-currency]').forEach(b => b.classList.toggle('is-active', b === btn));
        renderPlans();
      });
    });
  }

  /* ---------- FAQ Accordion ---------- */
  function initFaq() {
    const wrap = $('#faq-list');
    wrap.innerHTML = FAQS.map((item, idx) => `
      <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="faq-panel-${idx}">
          <span>${item.q}</span>
          <svg class="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </button>
        <div class="faq-panel" id="faq-panel-${idx}">
          <div class="faq-panel__inner">
            <p>${item.a}</p>
          </div>
        </div>
      </div>
    `).join('');

    $$('.faq-trigger', wrap).forEach(trigger => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        const willOpen = !item.classList.contains('is-open');
        $$('.faq-item', wrap).forEach(el => {
          el.classList.remove('is-open');
          $('.faq-trigger', el).setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ---------- Contact Form & Validation ---------- */
  function prefillContact(interestValue, messageText) {
    const form = $('#contact-form');
    const confirmBox = $('#confirmation-box');
    form.style.display = 'block';
    confirmBox.classList.remove('is-visible');

    const select = $('#input-interest');
    const hasOption = Array.from(select.options).some(opt => opt.value === interestValue);
    if (hasOption) select.value = interestValue;

    if (messageText) {
      $('#input-message').value = messageText;
    }
    saveDraft();
    $('#contacto').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => $('#input-name').focus({ preventScroll: true }), 450);
    showToast(`Seleccionado: ${interestValue}`);
  }

  function saveDraft() {
    try {
      const draft = {
        name: $('#input-name').value,
        email: $('#input-email').value,
        company: $('#input-company').value,
        size: $('#input-size').value,
        interest: $('#input-interest').value,
        message: $('#input-message').value,
        nda: $('#input-nda').checked
      };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      // ignore storage errors
    }
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (d.name) $('#input-name').value = d.name;
      if (d.email) $('#input-email').value = d.email;
      if (d.company) $('#input-company').value = d.company;
      if (d.size) $('#input-size').value = d.size;
      if (d.interest) $('#input-interest').value = d.interest;
      if (d.message) $('#input-message').value = d.message;
      if (typeof d.nda === 'boolean') $('#input-nda').checked = d.nda;
    } catch {
      // ignore storage errors
    }
  }

  function setFieldError(name, message) {
    const field = $(`[data-field="${name}"]`);
    const err = $(`#error-${name}`);
    if (field) field.classList.toggle('has-error', Boolean(message));
    if (err) err.textContent = message;
  }

  function validateForm() {
    let valid = true;
    const name = $('#input-name').value.trim();
    const email = $('#input-email').value.trim();
    const company = $('#input-company').value.trim();
    const message = $('#input-message').value.trim();

    if (name.length < 2) {
      setFieldError('name', 'Ingresá tu nombre completo.');
      valid = false;
    } else setFieldError('name', '');

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      setFieldError('email', 'Ingresá un correo electrónico válido.');
      valid = false;
    } else setFieldError('email', '');

    if (company.length < 2) {
      setFieldError('company', 'Indicá el nombre de tu empresa o proyecto.');
      valid = false;
    } else setFieldError('company', '');

    if (message.length < 12) {
      setFieldError('message', 'Contanos brevemente tu necesidad (mínimo 12 caracteres).');
      valid = false;
    } else setFieldError('message', '');

    return valid;
  }

  function buildWhatsAppMessage({ ticket, name, email, company, size, interest, nda, message }) {
    const lines = [
      `*Nuevo pedido — ${CONFIG.brandName}*`,
      `*Referencia:* ${ticket}`,
      `*Servicio/Plan:* ${interest}`,
      '',
      `*Nombre:* ${name}`,
      `*Empresa:* ${company} (${size} personas)`,
      `*Email:* ${email}`,
      `*Acuerdo NDA:* ${nda ? 'Sí, solicito NDA previo' : 'No requerido por ahora'}`,
      '',
      `*Detalle:*`,
      message
    ];
    return lines.join('\n');
  }

  function buildWhatsAppUrl(text) {
    const cleanPhone = String(CONFIG.whatsappNumber || '').replace(/\D/g, '');
    const encoded = encodeURIComponent(text);
    return cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
  }

  function initContact() {
    const form = $('#contact-form');
    const confirmBox = $('#confirmation-box');
    const displayEl = $('#wa-display-number');
    const warningEl = $('#wa-setup-warning');
    const openWaBtn = $('#open-whatsapp-btn');
    const previewEl = $('#wa-message-preview');
    const hasConfiguredPhone = Boolean(String(CONFIG.whatsappNumber || '').replace(/\D/g, ''));

    if (displayEl && hasConfiguredPhone) {
      const label = CONFIG.whatsappDisplay || `+${String(CONFIG.whatsappNumber).replace(/\D/g, '')}`;
      displayEl.innerHTML = `<a href="https://wa.me/${String(CONFIG.whatsappNumber).replace(/\D/g, '')}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
    }

    loadDraft();

    form.addEventListener('input', e => {
      if (e.target.name) setFieldError(e.target.name, '');
      saveDraft();
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!validateForm()) {
        showToast('Revisá los campos marcados antes de enviar');
        return;
      }

      const ticket = `AS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const payload = {
        ticket,
        name: $('#input-name').value.trim(),
        email: $('#input-email').value.trim(),
        company: $('#input-company').value.trim(),
        size: $('#input-size').value,
        interest: $('#input-interest').value,
        message: $('#input-message').value.trim(),
        nda: $('#input-nda').checked
      };

      const waText = buildWhatsAppMessage(payload);
      const waUrl = buildWhatsAppUrl(waText);

      $('#ticket-code').textContent = ticket;
      previewEl.textContent = waText;
      openWaBtn.setAttribute('href', waUrl);

      if (warningEl) {
        warningEl.hidden = hasConfiguredPhone;
      }

      form.style.display = 'none';
      confirmBox.classList.add('is-visible');

      if (hasConfiguredPhone) {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        showToast('Abriendo WhatsApp con tu pedido...');
      } else {
        showToast('Mensaje listo. Agregá tu número en CONFIG.whatsappNumber');
      }
    });

    $('#copy-ticket-btn').addEventListener('click', async () => {
      const code = $('#ticket-code').textContent;
      try {
        await navigator.clipboard.writeText(code);
        showToast(`Código ${code} copiado`);
      } catch {
        showToast(`Referencia: ${code}`);
      }
    });

    $('#copy-message-btn').addEventListener('click', async () => {
      const msg = previewEl.textContent;
      try {
        await navigator.clipboard.writeText(msg);
        showToast('Mensaje para WhatsApp copiado');
      } catch {
        showToast('Copiá el mensaje desde el recuadro');
      }
    });

    $('#new-inquiry-btn').addEventListener('click', () => {
      form.style.display = 'block';
      confirmBox.classList.remove('is-visible');
      saveDraft();
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------- Bootstrap ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initServices();
    initQuiz();
    initPricing();
    initFaq();
    initContact();
    initReveal();
  });
})();
