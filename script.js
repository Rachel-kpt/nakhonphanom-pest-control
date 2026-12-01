// =========================================================
// DEFAULT SITE CONFIGURATION (ค่าเริ่มต้นสำหรับพื้นที่นครพนม)
// =========================================================
const DEFAULT_CONFIG = {
  primaryColor: "#0f766e",
  accentColor: "#f59e0b",
  brandName: "นครพนม เพสท์ คอนโทรล",
  brandSub: "ผู้เชี่ยวชาญกำจัดปลวกและแมลง 12 อำเภอ",
  heroBadge: "บริการด่วนทั่วจังหวัดนครพนม • สำรวจหน้างานฟรี!",
  heroTitle: "กำจัดปลวก มด แมลงสาบ ตายยกรัง ปลอดภัยไร้สารตกค้าง",
  heroDesc: "ปกป้องบ้าน อาคาร และสำนักงานของคุณในจังหวัดนครพนม ด้วยระบบวางเหยื่อล่อปลวกตายยกรัง และสเปรย์สมุนไพรมาตรฐาน อย. ปลอดภัยต่อเด็กและสัตว์เลี้ยง",
  heroImg: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80",
  phone: "089-123-4567",
  address: "ต.ในเมือง อ.เมืองนครพนม จ.นครพนม 48000",
  lineId: "@nkp-pest",
  lineUrl: "https://line.me/ti/p/~@nkp-pest",
  fbName: "กำจัดปลวกนครพนม",
  fbUrl: "https://facebook.com",
  tiktokName: "@nkp.pestcontrol",
  tiktokUrl: "https://tiktok.com",
  seoTitle: "นครพนม เพสท์ คอนโทรล | บริการกำจัดปลวก มด แมลงสาบ ครบวงจร นครพนม",
  seoDesc: "บริการกำจัดปลวก มด แมลงสาบ หนู และแมลงรบกวน ครอบคลุม 12 อำเภอในจังหวัดนครพนม สำรวจหน้างานฟรี ปลอดภัยด้วยสมุนไพรและสารสกัดมาตรฐาน อย.",
  seoKeywords: "กำจัดปลวก นครพนม, ฉีดปลวก นครพนม, กำจัดมด แมลงสาบ นครพนม, บริษัทกำจัดปลวก นครพนม, วางท่อกำจัดปลวก นครพนม",
  services: [
    {
      id: 1,
      badge: "ยอดนิยมอันดับ 1",
      icon: "fa-bug",
      title: "ระบบวางเหยื่อกำจัดปลวกตายยกรัง",
      desc: "ไม่ต้องเจาะพื้นบ้าน ใช้เหยื่อล่อมาตรฐานสากล กำจัดปลวกได้ถึงรังนางพญา ปลอดภัย 100%",
      price: "เริ่มต้น 4,500 บาท"
    },
    {
      id: 2,
      badge: "รับประกัน 1-3 ปี",
      icon: "fa-house-chimney-crack",
      title: "อัดน้ำยาลงดิน / วางระบบท่อใต้พื้น",
      desc: "ป้องกันปลวกระยะยาวสำหรับบ้านสร้างใหม่และบ้านที่อยู่อาศัยแล้ว ใช้น้ำยาไร้กลิ่นฉุน",
      price: "เริ่มต้น 3,900 บาท"
    },
    {
      id: 3,
      badge: "ปลอดภัยต่อสัตว์เลี้ยง",
      icon: "fa-spray-can-sparkles",
      title: "กำจัดมด แมลงสาบ และแมลงคลาน",
      desc: "ฉีดพ่นละอองฝอยและหยอดเจลกำจัดแมลงสาบ เหมาะสำหรับบ้านพัก ร้านอาหาร คาเฟ่ และโรงแรม",
      price: "เริ่มต้น 1,200 บาท"
    },
    {
      id: 4,
      badge: "บริการรายเดือน / รายปี",
      icon: "fa-building-shield",
      title: "ดูแลอาคารสำนักงานและหน่วยงาน",
      desc: "บริการควบคุมแมลงและสัตว์พาหะครบวงจร พร้อมเอกสารรับรองมาตรฐานสำหรับสถานประกอบการ",
      price: "ประเมินหน้างานฟรี"
    }
  ],
  portfolio: [
    {
      id: 101,
      title: "ติดตั้งสถานีเหยื่อล่อปลวก บ้านเดี่ยว อ.เมืองนครพนม",
      category: "termite",
      img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 102,
      title: "อัดน้ำยากำจัดปลวกลงดิน โครงการหมู่บ้าน อ.ธาตุพนม",
      category: "pipe",
      img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 103,
      title: "ฉีดพ่นสมุนไพรกำจัดมดและแมลงสาบ ร้านอาหารริมโขง",
      category: "ant-roach",
      img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80"
    }
  ]
};

let siteConfig = JSON.parse(localStorage.getItem("nkp_pest_config")) || JSON.parse(JSON.stringify(DEFAULT_CONFIG));
let currentGalleryFilter = "all";
let uploadedBase64Image = "";

// =========================================================
// INITIALIZE APP
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  applyConfigToUI();
  populateAdminInputs();
  setupGalleryFilters();
});

function applyConfigToUI() {
  // Colors
  document.documentElement.style.setProperty("--primary", siteConfig.primaryColor);
  document.documentElement.style.setProperty("--accent", siteConfig.accentColor);

  // Brand & Hero
  setText("ui-brand-name", siteConfig.brandName);
  setText("ui-brand-sub", siteConfig.brandSub);
  setText("ui-hero-badge", siteConfig.heroBadge);
  setText("ui-hero-title", siteConfig.heroTitle);
  setText("ui-hero-desc", siteConfig.heroDesc);
  document.getElementById("ui-hero-img").src = siteConfig.heroImg;

  // Contact & Social
  setText("ui-nav-phone", siteConfig.phone);
  setText("ui-contact-phone", siteConfig.phone);
  setText("ui-contact-address", siteConfig.address);
  setText("ui-line-id", siteConfig.lineId);
  setText("ui-fb-name", siteConfig.fbName);
  setText("ui-tiktok-name", siteConfig.tiktokName);
  setText("ui-footer-brand", siteConfig.brandName);

  document.getElementById("nav-call-btn").href = `tel:${siteConfig.phone.replace(/[^0-9]/g, "")}`;
  document.getElementById("float-call").href = `tel:${siteConfig.phone.replace(/[^0-9]/g, "")}`;
  document.getElementById("ui-hero-line-btn").href = siteConfig.lineUrl;
  document.getElementById("social-line").href = siteConfig.lineUrl;
  document.getElementById("float-line").href = siteConfig.lineUrl;
  document.getElementById("social-fb").href = siteConfig.fbUrl;
  document.getElementById("social-tiktok").href = siteConfig.tiktokUrl;

  // SEO Meta & Google Preview
  document.title = siteConfig.seoTitle;
  document.getElementById("meta-title").textContent = siteConfig.seoTitle;
  document.getElementById("meta-desc").setAttribute("content", siteConfig.seoDesc);
  document.getElementById("meta-keywords").setAttribute("content", siteConfig.seoKeywords);
  document.getElementById("og-title").setAttribute("content", siteConfig.seoTitle);
  document.getElementById("og-desc").setAttribute("content", siteConfig.seoDesc);

  setText("preview-g-site", siteConfig.brandName);
  setText("preview-g-title", siteConfig.seoTitle);
  setText("preview-g-desc", siteConfig.seoDesc);

  // Update JSON-LD Schema
  updateJsonLdSchema();

  // Render Dynamic Grids
  renderServices();
  renderPortfolio();
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function updateJsonLdSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "PestControlService",
    "name": siteConfig.brandName,
    "description": siteConfig.seoDesc,
    "telephone": siteConfig.phone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteConfig.address,
      "addressLocality": "เมืองนครพนม",
      "addressRegion": "นครพนม",
      "postalCode": "48000",
      "addressCountry": "TH"
    },
    "areaServed": [
      "เมืองนครพนม", "ธาตุพนม", "ท่าอุเทน", "ศรีสงคราม", "บ้านแพง",
      "เรณูนคร", "นาแก", "ปลาปาก", "โพนสวรรค์", "นาหว้า", "นาทม", "วังยาง"
    ]
  };
  document.getElementById("seo-schema").textContent = JSON.stringify(schema, null, 2);
}

// =========================================================
// RENDER SERVICES & PORTFOLIO
// =========================================================
function renderServices() {
  const grid = document.getElementById("services-grid");
  grid.innerHTML = siteConfig.services.map(s => `
    <div class="service-card">
      <div>
        <span class="service-badge">${s.badge}</span>
        <div class="service-icon"><i class="fa-solid ${s.icon}"></i></div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </div>
      <div>
        <div class="service-price">${s.price}</div>
        <a href="#contact" class="btn btn-primary btn-block">จองคิวสำรวจฟรี</a>
      </div>
    </div>
  `).join("");
}

function renderPortfolio() {
  const grid = document.getElementById("portfolio-grid");
  const filtered = currentGalleryFilter === "all"
    ? siteConfig.portfolio
    : siteConfig.portfolio.filter(item => item.category === currentGalleryFilter);

  const catLabels = {
    "termite": "งานกำจัดปลวก",
    "ant-roach": "งานกำจัดมดและแมลงสาบ",
    "pipe": "งานวางท่อ / อัดน้ำยาลงดิน"
  };

  grid.innerHTML = filtered.map(item => `
    <div class="work-card">
      <img src="${item.img}" alt="${item.title}" loading="lazy" />
      <div class="work-info">
        <span class="work-cat-tag">${catLabels[item.category] || "ผลงานปฏิบัติงาน"}</span>
        <h4>${item.title}</h4>
      </div>
    </div>
  `).join("");
}

function setupGalleryFilters() {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentGalleryFilter = btn.dataset.filter;
      renderPortfolio();
    });
  });
}

// =========================================================
// ADMIN CUSTOMIZER CONTROLS
// =========================================================
function toggleAdminPanel() {
  const drawer = document.getElementById("admin-drawer");
  const banner = document.getElementById("admin-banner");
  drawer.classList.toggle("open");
  banner.classList.toggle("hidden", !drawer.classList.contains("open"));
}

function switchAdminTab(tabName, btnEl) {
  document.querySelectorAll(".d-tab").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".d-tab-content").forEach(c => c.classList.remove("active"));
  btnEl.classList.add("active");
  document.getElementById(`tab-${tabName}`).classList.add("active");
}

function populateAdminInputs() {
  document.getElementById("in-primary-color").value = siteConfig.primaryColor;
  document.getElementById("in-accent-color").value = siteConfig.accentColor;
  document.getElementById("in-brand-name").value = siteConfig.brandName;
  document.getElementById("in-brand-sub").value = siteConfig.brandSub;
  document.getElementById("in-hero-badge").value = siteConfig.heroBadge;
  document.getElementById("in-hero-title").value = siteConfig.heroTitle;
  document.getElementById("in-hero-desc").value = siteConfig.heroDesc;
  document.getElementById("in-hero-img").value = siteConfig.heroImg;

  document.getElementById("in-seo-title").value = siteConfig.seoTitle;
  document.getElementById("in-seo-desc").value = siteConfig.seoDesc;
  document.getElementById("in-seo-keywords").value = siteConfig.seoKeywords;

  document.getElementById("in-phone").value = siteConfig.phone;
  document.getElementById("in-address").value = siteConfig.address;
  document.getElementById("in-line-id").value = siteConfig.lineId;
  document.getElementById("in-line-url").value = siteConfig.lineUrl;
  document.getElementById("in-fb-name").value = siteConfig.fbName;
  document.getElementById("in-fb-url").value = siteConfig.fbUrl;
  document.getElementById("in-tiktok-name").value = siteConfig.tiktokName;
  document.getElementById("in-tiktok-url").value = siteConfig.tiktokUrl;

  renderAdminServicesList();
  renderAdminGalleryList();
}

function applyThemePreset(primary, accent) {
  document.getElementById("in-primary-color").value = primary;
  document.getElementById("in-accent-color").value = accent;
  updateLiveConfig();
}

function updateLiveConfig() {
  siteConfig.primaryColor = document.getElementById("in-primary-color").value;
  siteConfig.accentColor = document.getElementById("in-accent-color").value;
  siteConfig.brandName = document.getElementById("in-brand-name").value;
  siteConfig.brandSub = document.getElementById("in-brand-sub").value;
  siteConfig.heroBadge = document.getElementById("in-hero-badge").value;
  siteConfig.heroTitle = document.getElementById("in-hero-title").value;
  siteConfig.heroDesc = document.getElementById("in-hero-desc").value;
  siteConfig.heroImg = document.getElementById("in-hero-img").value;

  siteConfig.seoTitle = document.getElementById("in-seo-title").value;
  siteConfig.seoDesc = document.getElementById("in-seo-desc").value;
  siteConfig.seoKeywords = document.getElementById("in-seo-keywords").value;

  siteConfig.phone = document.getElementById("in-phone").value;
  siteConfig.address = document.getElementById("in-address").value;
  siteConfig.lineId = document.getElementById("in-line-id").value;
  siteConfig.lineUrl = document.getElementById("in-line-url").value;
  siteConfig.fbName = document.getElementById("in-fb-name").value;
  siteConfig.fbUrl = document.getElementById("in-fb-url").value;
  siteConfig.tiktokName = document.getElementById("in-tiktok-name").value;
  siteConfig.tiktokUrl = document.getElementById("in-tiktok-url").value;

  applyConfigToUI();
}

function renderAdminServicesList() {
  const container = document.getElementById("admin-services-list");
  container.innerHTML = siteConfig.services.map((s, idx) => `
    <div class="admin-service-item">
      <label>ชื่อบริการ #${idx + 1}</label>
      <input type="text" value="${s.title}" oninput="updateServiceField(${idx}, 'title', this.value)" />
      <label>ป้ายกำกับ (Badge)</label>
      <input type="text" value="${s.badge}" oninput="updateServiceField(${idx}, 'badge', this.value)" />
      <label>ราคาเริ่มต้น</label>
      <input type="text" value="${s.price}" oninput="updateServiceField(${idx}, 'price', this.value)" />
      <label>รายละเอียด</label>
      <textarea rows="2" oninput="updateServiceField(${idx}, 'desc', this.value)">${s.desc}</textarea>
    </div>
  `).join("");
}

function updateServiceField(index, field, value) {
  siteConfig.services[index][field] = value;
  renderServices();
}

function handleImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    uploadedBase64Image = e.target.result;
    showToast("โหลดรูปภาพสำเร็จ กดปุ่ม 'เพิ่มภาพผลงานลงหน้าเว็บ'");
  };
  reader.readAsDataURL(file);
}

function addWorkItem() {
  const title = document.getElementById("new-work-title").value.trim();
  const category = document.getElementById("new-work-cat").value;
  const urlInput = document.getElementById("new-work-url").value.trim();
  const finalImg = uploadedBase64Image || urlInput;

  if (!title || !finalImg) {
    showToast("กรุณาระบุหัวข้องานและรูปภาพ");
    return;
  }

  siteConfig.portfolio.unshift({
    id: Date.now(),
    title,
    category,
    img: finalImg
  });

  document.getElementById("new-work-title").value = "";
  document.getElementById("new-work-url").value = "";
  document.getElementById("new-work-file").value = "";
  uploadedBase64Image = "";

  renderPortfolio();
  renderAdminGalleryList();
  showToast("เพิ่มภาพผลงานเรียบร้อยแล้ว");
}

function renderAdminGalleryList() {
  const container = document.getElementById("admin-gallery-list");
  container.innerHTML = siteConfig.portfolio.map((item, idx) => `
    <div class="admin-gallery-item">
      <img src="${item.img}" alt="thumb" />
      <div style="flex:1; font-size:0.82rem;">${item.title}</div>
      <button onclick="deleteWorkItem(${idx})" class="btn btn-outline-danger btn-sm"><i class="fa-solid fa-trash"></i></button>
    </div>
  `).join("");
}

function deleteWorkItem(index) {
  siteConfig.portfolio.splice(index, 1);
  renderPortfolio();
  renderAdminGalleryList();
  showToast("ลบรายการภาพแล้ว");
}

function saveToLocalStorage() {
  localStorage.setItem("nkp_pest_config", JSON.stringify(siteConfig));
  showToast("บันทึกการตั้งค่าลงเบราว์เซอร์เรียบร้อยแล้ว!");
}

function resetToDefault() {
  if (!confirm("ต้องการรีเซ็ตการตั้งค่าทั้งหมดกลับเป็นค่าเริ่มต้นหรือไม่?")) return;
  localStorage.removeItem("nkp_pest_config");
  siteConfig = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
  applyConfigToUI();
  populateAdminInputs();
  showToast("รีเซ็ตเป็นค่าเริ่มต้นเรียบร้อย");
}

// =========================================================
// BOOKING FORM & MOBILE MENU
// =========================================================
function handleBookingSubmit(e) {
  e.preventDefault();
  const name = document.getElementById("cust-name").value;
  const district = document.getElementById("cust-district").value;
  showToast(`ขอบคุณคุณ ${name} (${district}) ทีมงานจะติดต่อกลับโดยด่วน!`);
  e.target.reset();
}

function toggleMobileMenu() {
  document.getElementById("nav-links").classList.toggle("active");
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}

// =========================================================
// CODE EXPORTER (GITHUB & GOOGLE APPS SCRIPT)
// =========================================================
function openExportModal() {
  document.getElementById("export-modal").classList.remove("hidden");
  generateExportCode("github");
}

function closeExportModal() {
  document.getElementById("export-modal").classList.add("hidden");
}

function switchExportTab(type, btn) {
  document.querySelectorAll(".e-tab").forEach(t => t.classList.remove("active"));
  btn.classList.add("active");
  generateExportCode(type);
}

function generateExportCode(type) {
  const output = document.getElementById("export-code-output");
  const configJson = JSON.stringify(siteConfig, null, 2);

  if (type === "github") {
    output.value = `// 1. สร้างไฟล์ index.html, style.css, script.js บน GitHub Repository ของคุณ\n// 2. นำค่า DEFAULT_CONFIG ด้านล่างนี้ไปวางทับในไฟล์ script.js เพื่อให้หน้าเว็บแสดงค่าที่คุณปรับแต่งไว้เป็นค่าเริ่มต้น:\n\nconst DEFAULT_CONFIG = ${configJson};`;
  } else {
    output.value = `// ไฟล์ Code.gs สำหรับ Google Apps Script Web App\nfunction doGet(e) {\n  return HtmlService.createHtmlOutputFromFile('Index')\n    .setTitle('${siteConfig.seoTitle}')\n    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)\n    .addMetaTag('viewport', 'width=device-width, initial-scale=1');\n}\n\n// บันทึกข้อมูลลูกค้าลง Google Sheets อัตโนมัติ\nfunction saveBookingToSheet(data) {\n  const ss = SpreadsheetApp.getActiveSpreadsheet();\n  const sheet = ss.getSheetByName('Bookings') || ss.insertSheet('Bookings');\n  if (sheet.getLastRow() === 0) {\n    sheet.appendRow(['วันที่-เวลา', 'ชื่อลูกค้า', 'เบอร์โทร', 'อำเภอ', 'ปัญหาที่พบ', 'รายละเอียด']);\n  }\n  sheet.appendRow([new Date(), data.name, data.phone, data.district, data.problem, data.note]);\n  return { status: 'success' };\n}`;
  }
}

function copyExportCode() {
  const textarea = document.getElementById("export-code-output");
  textarea.select();
  navigator.clipboard.writeText(textarea.value);
  showToast("คัดลอกโค้ดไปยังคลิปบอร์ดเรียบร้อยแล้ว!");
}
