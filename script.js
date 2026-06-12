// Esat Ads Panel demo uygulaması
// Bu dosyada gerçek API, backend, Supabase veya veritabanı yoktur.
// Tüm ekranlar mock data ve vanilla JavaScript ile çalışır.

const money = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

const moneyPrecise = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const number = new Intl.NumberFormat("tr-TR");

const dashboardMetrics = [
  { label: "Toplam harcama", value: "₺428.900", change: "+12,4%" },
  { label: "Gösterim", value: "18,2 Mn", change: "+8,1%" },
  { label: "Tıklama", value: "326.480", change: "+5,7%" },
  { label: "CPC", value: "₺1,31", change: "-4,2%" },
  { label: "CPM", value: "₺23,60", change: "+1,8%" },
  { label: "Dönüşüm", value: "5.842", change: "+16,9%" },
  { label: "ROAS", value: "5,4x", change: "+0,6x" },
];

const spendTrend = [
  { label: "Oca", value: 52 },
  { label: "Şub", value: 61 },
  { label: "Mar", value: 68 },
  { label: "Nis", value: 72 },
  { label: "May", value: 84 },
  { label: "Haz", value: 91 },
];

const platformMetrics = [
  {
    platform: "Google Ads",
    spend: 148000,
    impressions: 2450000,
    clicks: 112400,
    ctr: 4.59,
    cpc: 1.32,
    cpm: 60.41,
    conversions: 2180,
    roas: 6.1,
  },
  {
    platform: "Meta Ads",
    spend: 126000,
    impressions: 5200000,
    clicks: 96400,
    ctr: 1.85,
    cpc: 1.31,
    cpm: 24.23,
    conversions: 1910,
    roas: 5.6,
  },
  {
    platform: "TikTok Ads",
    spend: 84000,
    impressions: 6100000,
    clicks: 71480,
    ctr: 1.17,
    cpc: 1.18,
    cpm: 13.77,
    conversions: 940,
    roas: 3.9,
  },
  {
    platform: "LinkedIn Ads",
    spend: 70900,
    impressions: 680000,
    clicks: 46200,
    ctr: 6.79,
    cpc: 1.53,
    cpm: 104.26,
    conversions: 812,
    roas: 4.4,
  },
];

const dailyTrend = {
  spend: [38, 45, 52, 49, 61, 70, 78],
  clicks: [42, 48, 54, 52, 60, 68, 74],
  conversions: [30, 36, 42, 40, 51, 59, 67],
};

const insights = [
  "En yüksek ROAS Google Ads kampanyasında.",
  "Meta Ads CPC son 7 günde yükselmiş.",
  "TikTok Ads düşük CPM ile marka bilinirliği için avantajlı.",
  "Bütçenin %20'si en iyi dönüşüm sağlayan kampanyaya aktarılabilir.",
];

const clients = [
  { name: "Nova Klinik", sector: "Sağlık", budget: 78000, roas: 5.8, status: "Aktif" },
  { name: "Vento Mobilya", sector: "E-ticaret", budget: 124000, roas: 6.4, status: "Aktif" },
  { name: "Atlas Academy", sector: "Eğitim", budget: 46000, roas: 3.7, status: "Beklemede" },
  { name: "Luma Real Estate", sector: "Gayrimenkul", budget: 94000, roas: 2.9, status: "Riskli" },
];

const campaigns = [
  {
    name: "Search | Yüksek Niyetli Lead",
    platform: "Google Ads",
    client: "Nova Klinik",
    spend: 38200,
    conversions: 421,
    status: "Aktif",
  },
  {
    name: "Advantage+ | Ürün Kataloğu",
    platform: "Meta Ads",
    client: "Vento Mobilya",
    spend: 51700,
    conversions: 612,
    status: "Öğrenmede",
  },
  {
    name: "Spark Ads | Video İzlenme",
    platform: "TikTok Ads",
    client: "Atlas Academy",
    spend: 14800,
    conversions: 84,
    status: "Aktif",
  },
  {
    name: "B2B Decision Makers",
    platform: "LinkedIn Ads",
    client: "Luma Real Estate",
    spend: 29600,
    conversions: 96,
    status: "Durduruldu",
  },
];

const reports = [
  { title: "Haziran kanal performansı", client: "Vento Mobilya", period: "01-30 Haziran", status: "Hazır" },
  { title: "Lead kalite analizi", client: "Nova Klinik", period: "Son 14 gün", status: "Taslak" },
  { title: "Bütçe dağılım önerisi", client: "Luma Real Estate", period: "Q3 planlama", status: "Planlandı" },
];

function $(selector) {
  return document.querySelector(selector);
}

function $all(selector) {
  return [...document.querySelectorAll(selector)];
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function setActivePage(pageName) {
  $all(".page").forEach((page) => {
    page.classList.toggle("active", page.dataset.page === pageName);
  });

  $all("[data-page-link]").forEach((link) => {
    link.classList.toggle("active", link.dataset.pageLink === pageName);
  });

  document.body.classList.remove("sidebar-open");
  window.location.hash = pageName;
}

function renderDashboard() {
  $("#dashboardMetrics").innerHTML = dashboardMetrics
    .map(
      (metric) => `
        <article class="metric-card">
          <small>${metric.label}</small>
          <strong>${metric.value}</strong>
          <em>${metric.change}</em>
        </article>
      `,
    )
    .join("");

  $("#spendBars").innerHTML = spendTrend
    .map(
      (item) => `
        <div class="bar" data-label="${item.label}" style="height: ${item.value}%"></div>
      `,
    )
    .join("");

  $("#dashboardInsights").innerHTML = insights
    .slice(0, 3)
    .map((insight) => `<div class="insight-item">${insight}</div>`)
    .join("");
}

function renderPerformance(filter = "Tüm platformlar") {
  const data =
    filter === "Tüm platformlar"
      ? platformMetrics
      : platformMetrics.filter((item) => item.platform === filter);

  $("#platformMetrics").innerHTML = data
    .map(
      (item) => `
        <article class="platform-card">
          <small>${item.platform}</small>
          <strong>${money.format(item.spend)}</strong>
          <em>${item.roas.toFixed(1)}x ROAS</em>
          <dl class="platform-detail">
            <div><dt>Gösterim</dt><dd>${number.format(item.impressions)}</dd></div>
            <div><dt>Tıklama</dt><dd>${number.format(item.clicks)}</dd></div>
            <div><dt>CTR</dt><dd>%${item.ctr.toFixed(1)}</dd></div>
            <div><dt>CPC</dt><dd>${moneyPrecise.format(item.cpc)}</dd></div>
            <div><dt>CPM</dt><dd>${moneyPrecise.format(item.cpm)}</dd></div>
            <div><dt>Dönüşüm</dt><dd>${number.format(item.conversions)}</dd></div>
          </dl>
        </article>
      `,
    )
    .join("");

  renderMiniChart("#dailySpendChart", dailyTrend.spend);
  renderMiniChart("#clickChart", dailyTrend.clicks);
  renderMiniChart("#conversionChart", dailyTrend.conversions);

  const maxSpend = Math.max(...platformMetrics.map((item) => item.spend));
  $("#platformComparison").innerHTML = platformMetrics
    .map(
      (item) => `
        <div class="comparison-item">
          <strong>${item.platform}</strong>
          <span>${money.format(item.spend)} · ${number.format(item.conversions)} dönüşüm · ${item.roas.toFixed(1)}x</span>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${(item.spend / maxSpend) * 100}%"></div>
          </div>
        </div>
      `,
    )
    .join("");

  $("#performanceInsights").innerHTML = insights
    .map((insight) => `<div class="insight-item">${insight}</div>`)
    .join("");
}

function renderMiniChart(selector, values) {
  const max = Math.max(...values);
  $(selector).innerHTML = values
    .map((value) => `<div class="line-point" style="--height: ${(value / max) * 100}%"></div>`)
    .join("");
}

function renderTables() {
  $("#clientsTable").innerHTML = clients
    .map(
      (client) => `
        <tr>
          <td><strong>${client.name}</strong></td>
          <td>${client.sector}</td>
          <td>${money.format(client.budget)}</td>
          <td>${client.roas.toFixed(1)}x</td>
          <td><span class="status-badge">${client.status}</span></td>
        </tr>
      `,
    )
    .join("");

  $("#campaignsTable").innerHTML = campaigns
    .map(
      (campaign) => `
        <tr>
          <td><strong>${campaign.name}</strong></td>
          <td>${campaign.platform}</td>
          <td>${campaign.client}</td>
          <td>${money.format(campaign.spend)}</td>
          <td>${number.format(campaign.conversions)}</td>
          <td><span class="status-badge">${campaign.status}</span></td>
        </tr>
      `,
    )
    .join("");

  $("#reportsGrid").innerHTML = reports
    .map(
      (report) => `
        <article class="report-card">
          <span class="status-badge">${report.status}</span>
          <h2>${report.title}</h2>
          <p>${report.client}</p>
          <p>${report.period}</p>
        </article>
      `,
    )
    .join("");
}

function createCampaignRecommendation(formData) {
  const businessName = formData.get("businessName") || "Marka";
  const industry = formData.get("industry") || "sektör";
  const platform = formData.get("platform");
  const objective = formData.get("objective");
  const location = formData.get("location") || "Türkiye";
  const budget = Number(formData.get("dailyBudget")) || 1000;
  const description = formData.get("description") || "Ürün veya hizmet açıklaması";

  return `
    <article class="result-card">
      <button class="copy-button" type="button" data-copy="${escapeHtml(`${businessName} | ${objective} | ${location}`)}">Copy</button>
      <h3>Kampanya adı</h3>
      <p>${businessName} | ${objective} | ${location}</p>
    </article>
    <article class="result-card">
      <h3>Reklam grubu yapısı</h3>
      <ul>
        <li>Yüksek niyetli arama grubu</li>
        <li>Karşılaştırma ve değerlendirme grubu</li>
        <li>Remarketing grubu</li>
      </ul>
    </article>
    <article class="result-card">
      <h3>Hedef kitle önerisi</h3>
      <p>${location} bölgesinde ${industry} ilgisi olan, dönüşüm niyeti yüksek kullanıcılar.</p>
    </article>
    <article class="result-card">
      <h3>Anahtar kelime önerileri</h3>
      <div class="chip-list">
        ${[`${industry} uzmanı`, `${location} ${industry}`, `${businessName} teklif`, "ücretsiz görüşme", "kampanya fiyatları"]
          .map((item) => `<span class="chip">${escapeHtml(item)}</span>`)
          .join("")}
      </div>
    </article>
    <article class="result-card">
      <h3>Reklam metni önerileri</h3>
      <p><strong>${businessName} ile daha hızlı sonuç alın</strong></p>
      <p>${description} için ${platform} üzerinde ölçülebilir ${objective.toString().toLowerCase()} kampanyası.</p>
    </article>
    <article class="result-card">
      <h3>Bütçe dağılımı ve tahmin</h3>
      <p>Soğuk kitle: ${money.format(budget * 0.45)} · Yüksek niyet: ${money.format(budget * 0.35)} · Remarketing: ${money.format(budget * 0.2)}</p>
      <p>CPC: ${moneyPrecise.format(4.6)} · CPM: ${moneyPrecise.format(32.5)} · Dönüşüm oranı: %6,4</p>
    </article>
  `;
}

function createCreativeResult(formData) {
  const brandName = formData.get("brandName") || "Marka";
  const product = formData.get("product") || "ürün";
  const platform = formData.get("platform");
  const tone = formData.get("tone");
  const audience = formData.get("audience") || "hedef kitle";
  const objective = formData.get("objective") || "dönüşüm";

  const headlines = [
    `${brandName} ile reklam performansını büyüt`,
    `${product} için daha net sonuçlar`,
    `Bütçeni ölç, kampanyanı optimize et`,
    `${audience} için akıllı reklam yönetimi`,
    `${platform} kampanyalarında net görünürlük`,
  ];

  const descriptions = [
    `${brandName}, ${product} performansını tek panelde takip etmen için tasarlandı.`,
    `${tone} bir dille, ${objective} hedefini destekleyen reklam metinleri üret.`,
    `${platform} için hızlı test edilebilir kreatif varyasyonları hazırla.`,
    `Doğru kitleye doğru mesajla ulaşmak için demo kreatif setini kullan.`,
    `Kampanya sonuçlarını sade, ölçülebilir ve aksiyon alınabilir hale getir.`,
  ];

  const ctas = ["Demo Talep Et", "Hemen Başla", "Performansı İncele"];
  const hashtags = [
    "#dijitalpazarlama",
    "#reklamyonetimi",
    "#googleads",
    "#metaads",
    "#tiktokads",
    "#linkedinads",
    "#performanspazarlama",
    "#saas",
    "#dashboard",
    "#roas",
  ];

  return `
    <article class="result-card">
      <button class="copy-button" type="button" data-copy="${escapeHtml(headlines.join("\n"))}">Copy</button>
      <h3>5 reklam başlığı</h3>
      <ul>${headlines.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </article>
    <article class="result-card">
      <button class="copy-button" type="button" data-copy="${escapeHtml(descriptions.join("\n"))}">Copy</button>
      <h3>5 açıklama metni</h3>
      <ul>${descriptions.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </article>
    <article class="result-card">
      <button class="copy-button" type="button" data-copy="${escapeHtml(ctas.join("\n"))}">Copy</button>
      <h3>3 CTA önerisi</h3>
      <div class="chip-list">${ctas.map((item) => `<span class="chip">${item}</span>`).join("")}</div>
    </article>
    <article class="result-card">
      <button class="copy-button" type="button" data-copy="${escapeHtml(`${audience} problemi gösterilir. ${brandName} çözümü açılır. ${objective} çağrısı ile kapanış yapılır.`)}">Copy</button>
      <h3>Kısa video senaryosu</h3>
      <p>0-3 sn: ${audience} problemi gösterilir. 3-8 sn: ${brandName} çözümü açılır. 8-14 sn: ${product} faydası vurgulanır. 14-18 sn: ${objective} çağrısı ile kapanış yapılır.</p>
    </article>
    <article class="result-card">
      <button class="copy-button" type="button" data-copy="${escapeHtml(`${brandName} ile ${product} performansını tek ekranda takip edin.`)}">Copy</button>
      <h3>Instagram caption</h3>
      <p>${brandName} ile ${product} performansını tek ekranda takip edin. ${objective} isteyen ekipler için sade, hızlı ve ölçülebilir reklam yönetimi.</p>
    </article>
    <article class="result-card">
      <button class="copy-button" type="button" data-copy="${escapeHtml(hashtags.join(" "))}">Copy</button>
      <h3>10 hashtag önerisi</h3>
      <div class="chip-list">${hashtags.map((item) => `<span class="chip">${item}</span>`).join("")}</div>
    </article>
  `;
}

function bindEvents() {
  $all("[data-page-link]").forEach((link) => {
    link.addEventListener("click", () => setActivePage(link.dataset.pageLink));
  });

  $("#mobileMenuButton").addEventListener("click", () => {
    document.body.classList.add("sidebar-open");
  });

  $("#sidebarBackdrop").addEventListener("click", () => {
    document.body.classList.remove("sidebar-open");
  });

  $("#performancePlatformFilter").addEventListener("change", (event) => {
    renderPerformance(event.target.value);
  });

  $("#campaignBuilderForm").addEventListener("submit", (event) => {
    event.preventDefault();
    $("#campaignBuilderResult").innerHTML = createCampaignRecommendation(new FormData(event.currentTarget));
  });

  $("#creativeGeneratorForm").addEventListener("submit", (event) => {
    event.preventDefault();
    $("#creativeGeneratorResult").innerHTML = createCreativeResult(new FormData(event.currentTarget));
  });

  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-copy]");
    if (!button) return;

    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(button.dataset.copy);
    } else {
      const fallback = document.createElement("textarea");
      fallback.value = button.dataset.copy;
      fallback.setAttribute("readonly", "");
      fallback.style.position = "fixed";
      fallback.style.left = "-9999px";
      document.body.appendChild(fallback);
      fallback.select();
      document.execCommand("copy");
      fallback.remove();
    }

    button.textContent = "Copied";
    window.setTimeout(() => {
      button.textContent = "Copy";
    }, 1200);
  });
}

function boot() {
  renderDashboard();
  renderPerformance();
  renderTables();
  bindEvents();

  const initialPage = window.location.hash.replace("#", "") || "dashboard";
  const safePage = $(`#page-${initialPage}`) ? initialPage : "dashboard";
  setActivePage(safePage);
}

document.addEventListener("DOMContentLoaded", boot);
