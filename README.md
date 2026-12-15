# From Music to AI | Min Kyung Cho Portfolio
> 선율에서 음악으로, 이제 AI로

클래식 피아노를 전공하고 17년간 음악교육 현장에서 일한 뒤, 콘텐츠·브랜딩을 거쳐 지금은 AI를 배우고 있는 조민경의 포트폴리오입니다.
외부 라이브러리 없이 **순수 HTML, CSS, JavaScript**만으로 만든 반응형 웹사이트이며,
GitHub API로 저장소 목록을 불러와 Projects 섹션에 동적으로 보여줍니다.
## 배포 URL
https://coolgirl2046.github.io
## 스크린샷
| 데스크톱 (라이트) | 데스크톱 (다크) |
| --- | --- |
| ![데스크톱 라이트 모드 화면](screenshots/desktop.png) | ![데스크톱 다크 모드 화면](screenshots/desktop-dark.png) |

| 모바일 (라이트) | 모바일 (다크) |
| --- | --- |
| ![모바일 라이트 모드 화면](screenshots/mobile.png) | ![모바일 다크 모드 화면](screenshots/mobile-dark.png) |

| Projects (데스크톱) | Projects (모바일) |
| --- | --- |
| ![데스크톱 프로젝트 카드와 언어 필터](screenshots/projects-desktop.png) | ![모바일 프로젝트 카드와 언어 필터](screenshots/projects-mobile.png) |

| 언어 필터 적용 (Python) |
| --- |
| ![Python 필터를 선택한 프로젝트 목록](screenshots/projects-python.png) |
## 사용 기술
- HTML5 (시맨틱 마크업)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리)
- JavaScript (ES6+, DOM 조작, fetch, async/await, Intersection Observer, localStorage)
- GitHub REST API
- GitHub Pages (배포)
## 폴더 구조
```
portfolio/
├── README.md       # 프로젝트 설명서
├── index.html      # 메인 페이지
├── css/style.css   # 스타일시트
├── js/main.js      # 인터랙션, 폼 검사, API 연동
├── images/         # 프로필 이미지
└── screenshots/    # README용 스크린샷
```
## 주요 기능
- **반응형 레이아웃**: 모바일 퍼스트, 브레이크포인트 768px(태블릿), 1024px(데스크톱)
- **햄버거 메뉴**: 768px 미만에서 메뉴를 숨기고 햄버거 버튼으로 열고 닫기
- **부드러운 스크롤**: 메뉴 클릭 시 해당 섹션으로 부드럽게 이동
- **네비게이션 스타일 변경**: 스크롤 60px 이상에서 헤더 배경색, 그림자 표시
- **맨 위로 버튼**: 스크롤 300px 이상에서 표시, 클릭 시 맨 위로 이동
- **스크롤 애니메이션**: Intersection Observer, threshold 0.2 (요소가 20% 보이면 나타남)
- **다크 모드**: 토글 버튼으로 전환, localStorage에 저장되어 새로고침 후에도 유지
- **문의 폼 유효성 검사**: 필수값, 이메일 형식 검사, 입력칸 아래 에러 메시지, 제출 시 성공 메시지 (실제 전송 없음)
- **GitHub API 연동**: 로딩(스피너), 성공(카드), 에러(메시지 + 다시 시도 버튼, 403/429 요청 한도 안내), 빈 상태 처리
- **보너스: 언어별 프로젝트 필터링**: `array.filter()`로 선택한 언어의 저장소만 표시
## 기준값
| 항목 | 값 |
| --- | --- |
| 네비게이션 배경 변경 | 스크롤 60px 이상 |
| 맨 위로 버튼 표시 | 스크롤 300px 이상 |
| Intersection Observer threshold | 0.2 |
## 상태 → 렌더링 흐름
1. **다크 모드**: 토글 클릭 → `theme` 변경 + localStorage 저장 → `applyTheme()`가 `data-theme` 속성 변경 → CSS 변수로 전체 색상 변경
2. **GitHub API**: 요청 시작 → `state.status`가 loading → success / empty / error로 변경 → `render()`가 상태에 맞는 화면 렌더링
3. **폼 검사**: 입력 / 제출 → `check()`가 유효성 판단 → 에러 메시지 표시 또는 숨김
4. **필터**: 언어 버튼 클릭 → `state.language` 변경 → `render()`가 `filter`로 목록 계산 → 카드 다시 렌더링
## 설계 의도
- **시맨틱 태그**: 역할이 있는 구역은 시맨틱 태그로 나눴습니다. `header`는 로고와 메뉴, `nav`는 섹션 이동 메뉴, `main`은 페이지의 본문, `section`은 Hero·About·Skills·Projects·Contact 각 주제 구역(id로 메뉴 앵커와 연결), `article`은 따로 떼어도 의미가 통하는 스킬 카드와 프로젝트 카드, `footer`는 저작권과 GitHub 링크입니다. 스크린 리더는 이 태그들을 "랜드마크"로 인식해 원하는 구역으로 바로 이동할 수 있고, 아이콘 버튼에는 `aria-label`, 이미지에는 `alt`, 입력칸에는 `label for`를 달아 화면을 보지 않아도 용도를 알 수 있게 했습니다. 모양만 잡는 묶음(카드 격자, 입력칸 묶음)에만 `div`를 사용했습니다.
- **모바일 퍼스트**: 기본 CSS를 가장 좁은 화면 기준으로 작성하고, `min-width` 미디어 쿼리로 넓은 화면에 필요한 스타일만 더했습니다. 작은 화면이 불필요한 데스크톱 규칙을 덮어쓰지 않아도 되어 코드가 단순해집니다. 성능 면에서도 모바일 기기는 미디어 쿼리 안의 규칙을 적용하지 않으므로, 데스크톱 배치를 먼저 적용했다가 다시 되돌리는 스타일 계산이 없습니다.
- **브레이크포인트**: 768px(태블릿)부터 햄버거 버튼을 숨기고 메뉴를 가로로 펼치며, About은 사진과 글을 나란히, Skills는 2열로 배치합니다. 1024px(데스크톱)부터는 Skills를 3열로 늘리고 Hero 제목을 더 크게 키웁니다.
- **다크 모드**: 과제 기준대로 `[data-theme="dark"]`에 다크 모드용 CSS 변수를 정의했습니다. 토글 버튼을 누르면 `theme` 값이 바뀌고 localStorage에 저장된 뒤, `applyTheme()`가 `html`의 `data-theme` 값을 바꾸고 `classList.toggle("active")`로 버튼에 상태 클래스를 붙입니다. 새로고침하면 localStorage의 값을 읽어 같은 테마로 시작합니다.
- **Flexbox와 Grid**: 네비게이션처럼 한 줄(1차원) 배치는 Flexbox, 프로젝트 카드처럼 행과 열(2차원) 배치는 Grid(`auto-fit` + `minmax`)를 사용했습니다.
- **이벤트 위임**: 언어 버튼과 다시 시도 버튼은 `render()`가 실행될 때마다 새로 그려집니다. 버튼마다 이벤트를 걸면 다시 그릴 때마다 다시 연결해야 하므로, 변하지 않는 부모 요소에 한 번만 `click` 이벤트를 연결하고 `closest()`로 눌린 버튼을 찾습니다. 이벤트가 중복으로 등록될 일이 없습니다.
- **state + render()**: Projects 영역의 상태를 `state` 객체 하나에 모으고, 화면은 항상 `render()` 한 곳에서만 그립니다. 상태만 바꾸면 화면이 상태와 어긋나지 않습니다.
## 참고
- GitHub API는 인증 없이 시간당 60회까지 호출할 수 있습니다. 한도를 넘으면(403 또는 429) 에러 화면과 안내 문구가 표시됩니다.
- 포크한 저장소와 일부 저장소는 포트폴리오 목록에서 제외했습니다.
