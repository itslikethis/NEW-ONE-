const grid = document.getElementById("resourceGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const tabs = document.querySelectorAll(".tab");

const chipMap = {
  "보고서": ["report", "보고서"],
  "언론모니터링": ["monitoring", "언론모니터링"],
  "시각자료": ["visual", "시각자료"],
  "양식": ["template", "양식"],
  "참고링크": ["link", "참고링크"]
};

function updateStats() {
  const reportCount = resources.filter(item => item.category === "보고서").length;
  const visualCount = resources.filter(item => item.category === "시각자료").length;
  const templateCount = resources.filter(item => item.category === "양식").length;

  document.getElementById("reportCount").textContent = `${reportCount}건`;
  document.getElementById("visualCount").textContent = `${visualCount}건`;
  document.getElementById("templateCount").textContent = `${templateCount}건`;
}

function renderResources() {
  const keyword = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;

  const filtered = resources.filter(item => {
    const text = `${item.title} ${item.category} ${item.owner} ${item.description}`.toLowerCase();
    const matchKeyword = !keyword || text.includes(keyword);
    const matchCategory = category === "전체" || item.category === category;
    return matchKeyword && matchCategory;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty">검색 조건에 맞는 자료가 없습니다.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const [chipClass, label] = chipMap[item.category] || ["link", item.category];
    const safeLink = item.link && item.link !== "#" ? item.link : "#";
    const buttonText = item.category === "참고링크" ? "열기" : "보기/다운로드";

    return `
      <article class="resource-card">
        <div class="resource-meta">
          <span class="chip ${chipClass}">${label}</span>
          <span class="date">${item.date}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <div class="resource-footer">
          <span class="owner">${item.owner}</span>
          <a class="open-btn" href="${safeLink}" target="_blank" rel="noopener">${buttonText}</a>
        </div>
      </article>
    `;
  }).join("");
}

function setCategory(category) {
  categoryFilter.value = category;
  tabs.forEach(tab => {
    tab.classList.toggle("active", tab.dataset.category === category);
  });
  renderResources();
}

searchInput.addEventListener("input", renderResources);
categoryFilter.addEventListener("change", () => setCategory(categoryFilter.value));
tabs.forEach(tab => {
  tab.addEventListener("click", () => setCategory(tab.dataset.category));
});

updateStats();
renderResources();
