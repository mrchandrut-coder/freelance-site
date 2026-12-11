// Live IST Clock in Trust Bar
    function updateISTClock() {
      const el = document.getElementById('ist-clock');
      if (!el) return;
      try {
        const timeStr = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }).format(new Date());
        el.textContent = `Chennai, IN · ${timeStr} IST`;
      } catch {
        el.textContent = 'Chennai, IN · IST';
      }
    }
    updateISTClock();
    setInterval(updateISTClock, 30000);

    // Toast Helper
    const toastEl = document.getElementById('toast');
    let toastTimer;
    function showToast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
    }

    // Mobile Menu
    const menuBtn = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    menuBtn?.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }));

    // Scroll Reveal & Active Nav Highlighting
    const revealEls = document.querySelectorAll('.reveal');
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(el => revealObs.observe(el));

    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 170) current = sec.getAttribute('id');
      });
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
      });
    }, { passive: true });

    // Interactive IDE Tabs
    const codeSnippets = {
      web: `
        <div><span class="ln">01</span><span class="cm">// Client Engagement Guarantee</span></div>
        <div><span class="ln">02</span><span class="kw">const</span> agreement = {</div>
        <div><span class="ln">03</span>  engineer: <span class="str">"Chandru T."</span>,</div>
        <div><span class="ln">04</span>  ipOwnership: <span class="str">"100% Client"</span>,</div>
        <div><span class="ln">05</span>  warrantyDays: <span class="num">14</span>,</div>
        <div><span class="ln">06</span>  ndaProtected: <span class="kw">true</span></div>
        <div><span class="ln">07</span>};</div>
        <div><span class="ln">08</span><span class="fn">shipWithConfidence</span>(agreement); <span class="cursor"></span></div>`,
      ai: `
        <div><span class="ln">01</span><span class="cm"># Automated workflow & AI pipeline</span></div>
        <div><span class="ln">02</span><span class="kw">def</span> <span class="fn">automate_ops</span>(business_data):</div>
        <div><span class="ln">03</span>    insights = ai_model.<span class="fn">analyze</span>(business_data)</div>
        <div><span class="ln">04</span>    <span class="fn">sync_to_dashboard</span>(insights)</div>
        <div><span class="ln">05</span>    <span class="kw">return</span> {</div>
        <div><span class="ln">06</span>        <span class="str">"hours_saved_weekly"</span>: <span class="num">12</span>,</div>
        <div><span class="ln">07</span>        <span class="str">"status"</span>: <span class="str">"production_verified"</span></div>
        <div><span class="ln">08</span>    } <span class="cursor"></span></div>`,
      api: `
        <div><span class="ln">01</span><span class="cm">$ Running pre-handoff quality audit...</span></div>
        <div><span class="ln">02</span>✓ Lighthouse Performance: 98/100</div>
        <div><span class="ln">03</span>✓ SSL, Headers &amp; Auth Rules Verified</div>
        <div><span class="ln">04</span>✓ Clean Git Repo &amp; Docs Transferred</div>
        <div><span class="ln">05</span><span class="str">Status: Ready for Client Sign-off</span></div>
        <div><span class="ln">06</span><span class="cursor"></span></div>`
    };
    const ideContainer = document.getElementById('ide-code');
    ideContainer.innerHTML = codeSnippets.web;
    document.querySelectorAll('.ide-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.ide-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        ideContainer.innerHTML = codeSnippets[tab.dataset.tab];
      });
    });

    // Service Package Quick-Select
    document.querySelectorAll('.service-select-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const serviceVal = btn.dataset.selectService;
        const selectEl = document.getElementById('service');
        selectEl.value = serviceVal;
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        showToast(`Selected "${serviceVal}" in project brief`);
      });
    });

    // Project Filtering
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        document.querySelectorAll('.project-card').forEach(card => {
          card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
        });
      });
    });

    // Interactive Scope & Timeline Estimator (₹499 – ₹5,999)
    let selectedType = {
      val: "Website Development",
      label: "Website (From ₹499)",
      days: 7,
      price: 499,
      stack: "HTML5, CSS3, Vanilla JS"
    };
    const activeAddons = new Map();

    function updateEstimator() {
      let totalDays = selectedType.days;
      let totalPrice = selectedType.price;
      activeAddons.forEach(item => {
        totalDays += item.extra;
        totalPrice += item.fee;
      });
      const cappedPrice = totalPrice;
      document.getElementById('est-title').textContent = selectedType.label;
      document.getElementById('est-price').textContent = `~₹${cappedPrice.toLocaleString('en-IN')} (indicative)`;
      document.getElementById('est-days').textContent = `~${totalDays} Working Days`;
      document.getElementById('est-stack').textContent = selectedType.stack;
      document.getElementById('est-addon-count').textContent = activeAddons.size ? `${activeAddons.size} selected` : 'None';
    }

    document.querySelectorAll('#est-type .est-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('#est-type .est-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        selectedType = {
          val: pill.dataset.val,
          label: pill.textContent,
          days: Number(pill.dataset.days),
          price: Number(pill.dataset.price),
          stack: pill.dataset.stack
        };
        updateEstimator();
      });
    });

    document.querySelectorAll('#est-addons .est-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        const name = pill.dataset.addon;
        const extra = Number(pill.dataset.extra);
        const fee = Number(pill.dataset.fee);
        if (activeAddons.has(name)) {
          activeAddons.delete(name);
          pill.classList.remove('active');
        } else {
          activeAddons.set(name, { extra, fee });
          pill.classList.add('active');
        }
        updateEstimator();
      });
    });

    document.getElementById('apply-estimate').addEventListener('click', () => {
      document.getElementById('service').value = selectedType.val;
      const addonsText = activeAddons.size ? Array.from(activeAddons.keys()).join(', ') : 'Core package only';
      const estDays = document.getElementById('est-days').textContent;
      const estPrice = document.getElementById('est-price').textContent;
      document.getElementById('details').value =
        `Interested in: ${selectedType.label} (${estPrice}, ${estDays})
Add-ons: ${addonsText}

Project goals & details:
`;
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      showToast('Blueprint & price range added to your project brief!');
    });

    // Case Study Modal Data
    const caseStudies = {
      billing: {
        title: "Real-Time Billing & POS System",
        html: `
          <h4>The Challenge</h4>
          <p>Small retail counters often rely on slow manual notebooks or bloated, expensive POS software that requires heavy training.</p>
          <h4>The Solution</h4>
          <p>Built a lightweight, browser-based billing terminal with instant item search, tax/discount calculation, Cash + UPI split payment tracking, and live daily revenue analytics.</p>
          <h4>Key Impact</h4>
          <p>Designed to simplify checkout calculations and provide a clear interface across desktop and tablet screens.</p>`
      },
      ai: {
        title: "PocketSmart AI Assistant",
        html: `
          <h4>The Challenge</h4>
          <p>Non-technical users frequently struggle to get structured, reliable answers from raw AI interfaces.</p>
          <h4>The Solution</h4>
          <p>Engineered a Python-powered assistant wrapper with structured prompt templates for quick research, document summarization, and step-by-step learning.</p>
          <h4>Key Impact</h4>
          <p>Demonstrates rapid LLM API integration, clean state handling, and practical everyday utility.</p>`
      },
      weather: {
        title: "Clarity Weather Dashboard",
        html: `
          <h4>The Challenge</h4>
          <p>Most weather apps bury essential daily conditions under ad clutter and noisy graphs.</p>
          <h4>The Solution</h4>
          <p>Designed a high-contrast, API-driven weather dashboard focusing on immediate readability, responsive cards, and clean asynchronous data fetching.</p>
          <h4>Key Impact</h4>
          <p>Delivers instant forecast clarity across mobile and desktop viewports with zero layout shift.</p>`
      },
      gdg: {
        dp: true,
        title: "GDG AASC Website",
        html: `
          <h4>The Challenge</h4>
          <p>Build a central platform for the college developer community.</p>
          <h4>The Approach</h4>
          <p>A responsive, React-based community website that brings the chapter’s activity together in one place.</p>
          <h4>Key Features</h4>
          <p>Events, technology domains, team directory, project showcase, gallery and blog.</p>
          <h4>Tech Stack</h4>
          <p>React 19, JavaScript, Tailwind CSS and a Firebase-ready architecture.</p>`
      },
      events: {
        dp: true,
        title: "College Event Organizer",
        html: `
          <h4>The Challenge</h4>
          <p>Simplify college event registration and organizer management.</p>
          <h4>The Approach</h4>
          <p>A browser-based registration and admin management system.</p>
          <h4>Key Features</h4>
          <p>18 events, seat limits, registration editing, deletion and CSV export.</p>
          <h4>Tech Stack</h4>
          <p>HTML, CSS, JavaScript and Local Storage.</p>`
      }
    };

    const modal = document.getElementById('case-modal');
    document.querySelectorAll('.project-cta').forEach(btn => {
      btn.addEventListener('click', () => {
        const data = caseStudies[btn.dataset.case];
        if (!data) return;
        const body = document.getElementById('modal-body');
        document.getElementById('modal-title').textContent = data.title;
        body.innerHTML = data.html;
        const visual = btn.closest('.project-card')?.querySelector('.project-visual');
        if (data.dp && visual) {
          const dp = visual.cloneNode(true);
          dp.classList.add('modal-dp');
          dp.setAttribute('aria-hidden', 'true');
          body.prepend(dp);
        }
        modal.showModal();
      });
    });
    ['modal-close', 'modal-dismiss', 'modal-cta'].forEach(id => {
      document.getElementById(id).addEventListener('click', () => modal.close());
    });

    // Copy Email Button
    document.getElementById('copy-email').addEventListener('click', (e) => {
      navigator.clipboard.writeText('mrchandru.t@gmail.com');
      e.target.textContent = 'Copied!';
      showToast('Copied mrchandru.t@gmail.com to clipboard');
      setTimeout(() => e.target.textContent = 'Copy', 2000);
    });

    // Form Submission -> Formatted Mailto Handoff
    document.getElementById('project-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const service = document.getElementById('service').value;
      const timeline = document.getElementById('timeline').value;
      const details = document.getElementById('details').value;

      const subject = encodeURIComponent(`Project Inquiry: ${service} (${name})`);
      const body = encodeURIComponent(
        `Hi Chandru,\n\nName: ${name}\nEmail: ${email}\nService: ${service}\nTimeline: ${timeline}\n\nProject Details:\n${details}`
      );
      window.location.href = `mailto:mrchandru.t@gmail.com?subject=${subject}&body=${body}`;
    });

    document.getElementById('copy-brief')?.addEventListener('click', () => {
      const name = document.getElementById('name').value || 'Not specified';
      const service = document.getElementById('service').value;
      const timeline = document.getElementById('timeline').value;
      const details = document.getElementById('details').value || 'Not specified';
      const summary = `Code.Studio Inquiry\nName: ${name}\nService: ${service}\nTimeline: ${timeline}\nDetails: ${details}`;
      navigator.clipboard.writeText(summary);
      showToast('Copied formatted project brief to clipboard');
    });

    document.getElementById('year').textContent = new Date().getFullYear();
