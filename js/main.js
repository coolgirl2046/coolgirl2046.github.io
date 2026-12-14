/* =========================================================
main.js (간결 버전)
모든 기능은 같은 흐름: 이벤트 → 상태 변경 → 화면 업데이트
========================================================= */
/* ---------- 요소 선택 + 기준값 (README에 적은 값) ---------- */
const header = document.querySelector(".header");
const menu = document.querySelector(".nav__menu");
const burger = document.querySelector(".hamburger");
const themeBtn = document.querySelector(".theme-toggle");
const topBtn = document.querySelector(".scroll-top");
const HEADER_Y = 60, TOP_Y = 300, THRESHOLD = 0.2;
/* ---------- 1. 햄버거 메뉴: 클릭 → 열림 상태 뒤집기 ---------- */
burger.addEventListener("click", () => {
   const isOpen = menu.classList.toggle("active");   // toggle은 바뀐 결과(true/false)를 돌려줌
   burger.classList.toggle("active", isOpen);        // 두 번째 값: true면 붙이고 false면 뗌
   burger.setAttribute("aria-expanded", isOpen);
});
/* ---------- 2. 부드러운 스크롤 + 모바일 메뉴 닫기 ---------- */
document.querySelectorAll('a[href^="#"]').forEach((link) =>
   link.addEventListener("click", (event) => {
      event.preventDefault();
      document.querySelector(link.getAttribute("href")).scrollIntoView({ behavior: "smooth" });
      menu.classList.remove("active");
      burger.classList.remove("active");
      burger.setAttribute("aria-expanded", false);
   })
);
/* ---------- 3 + 4. 스크롤: 헤더 배경, 맨 위로 버튼 ---------- */
const onScroll = () => {
   const { scrollY } = window; // 구조분해 할당
   header.classList.toggle("scrolled", scrollY >= HEADER_Y);
   topBtn.classList.toggle("show", scrollY >= TOP_Y);
};
window.addEventListener("scroll", onScroll);
onScroll();
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
/* ---------- 5. 다크 모드: 상태 + localStorage ---------- */
let theme = localStorage.getItem("theme") || "light";
const applyTheme = () => {
   document.documentElement.dataset.theme = theme;    // html에 data-theme="..." 붙이기
   themeBtn.classList.toggle("active", theme === "dark"); // 버튼에 다크 상태 클래스
   themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
};
themeBtn.addEventListener("click", () => {
   theme = theme === "dark" ? "light" : "dark";       // 1) 상태 변경
   localStorage.setItem("theme", theme);              // 2) 저장
   applyTheme();                                      // 3) 화면 업데이트
});
applyTheme();
/* ---------- 6. 스크롤 애니메이션 (Intersection Observer) ---------- */
const observer = new IntersectionObserver(
   (entries) => entries.forEach(({ isIntersecting, target }) => isIntersecting && target.classList.add("visible")),
   { threshold: THRESHOLD }
);
document.querySelectorAll(".section").forEach((section) => {
   section.classList.add("fade-in");
   observer.observe(section);
});
/* ---------- 7. Contact 폼: 입력/제출 → 유효성 상태 → 에러 표시 ---------- */
const form = document.querySelector(".contact__form");
const fields = form.querySelectorAll("input, textarea");
const success = document.querySelector(".form__success");
const LABELS = { name: "이름", email: "이메일", message: "메시지" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;          // "글자@글자.글자" 모양
const getError = ({ name, value }) => {
   if (!value.trim()) return `${LABELS[name]}을(를) 입력해주세요.`;
   if (name === "email" && !EMAIL.test(value.trim())) return "올바른 이메일 형식이 아닙니다.";
   return "";
};
/* 검사 + 화면 반영을 한 번에, 통과하면 true */
const check = (field) => {
   const error = getError(field);
   form.querySelector(`[data-error-for="${field.name}"]`).textContent = error;
   field.classList.toggle("invalid", Boolean(error));
   return !error;
};
fields.forEach((field) =>
   field.addEventListener("input", () => field.classList.contains("invalid") && check(field))
);
form.addEventListener("submit", (event) => {
   event.preventDefault();
   const isValid = [...fields].map(check).every(Boolean);   // 전부 검사한 뒤, 모두 통과했는지
   success.textContent = isValid ? `${document.querySelector("#name").value.trim()}님, 입력이 확인되었습니다! (연습용 폼이라 실제로 전송되지는 않습니다)` : "";
   if (isValid) form.reset();
});
/* ---------- 8. GitHub API + 언어 필터 ---------- */
const API_URL = "https://api.github.com/users/coolgirl2046/repos?sort=updated&per_page=100";
const HIDDEN = ["workstation", "AI_Travel_Planner", "Cho-Min-Kyung"];
const statusBox = document.querySelector(".projects__status");
const grid = document.querySelector(".projects__grid");
const filterBox = document.querySelector(".projects__filters");
/* Projects의 모든 상태를 한 곳에 */
const state = { status: "loading", repos: [], language: "All", error: "" };
/* <, > 같은 글자가 HTML로 해석되지 않게 바꾸기 (보안) */
const escape = (text = "") => text.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);
const langOf = (repo) => repo.language || "기타";
/* 저장소 1개 → 카드 HTML 1개 */
const card = ({ name, description, html_url, stargazers_count, ...repo }) => `
<article class="project-card">
<h3>${escape(name)}</h3>
${description ? `<p>${escape(description)}</p>` : ""}
<div class="project-card__meta"><span>${escape(langOf(repo))}</span><span>★ ${stargazers_count}</span></div>
<a href="${html_url}" target="_blank" rel="noopener">GitHub에서 보기 →</a>
</article>`;
/* 상태 → 화면 (이 함수 하나가 Projects 전체를 그림) */
const render = () => {
   const { status, repos, language, error } = state;
   const visible = repos.filter((repo) => language === "All" || langOf(repo) === language);
   const languages = ["All", ...new Set(repos.map(langOf))];   // Set: 중복 제거
   filterBox.innerHTML = status !== "success" ? "" : languages
      .map((lang) => `<button type="button" class="filter-btn ${lang === language ? "active" : ""}" data-language="${escape(lang)}">${escape(lang)}</button>`)
      .join("");
   grid.innerHTML = status === "success" ? visible.map(card).join("") : "";
   statusBox.innerHTML = {
      loading: `<div class="spinner"></div><p>프로젝트를 불러오는 중...</p>`,
      error: `<p>프로젝트를 불러올 수 없습니다.</p><p>${escape(error)}</p><button type="button" class="btn btn--primary retry-btn">다시 시도</button>`,
      empty: "<p>표시할 프로젝트가 없습니다.</p>",
      success: "",
   }[status];
};
/* 버튼이 다시 그려져도 동작하도록 부모에 이벤트 연결 (이벤트 위임) */
filterBox.addEventListener("click", (event) => {
   const button = event.target.closest(".filter-btn");
   if (!button) return;
   state.language = button.dataset.language;          // 1) 상태 변경
   render();                                          // 2) 화면 업데이트
});
statusBox.addEventListener("click", (event) => event.target.closest(".retry-btn") && loadProjects());
/* API 호출: loading → success / empty / error */
const loadProjects = async () => {
   state.status = "loading";
   render();
   try {
      const response = await fetch(API_URL);
      if (response.status === 403 || response.status === 429) throw new Error("GitHub가 요청을 제한했습니다. 시간당 60회 한도를 넘었을 수 있으니 잠시 후 다시 시도해주세요.");
      if (!response.ok) throw new Error(`서버 응답 오류 (상태 코드 ${response.status})`);
      const data = await response.json();
      state.repos = data.filter((repo) => !repo.fork && !HIDDEN.includes(repo.name));
      state.status = state.repos.length ? "success" : "empty";
   } catch (err) {
      state.status = "error";
      state.error = err instanceof TypeError ? "네트워크 연결을 확인해주세요." : err.message;
   }
   render();
};
loadProjects();
