# 하정철 교수 연구·수업 자료 사이트

통계학과 교수의 연구·수업 자료 사이트입니다. 논문·수업 자료·연구실 소개는 `src/data/*.json` 파일만 고치면 바뀌고(프로그래밍 지식 불필요),
질문 게시판·상담 신청·구글 로그인은 Firebase(무료 Spark 요금제)를 사용합니다.

> ⚠️ **샘플 표시 주의**: 논문·학생 이름·연구실 위치 등에 `[샘플]`이 붙은 내용은 모두 예시(가상)입니다.
> 사이트를 공개하기 전에 반드시 실제 정보로 바꾸거나 삭제하세요. (현재 `src/data`에 약 29곳)

## 목차

1. [사이트 구성](#1-사이트-구성)
2. [두 가지 동작 방식 (Firebase 있음/없음)](#2-두-가지-동작-방식)
3. [내 컴퓨터에서 실행하기](#3-내-컴퓨터에서-실행하기)
4. [폴더 구조](#4-폴더-구조)
5. [가장 먼저 수정할 것](#5-가장-먼저-수정할-것)
6. [JSON으로 내용 추가하기](#6-json으로-내용-추가하기)
7. [수식·코드 작성 치트시트](#7-수식코드-작성-치트시트-마크다운)
8. [질문 게시판](#8-질문-게시판)
9. [상담 신청](#9-상담-신청)
10. [지식 창고 (교수 전용)](#10-지식-창고-교수-전용)
11. [GitHub에 올리기 · Netlify 배포](#11-github에-올리기--netlify-배포)
12. [공개 전 체크리스트](#12-공개-전-체크리스트)
13. [기술 메모 (개발자용)](#13-기술-메모-개발자용)

## 1. 사이트 구성

| 주소 | 메뉴 | 내용 | 자료 출처 |
|---|---|---|---|
| `/` | 홈 | 소개, 최근 소식 | `profile.json`, `updates.json` |
| `/research` | 연구 | 연구 주제·프로젝트 | `profile.json` |
| `/publications` | 논문 | 논문·프리프린트·발표자료·코드, BibTeX 복사 | `publications.json` |
| `/teaching` | 수업 | 학기별 과목, 주차별 자료, 공지 | `courses.json` |
| `/lab` | 연구실 | 구성원, 졸업생, 모집 안내 | `members.json` |
| `/contact` | 연락처 | 연락처, 면담 시간 | `profile.json` |
| `/questions` | 질문 게시판 | 로그인 사용자 질문, 교수 답변 | Firestore |
| `/consult` | 상담 신청 | 교수 시간 등록, 학생 예약 | Firestore |
| `/admin` | 관리 | 교수 전용 (현재 빈 페이지) | - |
| `/knowledge-admin.html` | 지식 창고 | 교수 전용 지식 자산 관리 | Firestore |

"관리"와 "지식 창고" 메뉴는 교수 계정으로 로그인했을 때만 헤더에 나타납니다.

## 2. 두 가지 동작 방식

`.env` 파일에 Firebase 설정이 있는지에 따라 자동으로 바뀝니다 (`src/services/index.ts`).

| | `.env` 없음 (화면 확인용) | `.env` 있음 (실제 운영) |
|---|---|---|
| 로그인 버튼 | "Firebase 연동 후 사용 가능" 안내만 표시 | 구글 로그인 |
| 교수 판별 | 오른쪽 아래 **[방문자 / 학생 / 교수] DEV 스위치**로 전환 | 로그인 이메일 = `VITE_PROFESSOR_EMAIL` 이고 이메일 인증 완료 |
| 질문·상담 | 임시 저장 (새로고침하면 사라짐) | Firestore에 저장 |
| 논문·수업 등 | JSON 파일 | JSON 파일 (동일) |

DEV 스위치는 Firebase 설정이 있으면 자동으로 숨겨집니다.

## 3. 내 컴퓨터에서 실행하기

1. [Node.js](https://nodejs.org) LTS 버전을 설치합니다. (한 번만)
2. 이 폴더에서 터미널을 열고 차례로 입력합니다.

```bash
npm install
npm run dev
```

3. 터미널에 나오는 주소(보통 `http://localhost:5173`)를 브라우저에서 엽니다.
4. JSON 파일을 저장하면 화면이 자동으로 바뀝니다. 종료는 `Ctrl + C`.

구글 로그인·게시판까지 내 컴퓨터에서 확인하려면 `.env.example`을 `.env`로 복사하고 값을 채운 뒤 `npm run dev`를 다시 실행합니다. 자세한 방법은 [FIREBASE_SETUP.md](./FIREBASE_SETUP.md).

| 명령 | 용도 |
|---|---|
| `npm run dev` | 개발용 실행 (자동 새로고침) |
| `npm run build` | 배포용 파일 생성 (`dist` 폴더). 형식 검사도 함께 하므로 배포 전 오류 확인용으로 좋습니다 |
| `npm run preview` | 만든 `dist`를 미리 보기 |

## 4. 폴더 구조

| 위치 | 내용 |
|---|---|
| `src/data/profile.json` | 이름·소개·연구 주제·프로젝트·연락처 |
| `src/data/publications.json` | 논문·프리프린트·발표자료·코드 |
| `src/data/courses.json` | 학기별 과목, 주차별 자료, 공지사항 |
| `src/data/updates.json` | 홈의 "최근 소식" |
| `src/data/members.json` | 연구실 구성원, 졸업생, 모집 안내 |
| `public/` | 프로필 사진, 파비콘, `knowledge-admin.html`, `_redirects` |
| `src/pages/` | 각 페이지 화면 |
| `src/services/` | 로그인·자료·게시판·상담 로직 (Firebase 구현과 mock 구현) |
| `.env.example` | Firebase 설정값 견본 (복사해서 `.env`로 사용) |
| `FIREBASE_SETUP.md` | Firebase 연동 방법과 **Firestore 보안 규칙 완성본** |

## 5. 가장 먼저 수정할 것

1. **`profile.json`**: 소개(`bio`), 한 줄 소개(`tagline`), 연구실 위치(`office`), 면담 시간(`officeHours`)
2. **프로필 사진**: 사진 파일을 `public/`에 넣고 `profile.json`의 `photo`를 `"/내사진.jpg"`로, `photoAlt`에 사진 설명을 씁니다.
3. **외부 링크**: `profile.json`의 `links`에 `googleScholar`, `orcid`, `github` 주소 입력 (비워 두면 표시되지 않음)
4. **`publications.json`**: `[샘플]` 논문을 지우고 실제 업적 입력
5. **`courses.json`**, **`members.json`**: 실제 과목·주차 자료 링크, 구성원 (학생 이름은 본인 동의 필수)

## 6. JSON으로 내용 추가하기

각 파일 맨 위의 `_안내`와 `_example`이 **작성 예시**입니다. `_example` 안의 항목을 복사해서 목록(`[ ]`) 안에 붙여 넣고 값을 고치세요. (`_`로 시작하는 항목은 화면에 나오지 않으니 지워도 됩니다.)

### 논문 추가 (`publications.json`의 `items`)

```json
{
  "id": "2026-my-paper",
  "type": "paper",
  "title": "논문 제목",
  "authors": ["하정철", "공저자"],
  "venue": "학술지 이름 12(3), 45-67",
  "year": 2026,
  "keywords": ["시계열", "예측"],
  "doi": "10.1234/abcd",
  "pdfUrl": "https://...",
  "githubUrl": "https://github.com/..."
}
```

- `type`: `paper`(논문) / `preprint` / `slides`(발표자료) / `code`(코드·데이터)
- `id`는 항목마다 달라야 합니다. `year`는 따옴표 없는 숫자입니다.
- DOI, PDF, GitHub 링크는 없으면 그 줄을 지우면 됩니다 (버튼이 자동으로 사라짐).
- BibTeX 복사 버튼은 입력한 정보로 자동 생성합니다. 직접 쓰려면 `"bibtex"` 항목을 추가하세요.

### 수업 자료 추가 (`courses.json`)

학기 → 과목 → `weeks`(주차) → `resources`(자료) 순서입니다. 자료의 `kind`는
`slides`, `code-r`, `code-python`, `code-sas`, `data`, `assignment`, `other` 중 하나입니다.
**파일은 올리지 않고** GitHub·구글 드라이브 공유 링크 등 주소(`url`)만 적습니다.

### 공지·소식 추가

`courses.json`의 `announcements`(수업 공지), `updates.json`의 `items`(홈 소식)에 `_example`을 복사해 붙입니다. 날짜는 `"2026-11-01"` 형식이며 최신순으로 자동 정렬됩니다.

### JSON 작성 시 자주 하는 실수

- 항목 사이 **쉼표(`,`) 빠뜨림**, 또는 **마지막 항목 뒤에 쉼표**를 남김
- 글자를 감싸는 **큰따옴표(`"`)** 빠뜨림 (작은따옴표 `'`는 안 됩니다)
- 글 안의 **줄바꿈은 `\n`** 으로 씀 (엔터를 직접 누르면 오류)
- 수식의 역슬래시는 **두 번**: `\\hat{\\beta}` (JSON 규칙)

실수가 있으면 사이트 화면에 **"'○○.json' 파일의 형식에 문제가 있습니다 … 대략 N번째 줄"** 처럼 한국어 안내가 나옵니다.

## 7. 수식·코드 작성 치트시트 (마크다운)

JSON 안의 `body`, `bio`, `description` 같은 글에서 사용합니다.

| 쓰고 싶은 것 | 입력 |
|---|---|
| **굵게** | `**굵게**` |
| 목록 | `- 항목` (줄바꿈 `\n` 뒤에) |
| 링크 | `[글자](https://주소)` |
| 문장 속 수식 | `$\\hat{\\beta}=(X^\\top X)^{-1}X^\\top y$` |
| 별도 줄 수식 | `\n\n$$\n y_t=\\phi y_{t-1}+\\varepsilon_t \n$$\n\n` (**`$$`를 각각 한 줄에**) |
| R 코드 | ` ```r ` 줄바꿈 코드 줄바꿈 ` ``` ` |

코드 색상은 `r`, `python`, `sas` 가 지원됩니다. 긴 수식은 가로 스크롤됩니다.

## 8. 질문 게시판

- 주소: `/questions`. 구글 로그인한 사람만 읽고 쓸 수 있고, 답변은 교수 계정만 달 수 있습니다.
- 질문은 **Firestore**에 저장됩니다. 사용하려면 `FIREBASE_SETUP.md` 6장의 보안 규칙을 먼저 게시하세요. (규칙이 없으면 "권한이 없습니다" 안내가 나옵니다)
- 무료 한도 절약: 10개씩 불러오고 "더 보기"로 추가 조회하며, 실시간 구독은 쓰지 않습니다.

## 9. 상담 신청

- 주소: `/consult`. 연락처 페이지의 면담 시간 옆에도 링크가 있습니다.
- **교수**: 교수 계정으로 로그인하면 "상담 가능 시간 등록" 칸이 보입니다. **달력에서 날짜를 클릭**(여러 날 선택 가능)하고 시작·종료 시각, 1회 상담 시간(15~60분)을 넣으면 시간 칸이 자동으로 나뉩니다. (한국 시간 기준, 한 번에 최대 100칸)
  - 장소: 대면은 **백은관 / 행소관** 중 선택(호실은 선택 입력), 온라인은 링크 입력.
  - 이미 등록되었거나 겹치는 시간은 새로 만들어지지 않고 자동으로 건너뜁니다.
- **학생**: 구글 로그인 후 빈 시간을 골라 **이름·학년·상담 주제**를 적고 신청합니다. 본인 예약은 취소할 수 있습니다.
- 다른 학생에게는 "예약됨"만 보이며, 이름·이메일·주제는 **교수와 신청한 본인만** 볼 수 있습니다.
- 알림 메일은 보내지 않습니다 (무료 요금제에서는 서버 기능을 쓰지 않기 때문). 교수님이 이 페이지에서 신청 내용을 확인합니다.
- 지난 시간은 목록에 나오지 않습니다. 오래된 기록은 Firebase 콘솔에서 지울 수 있습니다.
- 사용하려면 `FIREBASE_SETUP.md`의 보안 규칙(`consultSlots`, `consultBookings` 포함)을 게시하세요.

## 10. 지식 창고 (교수 전용)

- 주소: `/knowledge-admin.html` (교수 로그인 시 헤더의 "지식 창고" 메뉴). 검색 엔진에 노출되지 않도록 `noindex` 처리되어 있습니다.
- React 앱과 별개인 **단독 HTML 페이지**입니다. "지식 창고"(입력 자료)와 "결과물" 탭이 있고, 결과물을 공개 글로 게시·취소할 수 있습니다.
- 사용하는 Firestore 컬렉션: `knowledge_input`, `knowledge_output`, `public_posts`.
- 알아 둘 점:
  - Firebase 설정값이 `.env`가 아니라 **파일 안에 직접** 적혀 있습니다 (`public/knowledge-admin.html`의 `firebaseConfig`, `SITE_NAME`). Firebase 프로젝트를 바꾸면 이곳도 함께 고쳐야 합니다.
  - `FIREBASE_SETUP.md`의 보안 규칙에는 위 세 컬렉션 규칙이 **아직 없습니다.** 마지막 줄의 "나머지 모두 거부" 규칙 때문에 그대로 두면 권한 오류가 납니다. 교수만 읽고 쓰도록 규칙을 추가하세요 (`public_posts`를 사이트에 공개할 계획이면 읽기는 `true`).

## 11. GitHub에 올리기 · Netlify 배포

### GitHub

1. [github.com](https://github.com)에서 새 저장소(New repository)를 만듭니다. 처음이라면 GitHub Desktop 앱이 가장 쉽습니다.
2. 이후에는 `git add .` → `git commit -m "내용"` → `git push`.
3. `.env`, `node_modules`, `dist`는 `.gitignore`로 자동 제외됩니다. (비밀 값은 절대 올리지 마세요.)

### Netlify

1. [netlify.com](https://www.netlify.com)에 GitHub 계정으로 가입.
2. **Add new site → Import an existing project → GitHub** 에서 이 저장소 선택.
3. 빌드 설정은 `netlify.toml`에 들어 있어 자동입니다 (명령 `npm run build`, 폴더 `dist`, Node 20) → **Deploy**.
4. **Site configuration → Environment variables** 에 `.env`의 값(`VITE_FIREBASE_*`, `VITE_PROFESSOR_EMAIL`)을 같은 이름으로 등록하고 다시 배포합니다. 이 값이 없으면 배포된 사이트는 "화면 확인용" 방식으로 동작합니다.
5. Firebase → Authentication → **승인된 도메인**에 `○○○.netlify.app` 주소를 추가합니다.
6. 이후 JSON을 고쳐 GitHub에 올리면 **자동으로 다시 배포**됩니다.
7. 새로고침해도 404가 나지 않도록 `public/_redirects`가 설정되어 있습니다.

## 12. 공개 전 체크리스트

- [ ] `npm install` → `npm run dev` 로 화면 확인, `npm run build` 오류 없음
- [ ] "가장 먼저 수정할 것" 완료, `[샘플]` 표시 모두 제거
- [ ] Firebase 프로젝트 생성, Firestore·구글 로그인 사용 설정 ([FIREBASE_SETUP.md](./FIREBASE_SETUP.md))
- [ ] Firestore 보안 규칙 게시 (지식 창고 컬렉션 규칙 포함)
- [ ] 보안 규칙의 교수 이메일과 `VITE_PROFESSOR_EMAIL`이 같은지 확인
- [ ] Netlify 환경변수 등록, 승인된 도메인 추가, 배포 후 로그인·질문·상담 동작 확인
- [ ] (선택) `src/components/Layout.tsx`의 `<DevRoleSwitch />` 줄과 `DevRoleSwitch.tsx` 삭제

## 13. 기술 메모 (개발자용)

- Vite + React 18 + TypeScript, React Router 6, Tailwind CSS 3, react-markdown (+ remark-math, rehype-katex, rehype-highlight), Firebase JS SDK (Auth, Firestore).
- 서비스는 인터페이스로 분리되어 있습니다 (`src/services/types.ts`): `AuthService`, `DataService`, 질문·상담 서비스. 구현체 선택은 `src/services/index.ts` 한 곳에서 하며, `VITE_FIREBASE_API_KEY`와 `VITE_FIREBASE_PROJECT_ID`가 있으면 Firebase, 없으면 mock을 씁니다.
- 사이트 자료(`DataService`)는 아직 JSON 구현만 있습니다. Firestore로 옮길 때는 `FIREBASE_SETUP.md` 5장 참고.
- 비용 원칙: Spark 무료 요금제 유지. Cloud Functions·Storage 미사용, `onSnapshot` 대신 `getDocs` + 페이지네이션.
- 교수 권한은 화면에서만 판별하면 안 되며, 반드시 Firestore 보안 규칙의 `isProfessor()`로 막습니다.
