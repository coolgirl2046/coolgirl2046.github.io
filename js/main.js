/* =========================================================
   
main.js - 4단계: 인터랙션
   
흐름: 사용자 이벤트 → 상태 변경 → 화면(DOM) 업데이트
   
========================================================= */
/* ---------- 0. 자주 쓰는 요소 미리 선택 (querySelector) ---------- */
const header = document.querySelector(".header");
const navMenu = document.querySelector(".nav__menu");
const hamburger = document.querySelector(".hamburger");
const themeToggle = document.querySelector(".theme-toggle");
const scrollTopBtn = document.querySelector(".scroll-top");
const anchorLinks = document.querySelectorAll('a[href^="#"]');
/* 기준값 (README에 적을 값) */
const HEADER_SCROLL_POINT = 60;   // 60px 넘게 내리면 헤더 배경 변경
const SCROLL_TOP_POINT = 300;     // 300px 넘게 내리면 맨 위로 버튼 표시
const OBSERVER_THRESHOLD = 0.2;   // 요소가 20% 보이면 애니메이션
/* =========================================================
   1. 
햄버거 메뉴 토글
   
클릭 → 메뉴 열림 상태 뒤집기 → .active 붙이기/떼기
   
========================================================= */
hamburger.addEventListener("click", () => {
  
navMenu.classList.toggle("active");
  
const isOpen = hamburger.classList.toggle("active");
  
hamburger.setAttribute("aria-expanded", isOpen);
});
/* 메뉴를 닫는 함수 (링크 클릭 시 재사용) */
const closeMenu = () => {
  
navMenu.classList.remove("active");
  
hamburger.classList.remove("active");
  
hamburger.setAttribute("aria-expanded", false);
};
/* =========================================================
   2. 
부드러운 스크롤
   
링크 클릭 → 기본 순간이동 막기 → 해당 섹션으로 부드럽게 이동
   
========================================================= */
anchorLinks.forEach((link) => {
  
link.addEventListener("click", (event) => {
    
const targetId = link.getAttribute("href");   // 예: "#about"
    
const target = document.querySelector(targetId);
    
if (!target) return;
    
event.preventDefault();                         // 기본 동작(순간이동) 방지
    
target.scrollIntoView({ behavior: "smooth" });
    
closeMenu();                                    // 모바일 메뉴 닫기
  
});
});
/* =========================================================
   
3 + 4. 스크롤 이벤트: 헤더 배경 변경 + 맨 위로 버튼
   
스크롤 → 현재 위치 확인 → 클래스 붙이기/떼기
   
========================================================= */
const handleScroll = () => {
  
const { scrollY } = window;   // 구조분해 할당: window.scrollY 값을 꺼냄
  
if (scrollY > HEADER_SCROLL_POINT) {
    
header.classList.add("scrolled");
  
} else {
    
header.classList.remove("scrolled");
  
}
  
if (scrollY > SCROLL_TOP_POINT) {
    
scrollTopBtn.classList.add("show");
  
} else {
    
scrollTopBtn.classList.remove("show");
  
}
};
window.addEventListener("scroll", handleScroll);
handleScroll();   // 새로고침 직후 위치에서도 한 번 실행
scrollTopBtn.addEventListener("click", () => {
  
window.scrollTo({ top: 0, behavior: "smooth" });
});
/* =========================================================
   5. 
다크 모드 (상태 + 로컬스토리지)
   
클릭 → theme 상태 변경 → 화면에 반영 + 저장
   
========================================================= */
const THEME_KEY = "theme";
/* 상태를 화면에 반영하는 함수 (렌더링 역할) */
const applyTheme = (theme) => {
  
document.documentElement.setAttribute("data-theme", theme);
  
themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  
themeToggle.setAttribute(
    
"aria-label",
    
theme === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환"
  
);
};
/* 처음 열 때: 저장된 값이 있으면 그걸, 없으면 light */
let currentTheme = localStorage.getItem(THEME_KEY) || "light";
applyTheme(currentTheme);
themeToggle.addEventListener("click", () => {
  
currentTheme = currentTheme === "dark" ? "light" : "dark";   // 1) 상태 변경
  
localStorage.setItem(THEME_KEY, currentTheme);               // 2) 저장
  
applyTheme(currentTheme);                                     // 3) 화면 업데이트
});
/* =========================================================
   6. 
스크롤 애니메이션 (Intersection Observer)
   
요소가 화면에 20% 들어옴 → .visible 붙이기 → 서서히 나타남
   
========================================================= */
const animatedSections = document.querySelectorAll(".section");
animatedSections.forEach((section) => {
  
section.classList.add("fade-in");
});
const observer = new IntersectionObserver(
  
(entries) => {
    
entries.forEach(({ isIntersecting, target }) => {   // 구조분해 할당
      
if (isIntersecting) {
        
target.classList.add("visible");
        
observer.unobserve(target);   // 한 번 나타나면 더 감시하지 않음
      
}
    
});
  
},
  
{ threshold: OBSERVER_THRESHOLD }
);
animatedSections.forEach((section) => observer.observe(section));


/* =========================================================
   7. 
Contact 폼 유효성 검사 (5단계)
   
입력/제출 → 유효성 상태 변경 → 에러 메시지 표시/숨김
   
========================================================= */
const contactForm = document.querySelector(".contact__form");
const successMessage = document.querySelector(".form__success");
const formFields = contactForm.querySelectorAll("input, textarea");
/* 이메일 형식 검사용 패턴: "글자@글자.글자" 모양인지 확인 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/* 필드 하나를 검사해서 에러 문구를 돌려줌 (문제 없으면 빈 문자열) */
const validateField = (field) => {
  
const { name, value } = field;   // 구조분해 할당
  
const trimmed = value.trim();    // 앞뒤 공백 제거
  
if (trimmed === "") {
    
const labels = { name: "이름", email: "이메일", message: "메시지" };
    
return `${labels[name]}을(를) 입력해주세요.`;   // 템플릿 리터럴
  
}
  
if (name === "email" && !EMAIL_PATTERN.test(trimmed)) {
    
return "올바른 이메일 형식이 아닙니다. (예: name@example.com)";
  
}
  
return "";
};
/* 검사 결과(상태)를 화면에 반영 */
const showFieldError = (field, errorText) => {
  
const errorEl = contactForm.querySelector(`[data-error-for="${field.name}"]`);
  
errorEl.textContent = errorText;
  
if (errorText) {
    
field.classList.add("invalid");
  
} else {
    
field.classList.remove("invalid");
  
}
};
/* input 이벤트: 입력할 때마다 그 칸만 다시 검사 (이미 에러가 떠 있던 칸만) */
formFields.forEach((field) => {
  
field.addEventListener("input", () => {
    
if (field.classList.contains("invalid")) {
      
showFieldError(field, validateField(field));
    
}
    
successMessage.textContent = "";
  
});
});
/* submit 이벤트: 전체 검사 → 통과하면 성공 메시지 */
contactForm.addEventListener("submit", (event) => {
  
event.preventDefault();   // 기본 동작(페이지 새로고침) 방지
  
let isFormValid = true;
  
formFields.forEach((field) => {
    
const errorText = validateField(field);
    
showFieldError(field, errorText);
    
if (errorText) isFormValid = false;
  
});
  
if (!isFormValid) {
    
successMessage.textContent = "";
    
return;
  
}
  
const nameValue = contactForm.querySelector("#name").value.trim();
  
successMessage.textContent = `${nameValue}님, 메시지가 전송되었습니다. 감사합니다!`;
  
contactForm.reset();   // 입력칸 비우기
});


/* =========================================================
   8. 
GitHub API 연동 (6단계)
   
API 호출 → 상태(loading/success/error/empty) 변경 → Projects 화면 렌더링
   
========================================================= */
const GITHUB_USERNAME = "coolgirl2046";
const API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;
const projectsStatus = document.querySelector(".projects__status");
const projectsGrid = document.querySelector(".projects__grid");
/* Projects 섹션의 상태를 한 곳에 모아둠 */
const projectState = {
  
status: "loading",   // "loading" | "success" | "error" | "empty"
  
repos: [],
  
errorMessage: "",
};
/* 저장소 설명 등에 들어있는 <, > 같은 글자가 HTML로 해석되지 않게 바꿔줌 (보안) */
const escapeHTML = (text) =>
  
text
    
.replaceAll("&", "&amp;")
    
.replaceAll("<", "&lt;")
    
.replaceAll(">", "&gt;")
    
.replaceAll('"', "&quot;");
/* 저장소 데이터 1개 → 카드 HTML 문자열 1개 */
const createProjectCard = (repo) => {
  
const { name, description, html_url, language, stargazers_count } = repo;   // 구조분해 할당
  
return `
    
<article class="project-card">
      
<h3>${escapeHTML(name)}</h3>
      
      ${description ? `<p>${escapeHTML(description)}</p>` : ""}
      
<div class="project-card__meta">
        
<span>${language ? escapeHTML(language) : "기타"}</span>
        
<span>★ ${stargazers_count}</span>
      
</div>
      
<a href="${html_url}" target="_blank" rel="noopener">GitHub에서 보기 →</a>
    
</article>
  
`;
};
/* ---------- 보너스: 숨길 저장소 + 언어별 필터 ---------- */
/* 포트폴리오에서 숨길 저장소 이름 (정확한 이름, 대소문자 일치) */
const HIDDEN_REPOS = ["workstation", "AI_Travel_Planner", "Cho-Min-Kyung"];
/* 필터 상태: 처음엔 전체 보기 */
projectState.selectedLanguage = "All";
/* 숨김 목록을 뺀 저장소 */
const getShownRepos = () =>
  
projectState.repos.filter((repo) => !HIDDEN_REPOS.includes(repo.name));
/* 언어 이름 정리 (언어 정보가 없으면 "기타") */
const getLanguage = (repo) => repo.language || "기타";
/* 화면에 보여줄 저장소 = 숨김 제외 + 선택한 언어만 */
const getVisibleRepos = () => {
  
const { selectedLanguage } = projectState;
  
const shownRepos = getShownRepos();
  
if (selectedLanguage === "All") return shownRepos;
  
return shownRepos.filter((repo) => getLanguage(repo) === selectedLanguage);
};
/* 필터 버튼 그리기 */
const projectsFilters = document.querySelector(".projects__filters");
const renderFilters = () => {
  
if (projectState.status !== "success") {
    
projectsFilters.innerHTML = "";
    
return;
  
}
  
/* Set: 중복을 자동으로 없애줌 → 언어 목록 만들기 */
  
const languages = ["All", ...new Set(getShownRepos().map(getLanguage))];
  
projectsFilters.innerHTML = languages
    
.map(
      
(language) => `
        
<button type="button"
          
class="filter-btn ${language === projectState.selectedLanguage ? "active" : ""}"
          
data-language="${escapeHTML(language)}">
          
${escapeHTML(language)}
        
</button>
      
`
    
)
    
.join("");
};
/* 필터 버튼 클릭: 버튼 여러 개 대신 부모 하나에 이벤트 연결 (이벤트 위임) */
projectsFilters.addEventListener("click", (event) => {
  
const button = event.target.closest(".filter-btn");
  
if (!button) return;
  
projectState.selectedLanguage = button.dataset.language;   // 1) 상태 변경
  
renderProjects();                                          // 2) 화면 업데이트
});

/* 상태를 보고 화면을 그리는 함수 (렌더링) */
const renderProjects = () => {
  
const { status, errorMessage } = projectState;
  
projectsStatus.innerHTML = "";
  
projectsGrid.innerHTML = "";
renderFilters();

if (status === "loading") {
    
projectsStatus.innerHTML = `
      
<div class="spinner"></div>
      
<p>프로젝트를 불러오는 중...</p>
    
`;
    
return;
  
}
  
if (status === "error") {
    
projectsStatus.innerHTML = `
      
<p>프로젝트를 불러올 수 없습니다.</p>
      
<p>${errorMessage}</p>
      
<button type="button" class="btn btn--primary retry-btn">다시 시도</button>
    
`;
    
projectsStatus
      
.querySelector(".retry-btn")
      
.addEventListener("click", fetchProjects);   // onclick 대신 addEventListener
    
return;
  
}
  
const visibleRepos = getVisibleRepos();
  
if (status === "empty" || visibleRepos.length === 0) {
    
projectsStatus.innerHTML = "<p>표시할 프로젝트가 없습니다.</p>";
    
return;
  
}
  
/* map: 데이터 배열 → 카드 HTML 배열, join: 하나의 문자열로 합치기 */
  
projectsGrid.innerHTML = visibleRepos.map(createProjectCard).join("");
};
/* API 호출 (async/await + try/catch) */
const fetchProjects = async () => {
  
projectState.status = "loading";
  
renderProjects();
  
try {
    
const response = await fetch(API_URL);
    
if (response.status === 403) {
      
throw new Error("요청 한도(시간당 60회)를 초과했습니다. 잠시 후 다시 시도해주세요.");
    
}
    
if (!response.ok) {
      
throw new Error(`서버 응답 오류 (상태 코드 ${response.status})`);
    
}
    
const data = await response.json();
    
/* filter: 다른 사람 저장소를 복사(fork)한 것은 제외 */
    
const myRepos = data.filter((repo) => !repo.fork);
    
projectState.repos = myRepos;
    
projectState.status = myRepos.length > 0 ? "success" : "empty";
  
} catch (error) {
    
projectState.status = "error";
    
/* 인터넷 끊김 등으로 요청 자체가 실패하면 TypeError가 발생 */
    
projectState.errorMessage =
      
error instanceof TypeError ? "네트워크 연결을 확인해주세요." : error.message;
  
}
  
renderProjects();
};
fetchProjects();
