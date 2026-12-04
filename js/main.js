/* ==========================================================================
   Portfolio - Ревякин | Vanilla JavaScript (ES6)
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initGlobalModal();
  initEducationModal();
  initResumeLightbox();
  initAchievementsPage();
  initGalleryPage();
  initContactsForm();
});

/* 1. Mobile Navigation */
function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* 2. Global Modal / Lightbox */
let openModalFn = null;
let closeModalFn = null;

function initGlobalModal() {
  const modal = document.getElementById("globalModal");
  const body = document.getElementById("globalModalBody");
  if (!modal || !body) return;

  openModalFn = (html) => {
    body.innerHTML = html;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  closeModalFn = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    body.innerHTML = "";
    document.body.style.overflow = "";
  };

  modal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModalFn);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModalFn();
    }
  });
}

/* 3. Education page: Profession 14621 Modal */
function initEducationModal() {
  const btn = document.getElementById("openProfessionModal");
  if (!btn || !openModalFn) return;

  btn.addEventListener("click", () => {
    openModalFn(`
      <span class="doc-tag" style="margin-bottom:10px;">Профессия рабочего • ОКПДТР 14621</span>
      <h2 style="margin-bottom:12px; color:#0f172a;">14621 Монтажник санитарно-технических систем и оборудования</h2>
      <p style="margin-bottom:14px; color:#334155;">
        Рабочая профессия осваивается в рамках основной профессиональной образовательной программы «Профессионалитет» по специальности 08.02.13.
      </p>
      <h3 style="font-size:1rem; margin-bottom:8px; color:#0f172a;">Основные виды выполняемых работ:</h3>
      <ul class="clean-list" style="margin-bottom:18px; color:#334155;">
        <li>Комплектование, разметка и прокладка трубопроводов систем отопления, водоснабжения, канализации и газоснабжения.</li>
        <li>Установка и обвязка санитарно-технических приборов, запорно-регулирующей арматуры и узлов учёта.</li>
        <li>Сборка, крепление и герметизация узлов и агрегатов инженерных сетей.</li>
        <li>Гидравлические и пневматические испытания смонтированных систем и проверка герметичности соединений.</li>
        <li>Техническое обслуживание, диагностика неисправностей и текущий ремонт внутренних санитарно-технических систем.</li>
      </ul>
      <div class="btn-group">
        <a class="btn btn-primary" href="https://classinform.ru/profstandarty/16.089-montazhnik-sanitarno-tekhnicheskikh-sistem-i-oborudovaniia.html" target="_blank" rel="noopener noreferrer">
          Открыть Профстандарт 16.089
        </a>
      </div>
    `);
  });
}

/* 4. Resume page: Image zoom */
function initResumeLightbox() {
  const img = document.getElementById("resumeImagePreview");
  if (!img || !openModalFn) return;

  img.addEventListener("click", () => {
    openModalFn(`
      <h3 style="margin-bottom:12px; color:#0f172a;">Резюме — Данила Евгеньевич Ревякин</h3>
      <img src="${img.getAttribute("src")}" alt="Резюме" style="width:100%; border-radius:6px; border:1px solid #e2e8f0;">
    `);
  });
}

/* 5. Achievements page (Practice 9) */
function initAchievementsPage() {
  const container = document.getElementById("achievementsContainer");
  if (!container) return;

  const STORAGE_KEY = "portfolio_revyakin_achievements_v1";
  const CATEGORIES = [
    { id: "contests", title: "Конкурсы" },
    { id: "olympiads", title: "Олимпиады" },
    { id: "conferences", title: "Конференции и выставки" },
    { id: "social", title: "Общественная деятельность" },
    { id: "sport", title: "Творчество и спорт" },
    { id: "other", title: "Разное" },
  ];

  let activeFilter = "all";
  let items = loadData(STORAGE_KEY, []);

  const toggleFormBtn = document.getElementById("toggleAchFormBtn");
  const formPanel = document.getElementById("achFormPanel");
  const form = document.getElementById("achForm");
  const filterBtns = document.querySelectorAll(".filter-btn");

  if (toggleFormBtn && formPanel) {
    toggleFormBtn.addEventListener("click", () => {
      formPanel.classList.toggle("open");
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.category || "all";
      render();
    });
  });

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const category = document.getElementById("achCategory").value;
      const title = document.getElementById("achTitle").value.trim();
      const year = document.getElementById("achYear").value.trim();
      const fileInput = document.getElementById("achFile");
      if (!title || !year) return;

      const saveItem = (imageDataUrl) => {
        items.unshift({
          id: Date.now().toString(),
          category,
          title,
          year,
          image: imageDataUrl || "",
        });
        saveData(STORAGE_KEY, items);
        form.reset();
        formPanel.classList.remove("open");
        render();
      };

      const file = fileInput.files && fileInput.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = () => saveItem(reader.result);
        reader.readAsDataURL(file);
      } else {
        saveItem("");
      }
    });
  }

  function render() {
    const visibleCategories = activeFilter === "all"
      ? CATEGORIES
      : CATEGORIES.filter((c) => c.id === activeFilter);

    container.innerHTML = visibleCategories.map((cat) => {
      const catItems = items.filter((i) => i.category === cat.id);
      const countText = catItems.length > 0 ? `Добавлено: ${catItems.length}` : "В процессе пополнения";

      const content = catItems.length === 0
        ? `<div class="ach-empty">Раздел «${cat.title}» находится в процессе пополнения. Нажмите «+ Добавить достижение», чтобы прикрепить грамоту, диплом или сертификат с указанием года участия.</div>`
        : `<div class="ach-items">${catItems.map((item) => `
            <article class="ach-item">
              ${item.image
                ? `<img src="${item.image}" alt="${escapeHtml(item.title)}" data-zoom-img="${item.id}">`
                : `<div style="height:120px; background:#eff6ff; color:#1d4ed8; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:0.86rem; padding:12px; text-align:center;">Документ без фото</div>`
              }
              <div class="ach-item-body">
                <div>
                  <div class="ach-item-year">${escapeHtml(item.year)} г.</div>
                  <div class="ach-item-title">${escapeHtml(item.title)}</div>
                </div>
                <button type="button" class="btn btn-sm btn-danger" data-del-ach="${item.id}">Удалить</button>
              </div>
            </article>
          `).join("")}</div>`;

      return `
        <section class="ach-category-card">
          <div class="ach-category-head">
            <h3>${cat.title}</h3>
            <span class="count-pill">${countText}</span>
          </div>
          ${content}
        </section>
      `;
    }).join("");

    container.querySelectorAll("[data-del-ach]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.delAch;
        items = items.filter((x) => x.id !== id);
        saveData(STORAGE_KEY, items);
        render();
      });
    });

    container.querySelectorAll("[data-zoom-img]").forEach((img) => {
      img.addEventListener("click", () => {
        const found = items.find((x) => x.id === img.dataset.zoomImg);
        if (!found || !openModalFn) return;
        openModalFn(`
          <h3 style="margin-bottom:6px; color:#0f172a;">${escapeHtml(found.title)}</h3>
          <p style="margin-bottom:14px; color:#1d4ed8; font-weight:600;">Год участия: ${escapeHtml(found.year)}</p>
          <img src="${found.image}" alt="${escapeHtml(found.title)}" style="width:100%; border-radius:8px;">
        `);
      });
    });
  }

  render();
}

/* 6. Gallery page (Practice 10 — Biology Project Table & Add Buttons) */
function initGalleryPage() {
  const tbody = document.getElementById("projectsTableBody");
  if (!tbody) return;

  const STORAGE_KEY = "portfolio_revyakin_biology_projects_v1";
  const DEFAULT_PROJECTS = [
    {
      id: "bio-main",
      title: "Индивидуальный проект по биологии (название уточняется)",
      subject: "Биология",
      year: "2025–2026",
      pdfName: "",
      pdfUrl: "",
      presName: "",
      presUrl: "",
    },
  ];

  // Runtime blob URLs for large files added in the current session
  const sessionFiles = {};
  let projects = loadData(STORAGE_KEY, DEFAULT_PROJECTS);

  const toggleBtn = document.getElementById("toggleProjectFormBtn");
  const formPanel = document.getElementById("projectFormPanel");
  const form = document.getElementById("projectForm");
  const resetBtn = document.getElementById("resetProjectsBtn");

  if (toggleBtn && formPanel) {
    toggleBtn.addEventListener("click", () => {
      formPanel.classList.toggle("open");
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      projects = JSON.parse(JSON.stringify(DEFAULT_PROJECTS));
      saveData(STORAGE_KEY, projects);
      render();
    });
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const title = document.getElementById("projTitle").value.trim();
      const subject = document.getElementById("projSubject").value.trim() || "Биология";
      const year = document.getElementById("projYear").value.trim() || "2026";
      const pdfInput = document.getElementById("projPdf");
      const presInput = document.getElementById("projPres");

      if (!title) return;

      const id = "proj-" + Date.now();
      const pdfFile = pdfInput.files && pdfInput.files[0];
      const presFile = presInput.files && presInput.files[0];

      const pdfPrepared = await prepareFile(id + "_pdf", pdfFile);
      const presPrepared = await prepareFile(id + "_pres", presFile);

      projects.push({
        id,
        title,
        subject,
        year,
        pdfName: pdfPrepared.name,
        pdfUrl: pdfPrepared.dataUrl,
        presName: presPrepared.name,
        presUrl: presPrepared.dataUrl,
      });

      saveData(STORAGE_KEY, projects);
      form.reset();
      document.getElementById("projSubject").value = "Биология";
      document.getElementById("projYear").value = "2025–2026";
      formPanel.classList.remove("open");
      render();
    });
  }

  async function prepareFile(key, file) {
    if (!file) return { name: "", dataUrl: "" };
    const blobUrl = URL.createObjectURL(file);
    sessionFiles[key] = blobUrl;

    // Persist small files (< 1.5 MB) in localStorage; larger files stay active in current session
    if (file.size <= 1.5 * 1024 * 1024) {
      const dataUrl = await readAsDataUrl(file);
      return { name: file.name, dataUrl };
    }
    return { name: file.name, dataUrl: "" };
  }

  function readAsDataUrl(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => resolve("");
      reader.readAsDataURL(file);
    });
  }

  function render() {
    if (projects.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:#475569; padding:24px;">Список проектов пуст. Нажмите «+ Добавить проект по биологии».</td></tr>`;
      return;
    }

    tbody.innerHTML = projects.map((p, idx) => {
      const pdfLink = p.pdfUrl || sessionFiles[p.id + "_pdf"] || "";
      const presLink = p.presUrl || sessionFiles[p.id + "_pres"] || "";
      const isReady = Boolean(p.pdfName && p.presName);

      const pdfCell = p.pdfName
        ? `<div class="file-cell">
             ${pdfLink ? `<a class="btn btn-sm btn-outline" href="${pdfLink}" download="${escapeHtml(p.pdfName)}" target="_blank">Скачать PDF</a>` : `<span style="font-size:0.84rem;">${escapeHtml(p.pdfName)}</span>`}
             <label class="btn btn-sm btn-outline" style="cursor:pointer;">Заменить<input type="file" accept=".pdf" class="hidden-input" data-attach-pdf="${p.id}"></label>
           </div>`
        : `<label class="btn btn-sm btn-primary" style="cursor:pointer;">+ Добавить PDF<input type="file" accept=".pdf" class="hidden-input" data-attach-pdf="${p.id}"></label>`;

      const presCell = p.presName
        ? `<div class="file-cell">
             ${presLink ? `<a class="btn btn-sm btn-outline" href="${presLink}" download="${escapeHtml(p.presName)}" target="_blank">Скачать</a>` : `<span style="font-size:0.84rem;">${escapeHtml(p.presName)}</span>`}
             <label class="btn btn-sm btn-outline" style="cursor:pointer;">Заменить<input type="file" accept=".pdf,.ppt,.pptx" class="hidden-input" data-attach-pres="${p.id}"></label>
           </div>`
        : `<label class="btn btn-sm btn-outline" style="cursor:pointer;">+ Добавить презентацию<input type="file" accept=".pdf,.ppt,.pptx" class="hidden-input" data-attach-pres="${p.id}"></label>`;

      return `
        <tr>
          <td><strong>${idx + 1}</strong></td>
          <td>
            <strong style="color:#0f172a;">${escapeHtml(p.title)}</strong>
          </td>
          <td>${escapeHtml(p.subject)}</td>
          <td>${escapeHtml(p.year)}</td>
          <td>${pdfCell}</td>
          <td>${presCell}</td>
          <td>
            <div class="file-cell">
              <span class="status-chip ${isReady ? "status-ready" : "status-pending"}">${isReady ? "Загружен" : "Ожидает файлы"}</span>
              <button type="button" class="btn btn-sm btn-outline" data-edit-title="${p.id}">Изменить</button>
              <button type="button" class="btn btn-sm btn-danger" data-del-proj="${p.id}">Удалить</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    // Bind inline PDF attach
    tbody.querySelectorAll("[data-attach-pdf]").forEach((input) => {
      input.addEventListener("change", async () => {
        const id = input.dataset.attachPdf;
        const file = input.files && input.files[0];
        if (!file) return;
        const proj = projects.find((x) => x.id === id);
        if (!proj) return;
        const prep = await prepareFile(id + "_pdf", file);
        proj.pdfName = prep.name;
        proj.pdfUrl = prep.dataUrl;
        saveData(STORAGE_KEY, projects);
        render();
      });
    });

    // Bind inline Presentation attach
    tbody.querySelectorAll("[data-attach-pres]").forEach((input) => {
      input.addEventListener("change", async () => {
        const id = input.dataset.attachPres;
        const file = input.files && input.files[0];
        if (!file) return;
        const proj = projects.find((x) => x.id === id);
        if (!proj) return;
        const prep = await prepareFile(id + "_pres", file);
        proj.presName = prep.name;
        proj.presUrl = prep.dataUrl;
        saveData(STORAGE_KEY, projects);
        render();
      });
    });

    // Bind Edit title
    tbody.querySelectorAll("[data-edit-title]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.editTitle;
        const proj = projects.find((x) => x.id === id);
        if (!proj) return;
        const updated = window.prompt("Введите наименование проекта по биологии:", proj.title);
        if (updated && updated.trim()) {
          proj.title = updated.trim();
          saveData(STORAGE_KEY, projects);
          render();
        }
      });
    });

    // Bind Delete row
    tbody.querySelectorAll("[data-del-proj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.delProj;
        projects = projects.filter((x) => x.id !== id);
        saveData(STORAGE_KEY, projects);
        render();
      });
    });
  }

  render();
}

/* 7. Contacts Page Built-in Form (Practice 12) */
function initContactsForm() {
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("contactFeedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cfName").value.trim();
    const phone = document.getElementById("cfPhone").value.trim();
    const email = document.getElementById("cfEmail").value.trim();
    const message = document.getElementById("cfMessage").value.trim();

    if (!name || !email || !message) {
      feedback.className = "form-feedback error show";
      feedback.textContent = "Пожалуйста, заполните имя и фамилию, адрес электронной почты и текст сообщения.";
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      feedback.className = "form-feedback error show";
      feedback.textContent = "Укажите корректный адрес электронной почты.";
      return;
    }

    const subject = encodeURIComponent(`Обратная связь с сайта Portfolio - Ревякин от ${name}`);
    const bodyText = encodeURIComponent(
      `Имя и фамилия: ${name}\nТелефон: ${phone || "не указан"}\nEmail: ${email}\n\nСообщение:\n${message}`
    );
    const mailtoUrl = `mailto:danilarevakin5@gmail.com?subject=${subject}&body=${bodyText}`;

    feedback.className = "form-feedback success show";
    feedback.innerHTML = `
      <strong>Спасибо, ${escapeHtml(name)}! Ваше обращение сформировано.</strong><br>
      <span style="display:block; margin:6px 0 10px;">Чтобы отправить письмо напрямую на почту danilarevakin5@gmail.com, нажмите кнопку ниже:</span>
      <a class="btn btn-sm btn-primary" href="${mailtoUrl}">Отправить через почтовый клиент</a>
    `;

    form.reset();
  });
}

/* Helpers */
function loadData(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return JSON.parse(JSON.stringify(fallback));
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : JSON.parse(JSON.stringify(fallback));
  } catch {
    return JSON.parse(JSON.stringify(fallback));
  }
}

function saveData(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
