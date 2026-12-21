/* مُلَخَّصات الأزهر — المستوى الثالث
   Para adicionar uma disciplina nova: edite DISCIPLINES.
   - status: 'ready' (ativo) | 'soon' (placeholder)
   - url de cada item: null → mostra aviso "قريباً" / link → abre direto.
*/

const NOTEBOOK_URL = "https://notebook.google.com/notebook/6b1d3e51-190c-481d-93d3-c02b36b099ab";

/* الترتيب: حسب ترتيب الامتحانات في التقويم — أول امتحان أولاً (بدون تواريخ) */
const DISCIPLINES = [
  {
    id: "fiqh",
    num: "١",
    title: "الفقه",
    desc: "فقه المعاملات — كتاب البيع: أركانه، والصحيح والفاسد والباطل، والبيوع الممنوعة (٢٠ درسًا).",
    status: "ready",
    items: {
      book:   { url: "content/fiqh/الكتاب الأساسي مادة الفقه.pdf" },
      summary:{ url: "content/fiqh/summary.pdf" },
      ai:     { url: NOTEBOOK_URL },
      mindmap:{ url: null }, // url direto — ou use `mindmaps` (galeria) abaixo
    },
    mindmaps: [
      { madhhab: "الحنفية", title: "صور بيع الاستيجار عند الحنفية وحكم كل صورة", img: "content/fiqh/mindmaps/hanafi.jpg" },
      { madhhab: "المالكية", title: "صور بيع الاستيجار عند المالكية وحكم كل صورة", img: "content/fiqh/mindmaps/maliki.jpg" },
      { madhhab: "الشافعية", title: "صور بيع الاستيجار عند الشافعية وحكم كل صورة", img: "content/fiqh/mindmaps/shafii.jpg" },
      { madhhab: "الحنابلة", title: "صور بيع الاستيجار عند الحنابلة وحكم كل صورة", img: "content/fiqh/mindmaps/hanbali.jpg" },
    ],
  },
  {
    id: "tafsir",
    num: "٢",
    title: "التفسير (٢)",
    desc: "مبادئ التفسير وقواعده، ودراسة سور وآيات وفق منهج المفسرين.",
    status: "ready",
    items: { book: { url: "content/tafsir/الكتاب الأساسي مادة التفسير (٢).pdf" }, summary: { url: "content/tafsir/مختصر التفسير - الملخص الذكي للمذاكرة والاختبار.pdf" }, ai: { url: NOTEBOOK_URL }, mindmap: { url: null } },
  },
  {
    id: "ijtima",
    num: "٣",
    title: "علم الاجتماع",
    desc: "مبادئ علم الاجتماع: المجموعات، المؤسسات، والظواهر الاجتماعية ودراستها.",
    status: "ready",
    items: { book: { url: "content/ijtima/الكتاب الأساسي مادة علم الاجتماع.pdf" }, summary: { url: "content/ijtima/مختصر علم الاجتماع - مراجعة شاملة للامتحان.pdf" }, ai: { url: NOTEBOOK_URL }, mindmap: { url: null } },
  },
  {
    id: "lugha",
    num: "٤",
    title: "مهارات اللغة",
    desc: "مهارات اللغة العربية: القراءة والكتابة والتعبير والنحو التطبيقي.",
    status: "ready",
    items: {
      book:   { url: "content/lugha/الكتاب الأساسي مادة مهارات اللغة.pdf" },
      summary:{ url: "content/lugha/مختصر الأساليب والقضايا اللغوية - ١٩ درسا للمذاكرة والاختبار.pdf" },
      ai:     { url: NOTEBOOK_URL },  // رابط NotebookLM المشارك
      mindmap:{ url: null },  // المشجرات
    },
  },
  {
    id: "fiqh-lugha",
    num: "٥",
    title: "فقه اللغة",
    desc: "دلالات الألفاظ واستعمالاتها في النصوص، وقواعد فهم اللغة عند الأصوليين.",
    status: "ready",
    items: { book: { url: "content/fiqh-lugha/الكتاب الأساسي مادة فقه اللغة.pdf" }, summary: { url: null }, ai: { url: NOTEBOOK_URL }, mindmap: { url: null } },
  },
  {
    id: "mantiq",
    num: "٦",
    title: "المنطق (٢)",
    desc: "التصديقات: القضايا، الأقيسة، والاستدلال وقواعده.",
    status: "ready",
    items: { book: { url: "content/mantiq/الكتاب الأساسي مادة المنطق (٢).pdf" }, summary: { url: "content/mantiq/مختصر المنطق ٢ - التصديقات.pdf" }, ai: { url: NOTEBOOK_URL }, mindmap: { url: null } },
    mindmaps: [
      { madhhab: "التصديقات", title: "أقسام القضية باعتبار النوع", img: "content/mantiq/mindmaps/aqsam-al-qadiyya.png" },
    ],
  },
  {
    id: "tareekh",
    num: "٧",
    title: "تاريخ الخلفاء",
    desc: "التاريخ السياسي والإداري لعصر الخلفاء الراشدين وما جاء بعدهم.",
    status: "ready",
    items: { book: { url: "content/tareekh/الكتاب الأساسي مادة تاريخ الخلفاء.pdf" }, summary: { url: null }, ai: { url: NOTEBOOK_URL }, mindmap: { url: null } },
  },
  {
    id: "iqtisad",
    num: "٨",
    title: "الاقتصاد الإسلامي (١)",
    desc: "مدخل إلى الاقتصاد الإسلامي: أحكام المال والتبادل والمعاملات المالية المعاصرة.",
    status: "ready",
    items: { book: { url: "content/iqtisad/الكتاب الأساسي مادة الاقتصاد الإسلامي (١).pdf" }, summary: { url: "content/iqtisad/مختصر الاقتصاد الإسلامي - للمذاكرة والاختبار.pdf" }, ai: { url: NOTEBOOK_URL }, mindmap: { url: null } },
  },
  {
    id: "sarf",
    num: "٩",
    title: "الصرف (٢)",
    desc: "تصريف الأفعال والأسماء: الأوزان والجذور والمشتقات وقواعدها.",
    status: "ready",
    items: { book: { url: "content/sarf/الكتاب الأساسي مادة الصرف (٢).pdf" }, summary: { url: "content/sarf/مختصر الصرف ٢ - للمذاكرة والاختبار.pdf" }, ai: { url: NOTEBOOK_URL }, mindmap: { url: null } },
  },
];

const ITEM_DEFS = [
  {
    key: "book",
    title: "الكتاب الأساسي",
    desc: "الكتاب الرسمي للمادة، منسّقًا وجاهزًا للقراءة والتحميل.",
    soon: (d) => `قريباً سيتم نشر الكتاب الأساسي لمادة ${d.title}`,
    icon: `<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 0 4 4.5v15z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/><path d="M9 7h7M9 11h5"/></svg>`,
  },
  {
    key: "summary",
    title: "ملخص المنهج",
    desc: "الملخص المنسّق لكامل المقرر: تعريفات، فروع، وجداول مراجعة.",
    soon: (d) => `قريباً سيتم نشر ملخصات مادة ${d.title}`,
    icon: `<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>`,
  },
  {
    key: "ai",
    title: "اسأل الذكاء الاصطناعي",
    desc: "اسأل عن أي جزء من المنهج ويجيبك الذكاء الاصطناعي من داخل المادة نفسها.",
    soon: (d) => `قريباً سيتم تفعيل أسئلة الذكاء الاصطناعي لمادة ${d.title}`,
    icon: `<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 12.5h5"/></svg>`,
  },
  {
    key: "mindmap",
    title: "المشجرات",
    desc: "خرائط ذهنية مرتبة تربط أبواب المادة ببعضها — للحفظ السريع ومراجعة الليلة قبل الامتحان.",
    soon: (d) => `لا توجد مشجرات لمادة ${d.title}`,
    icon: `<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="19" r="2.2"/><circle cx="19" cy="19" r="2.2"/><path d="M12 7.5v4M12 11.5L5.8 17M12 11.5l6.2 5.5"/></svg>`,
  },
];

const app = document.getElementById("app");
const toastEl = document.getElementById("toast");
let toastTimer;

function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
}

/* ---------- vistas ---------- */

function renderHome() {
  const cards = [];
  for (let i = 0; i < 9; i++) {
    const d = DISCIPLINES[i];
    if (d) {
      const hasContent = Object.values(d.items).some((it) => it && it.url);
      cards.push(`
        <button class="card" style="animation-delay:${i * 60}ms" data-nav="#/disc/${d.id}" aria-label="${d.title}">
          <div class="card-top">
            <span class="card-num">${d.num}</span>
            <span class="chip ${hasContent ? "ready" : "soon"}">${hasContent ? "متاح" : "قريباً"}</span>
          </div>
          <span class="card-title">${d.title}</span>
          <span class="card-desc">${d.desc}</span>
          <span class="card-footer">
            <span>عرض المادة</span>
            <span class="card-arrow" aria-hidden="true">←</span>
          </span>
        </button>`);
    } else {
      cards.push(`
        <button class="card locked" style="animation-delay:${i * 60}ms" data-locked="1" aria-label="مادة قريباً">
          <div class="card-top">
            <span class="card-num">${toArabicNum(i + 1)}</span>
            <span class="chip soon">قريباً</span>
          </div>
          <span class="card-title">مادة قريباً</span>
          <span class="card-desc">سيُعلَن اسم المادة وملخصاتها فور تجهيزها.</span>
        </button>`);
    }
  }

  app.innerHTML = `
    <section class="hero-band">
      <div class="hero-kicker">جامعة الأزهر</div>
      <h1>مُلَخَّصات المستوى الثالث</h1>
      <p class="hero-sub">الكتب الأساسية ومواد المراجعة في مكان واحد، مع إمكانية سؤال الذكاء الاصطناعي من داخل المقرر.</p>
      <div class="ornament" aria-hidden="true">
        <span class="ln"></span>
        <svg viewBox="0 0 100 100"><polygon points="50,5 61,35 95,35 67,56 78,88 50,68 22,88 33,56 5,35 39,35"/></svg>
        <span class="ln r"></span>
      </div>
    </section>
    <section class="warning-band" role="alert">
      <svg class="warn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>
      </svg>
      <p><strong>تنبيه هام:</strong> يمنع مشاركة أي رابط أو كتاب أو مختصر مع أي شخص غير متواجد في مجموعة الملخصات، ومن يفعل ذلك فلن أسامحه أمام الله سبحانه وتعالى.</p>
    </section>
    <section class="subjects-heading">
      <div>
        <span class="section-kicker">المنهج الدراسي</span>
        <h2 class="section-label">المواد</h2>
      </div>
      <span class="section-count">٩ مواد</span>
    </section>
    <section class="grid">${cards.join("")}</section>`;

  bindCards();
}

function renderDiscipline(id) {
  const d = DISCIPLINES.find((x) => x.id === id);
  if (!d) { location.hash = "#/"; return; }

  const items = ITEM_DEFS.map((def, idx) => {
    return `
      <button class="item" style="animation-delay:${idx * 80}ms" data-key="${def.key}" aria-label="${def.title}">
        <span class="item-icon">${def.icon}</span>
        <span class="item-title">${def.title}</span>
        <span class="item-desc">${def.desc}</span>
        <span class="item-cta">افتح</span>
      </button>`;
  }).join("");

  app.innerHTML = `
    <section class="disc-band">
      <a class="back" href="#/">→ كل المواد</a>
      <h1>${d.title}</h1>
      <p>${d.desc}</p>
    </section>
    <section class="items">${items}</section>`;

  app.querySelectorAll(".item").forEach((el) => {
    el.addEventListener("click", () => {
      const key = el.dataset.key;
      const def = ITEM_DEFS.find((x) => x.key === key);
      // المشجرات: se a matéria tem galeria, abre a página de mapas
      if (key === "mindmap" && d.mindmaps && d.mindmaps.length) {
        location.hash = `/disc/${d.id}/mindmaps`;
        return;
      }
      const url = (d.items[key] || {}).url;
      if (url) {
        window.open(url, "_blank", "noopener");
      } else {
        toast(def.soon(d));
      }
    });
  });
}

/* ---------- vista de المشجرات ---------- */
function renderMindmaps(d) {
  app.innerHTML = `
    <section class="disc-band">
      <a class="back" href="#/disc/${d.id}">→ ${d.title}</a>
      <h1>مشجرات ${d.title}</h1>
      <p>خرائط ذهنية مرتبة تربط أبواب المادة ببعضها — اضغط على الصورة لتكبيرها.</p>
    </section>
    <section class="mm-grid">
      ${d.mindmaps.map((mm, i) => `
        <figure class="mm-card" style="animation-delay:${i * 90}ms">
          <div class="mm-img-wrap">
            <img src="${mm.img}" alt="${mm.title}" loading="lazy">
            <span class="mm-zoom" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>
            </span>
          </div>
          <figcaption>
            <span class="mm-madhhab">${mm.madhhab}</span>
            <span class="mm-title">${mm.title}</span>
          </figcaption>
        </figure>
      `).join("")}
    </section>`;

  app.querySelectorAll(".mm-img-wrap").forEach((w) => {
    w.addEventListener("click", () => openLightbox(w.querySelector("img").src));
  });
}

function openLightbox(src) {
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML = `<img src="${src}" alt=""><button class="lb-close" aria-label="إغلاق">✕</button><span class="lb-hint">اضغط في أي مكان للإغلاق</span>`;
  lb.addEventListener("click", () => { lb.remove(); document.body.style.overflow = ""; });
  document.body.appendChild(lb);
  document.body.style.overflow = "hidden";
}

/* ---------- roteamento ---------- */

function toArabicNum(n) {
  return String(n).replace(/\d/g, (x) => "٠١٢٣٤٥٦٧٨٩"[x]);
}

function bindCards() {
  app.querySelectorAll(".card").forEach((el) => {
    el.addEventListener("click", () => {
      if (el.dataset.locked) {
        toast("قريباً سيتم نشر ملخصات هذه المادة");
      } else {
        location.hash = el.dataset.nav.replace(/^#/, "");
      }
    });
  });
}

function route() {
  const h = location.hash || "#/";
  const mm = h.match(/^#\/disc\/([\w-]+)\/mindmaps$/);
  if (mm) {
    const d = DISCIPLINES.find((x) => x.id === mm[1]);
    if (d && d.mindmaps) { renderMindmaps(d); window.scrollTo({ top: 0 }); return; }
  }
  const m = h.match(/^#\/disc\/([\w-]+)/);
  if (m) renderDiscipline(m[1]);
  else renderHome();
  window.scrollTo({ top: 0 });
}

window.addEventListener("hashchange", route);
route();
