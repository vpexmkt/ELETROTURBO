/* ==========================================================================
   ELETROTURBO — INTERACTIVITY, GSAP CHOREOGRAPHY & WHATSAPP CONVERSION FLOW
   ========================================================================== */

(() => {
  const WHATSAPP_NUMBER = '5537998199744';

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  // ------------------------------------------------------------------------
  // 1. Mobile Navigation Drawer
  // ------------------------------------------------------------------------
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
      mobileBtn.setAttribute('aria-label', isOpen ? 'Fechar Menu' : 'Abrir Menu');
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.setAttribute('aria-label', 'Abrir Menu');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 2. Scroll Progress Energy Bar
  // ------------------------------------------------------------------------
  const progressBar = document.getElementById('scroll-progress-bar');
  const updateProgress = () => {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    progressBar.style.width = `${pct}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // ------------------------------------------------------------------------
  // 3. Custom Magnetic Cursor (Desktop Fine Pointer)
  // ------------------------------------------------------------------------
  const cursor = document.getElementById('custom-cursor');
  if (cursor && window.matchMedia('(hover: hover) and (pointer: fine)').matches && window.innerWidth >= 1024) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let curX = mouseX;
    let curY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.classList.add('is-active');
    });

    const renderCursor = () => {
      curX += (mouseX - curX) * 0.2;
      curY += (mouseY - curY) * 0.2;
      cursor.style.left = `${curX}px`;
      cursor.style.top = `${curY}px`;
      requestAnimationFrame(renderCursor);
    };
    requestAnimationFrame(renderCursor);

    const interactiveEls = document.querySelectorAll('a, button, input, .service-tab, .diff-card');
    interactiveEls.forEach((el) => {
      el.addEventListener('mouseenter', () => cursor.classList.add('is-hovering'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('is-hovering'));
    });
  }

  // Magnetic Button Effect
  document.querySelectorAll('.magnetic-btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.14;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.14;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // ------------------------------------------------------------------------
  // 4. Interactive Services Bento Hub (01 - 04)
  // ------------------------------------------------------------------------
  const SERVICES_DATA = {
    urbana: {
      badge: 'NORMAS CEMIG ND-5.1',
      title: 'Ligação Nova Urbana',
      desc: 'Ligação completa para casas, prédios, comércios e obras novas em área urbana. Dimensionamos o padrão monofásico, bifásico ou trifásico ideal e cuidamos da solicitação até o medidor instalado.',
      bullets: [
        'Orientação completa de padrão e aterramento',
        'Abertura e acompanhamento de protocolo CEMIG',
        'Vistoria aprovada sem retrabalho',
      ],
      waText: 'Olá EletroTurbo! Gostaria de contratar o serviço de Ligação Nova Urbana (CEMIG).',
    },
    rural: {
      badge: 'NORMAS CEMIG ND-5.2',
      title: 'Ligação Nova Rural',
      desc: 'Atendimento especializado para sítios, fazendas, chácaras e sistemas de irrigação. Avaliamos distância de rede, queda de tensão, postes e transformadores para aprovar sua energia no campo.',
      bullets: [
        'Levantamento técnico de rede e demanda rural',
        'Documentação fundiária e croqui georreferenciado',
        'Suporte completo da solicitação à energização',
      ],
      waText: 'Olá EletroTurbo! Preciso de uma Ligação Nova Rural (CEMIG) para minha propriedade.',
    },
    carga: {
      badge: 'DIMENSIONAMENTO TÉCNICO',
      title: 'Alteração de Carga',
      desc: 'Vai ampliar seu negócio, instalar máquinas, ar-condicionado ou energia solar? Realizamos aumento ou redução de carga, mudança para bifásico/trifásico e adequação do padrão de entrada.',
      bullets: [
        'Cálculo preciso de demanda e disjuntores',
        'Adequação para motores, bombas e fotovoltaica',
        'Evite quedas de energia e multas por sobrecarga',
      ],
      waText: 'Olá EletroTurbo! Preciso fazer uma Alteração / Aumento de Carga junto à CEMIG.',
    },
    titularidade: {
      badge: 'SEM FILAS & SEM ERROS',
      title: 'Troca de Titularidade',
      desc: 'Transferência ágil e segura da conta de energia para seu nome ou empresa em casos de compra, venda ou locação de imóveis urbanos e rurais, sem perder tempo com burocracia.',
      bullets: [
        'Conferência documental prévia sem indeferimentos',
        'Atendimento residencial, comercial e rural',
        'Acompanhamento até a atualização cadastral',
      ],
      waText: 'Olá EletroTurbo! Preciso realizar uma Troca de Titularidade CEMIG.',
    },
  };

  const serviceTabs = document.querySelectorAll('.service-tab');
  const srvBadge = document.getElementById('srv-badge');
  const srvTitle = document.getElementById('srv-title');
  const srvDesc = document.getElementById('srv-desc');
  const srvBullets = document.getElementById('srv-bullets');
  const srvWaBtn = document.getElementById('srv-wa-btn');
  const detailPanel = document.getElementById('service-detail-panel');

  function activateService(key) {
    const data = SERVICES_DATA[key];
    if (!data) return;

    serviceTabs.forEach((tab) => {
      const match = tab.dataset.service === key;
      tab.classList.toggle('active', match);
      tab.setAttribute('aria-selected', String(match));
    });

    if (detailPanel) {
      detailPanel.style.opacity = '0.25';
      detailPanel.style.transform = 'translateY(6px)';
    }

    setTimeout(() => {
      if (srvBadge) srvBadge.textContent = data.badge;
      if (srvTitle) srvTitle.textContent = data.title;
      if (srvDesc) srvDesc.textContent = data.desc;
      if (srvBullets) {
        srvBullets.innerHTML = data.bullets.map((item) => `<li>${item}</li>`).join('');
      }
      if (srvWaBtn) {
        srvWaBtn.href = buildWhatsAppUrl(data.waText);
      }
      if (detailPanel) {
        detailPanel.style.transition = 'opacity 0.28s ease, transform 0.28s ease';
        detailPanel.style.opacity = '1';
        detailPanel.style.transform = 'translateY(0)';
      }
    }, 110);
  }

  serviceTabs.forEach((tab) => {
    tab.addEventListener('click', () => activateService(tab.dataset.service));
  });

  document.querySelectorAll('[data-jump-service]').forEach((link) => {
    link.addEventListener('click', () => {
      activateService(link.dataset.jumpService);
    });
  });

  // ------------------------------------------------------------------------
  // 5. Interactive CEMIG Simulator ("Monte Sua Solicitação")
  // ------------------------------------------------------------------------
  const simState = {
    location: 'Área Urbana (Casa / Comércio)',
    service: 'Ligação Nova de Energia',
    phase: 'Monofásico (Uso residencial básico)',
    city: '',
  };

  const simRecTitle = document.getElementById('sim-rec-title');
  const simRecDesc = document.getElementById('sim-rec-desc');
  const simChecklist = document.getElementById('sim-checklist');
  const simWaCta = document.getElementById('sim-whatsapp-cta');
  const simCityInput = document.getElementById('sim-city');

  function updateSimulatorOutput() {
    const isRural = simState.location.includes('Rural');
    const isCarga = simState.service.includes('Carga');
    const isTitularidade = simState.service.includes('Titularidade');

    let title = `${simState.service.split(' de ')[0]} — ${isRural ? 'Padrão Rural CEMIG' : 'Padrão Urbano CEMIG'}`;
    let desc = '';
    let docs = [];

    if (isTitularidade) {
      title = `Troca de Titularidade — ${isRural ? 'Imóvel Rural' : 'Imóvel Urbano'}`;
      desc = 'Conferimos toda a documentação antes do protocolo na CEMIG para garantir transferência rápida da conta sem bloqueios cadastrais.';
      docs = [
        'RG e CPF (ou CNPJ + Contrato Social)',
        'Contrato de compra e venda, escritura ou locação',
        'Número da instalação / conta de energia atual',
      ];
    } else if (isCarga) {
      title = `Alteração de Carga — ${simState.phase.split(' ')[0]}`;
      desc = 'Avaliamos os equipamentos que serão ligados e dimensionamos disjuntor, ramal e padrão CEMIG para evitar quedas ou reprovação na vistoria.';
      docs = [
        'Conta de energia atual (número da instalação)',
        'Lista dos principais equipamentos / potência estimada',
        'Foto atual do padrão de entrada (se disponível)',
      ];
    } else if (isRural) {
      title = `Ligação Nova Rural — ${simState.phase.split(' ')[0]}`;
      desc = 'Analisamos a distância até a rede CEMIG mais próxima, necessidade de extensão ou transformador e normas ND-5.2 para ligar sua propriedade rural.';
      docs = [
        'RG/CPF do titular e documento da propriedade (CAR/Matrícula)',
        'Coordenadas ou localização exata no Google Maps',
        'Previsão de equipamentos (bomba, ordenha, casa, etc.)',
      ];
    } else {
      title = `Ligação Nova Urbana — ${simState.phase.split(' ')[0]}`;
      desc = 'Ideal para imóveis urbanos sem medição ativa. Garantimos que o padrão de entrada, aterramento e documentos estejam 100% conformes à norma ND-5.1.';
      docs = [
        'RG e CPF (ou CNPJ + Contrato Social)',
        'Comprovante de propriedade, posse ou contrato de locação',
        'Endereço completo com numeração ou referência vizinha',
      ];
    }

    if (simRecTitle) simRecTitle.textContent = title;
    if (simRecDesc) simRecDesc.textContent = desc;
    if (simChecklist) {
      simChecklist.innerHTML = docs.map((d) => `<li>${d}</li>`).join('');
    }

    if (simWaCta) {
      const cityLine = simState.city.trim() ? `\n• Cidade/Região: ${simState.city.trim()}` : '';
      const msg =
        `Olá EletroTurbo! Fiz a simulação no site e preciso de atendimento CEMIG:\n` +
        `• Local: ${simState.location}\n` +
        `• Serviço: ${simState.service}\n` +
        `• Padrão/Fase: ${simState.phase}${cityLine}\n` +
        `Gostaria de receber orientações e orçamento.`;
      simWaCta.href = buildWhatsAppUrl(msg);
    }
  }

  document.querySelectorAll('.sim-options-row').forEach((group) => {
    const groupKey = group.dataset.group;
    group.querySelectorAll('.sim-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        group.querySelectorAll('.sim-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        simState[groupKey] = chip.dataset.value;
        updateSimulatorOutput();
      });
    });
  });

  if (simCityInput) {
    simCityInput.addEventListener('input', (e) => {
      simState.city = e.target.value;
      updateSimulatorOutput();
    });
  }

  updateSimulatorOutput();

  // ------------------------------------------------------------------------
  // 6. Testimonials Active Highlight Switcher
  // ------------------------------------------------------------------------
  const testimonialCards = Array.from(document.querySelectorAll('.testimonial-card'));
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  let activeTestimonialIdx = 0;

  function highlightTestimonial(idx) {
    if (!testimonialCards.length) return;
    activeTestimonialIdx = (idx + testimonialCards.length) % testimonialCards.length;
    testimonialCards.forEach((card, i) => {
      card.classList.toggle('is-highlighted', i === activeTestimonialIdx);
    });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => highlightTestimonial(activeTestimonialIdx - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => highlightTestimonial(activeTestimonialIdx + 1));
  highlightTestimonial(0);

  // ------------------------------------------------------------------------
  // 7. FAQ Accordion
  // ------------------------------------------------------------------------
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const panel = item.querySelector('.faq-panel');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-panel').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });

  // ------------------------------------------------------------------------
  // 8. Quick WhatsApp Forms (CTA Section & Footer)
  // ------------------------------------------------------------------------
  const quickForm = document.getElementById('quick-wa-form');
  const quickInput = document.getElementById('quick-wa-input');
  if (quickForm && quickInput) {
    quickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = quickInput.value.trim();
      const text = val
        ? `Olá EletroTurbo! Meu nome/solicitação é: ${val}. Gostaria de atendimento CEMIG.`
        : 'Olá EletroTurbo! Gostaria de solicitar atendimento para ligação de energia CEMIG.';
      window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
    });
  }

  const footerForm = document.getElementById('footer-wa-form');
  const footerInput = document.getElementById('footer-wa-input');
  if (footerForm && footerInput) {
    footerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = footerInput.value.trim();
      const text = val
        ? `Olá EletroTurbo! Vim pelo rodapé do site: ${val}`
        : 'Olá EletroTurbo! Gostaria de falar com a equipe credenciada CEMIG.';
      window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
    });
  }

  // Dynamic Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // ------------------------------------------------------------------------
  // 9. GSAP + ScrollTrigger Luxury Animations
  // ------------------------------------------------------------------------
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof window.gsap === 'undefined') return;
    const gsap = window.gsap;

    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    gsap.from('.reveal-hero', {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });

    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.counter').forEach((counter) => {
        const target = parseInt(counter.dataset.target || '0', 10);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: counter,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            counter.textContent = String(Math.round(obj.val));
          },
        });
      });
    }
  });
})();
