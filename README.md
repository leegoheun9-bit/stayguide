# StayGuide (스테이가이드)

외국인 민박·에어비앤비 호스트를 위한 **전 세계 다국어 모바일 게스트 가이드북 + 객실 QR 포스터 생성기**입니다.

> 체크인 시간, 와이파이, 하우스 룰, 공항버스까지 — 내장 15개국어로 한 번에, 그 밖의 언어는 AI 번역으로.
> 입력은 3분, 결과는 링크 하나와 A4 QR 포스터 한 장.

- **라이브**: <https://stayguide-amber.vercel.app>
- **라이브 샘플**: `/#/sample` — 서울 마포 **낙원하우스** 실제 운영 정보로 만든 15개국어 가이드북
- **만들기**: `/#/create` — 에디터 + 실시간 모바일 미리보기
- **공유 링크**: `/#/g/<압축된 데이터>` — 서버 없이 링크 자체에 가이드가 담깁니다

![StayGuide 랜딩 페이지](docs/preview-landing.png)

| 샘플 가이드 (모바일) | 생성기 (에디터 + 미리보기) |
| --- | --- |
| ![가이드](docs/preview-guide-mobile.png) | ![에디터](docs/preview-editor.png) |

## 주요 기능

| 기능 | 내용 |
| --- | --- |
| 랜딩 (KO/EN) | 서비스 소개, 요금제, 실제 샘플 진입점. 상단에서 한국어/English 전환 |
| **내장 15개국어** | 화면 라벨 30개 + 표준 하우스 룰 10종이 15개국어로 완역. 전환은 즉시 반영 |
| **언어 선택기** | 대표 15개국어 + 전 세계 83개 언어 검색·선택 + "원하는 언어 직접 입력". 브라우저 언어로 기본값 자동 선택 |
| **AI 번역** | 호스트가 직접 쓴 소개·오시는 길·맛집·주변 안내·직접 입력 룰·한마디를 게스트 언어로 `/api/translate`가 번역 (결과는 브라우저에 캐시) |
| 3분 생성기 | 숙소명·위치·체크인/아웃·와이파이·연락처·하우스 룰·주변 안내 입력 |
| 실시간 미리보기 | 미리보기 언어를 고르면 라벨·룰은 즉시 바뀌고, "내 글을 이 언어로 번역" 버튼으로 AI 번역 미리보기 |
| 공유 링크 복사 | LZ 압축 + URL-safe 인코딩으로 링크 한 번에 복사 |
| QR 포스터 | `qrcode`로 실제 QR 생성 → A4 PNG 다운로드 / 인쇄(PDF 저장) |
| 개인정보 | 가이드 본문은 서버·DB에 저장하지 않음. 초안은 브라우저 localStorage에만 저장 |

### 내장 번역 15개국어

`ko` 한국어 · `en` English · `ja` 日本語 · `zh` 中文(简体) · `zh-TW` 中文(繁體) · `es` Español · `fr` Français ·
`de` Deutsch · `it` Italiano · `pt` Português · `th` ภาษาไทย · `vi` Tiếng Việt · `id` Bahasa Indonesia ·
`ru` Русский · `ar` العربية (RTL 레이아웃)

그 밖의 언어(폴란드어·힌디어·튀르키예어·네덜란드어 등)는 선택 시 **AI 번역 API**가 라벨·룰·본문을 채웁니다.
API 키가 없으면 내장 15개국어는 100% 동작하고, 선택한 언어의 라벨은 영어로 표시되며 호스트 글은 원문 그대로
나옵니다(안내 배지 표시).

### 절대 지킨 선

- 가짜 후기, 가짜 방문자 수, 가짜 결제 알림, 하드코딩 API 키 **없음**
- 실제 결제 연동 전이므로 **가짜 결제 승인 버튼 없음**. Pro는 "준비 중"으로 표시하고 사전 알림(메일)만 받습니다
- 푸터·이용약관·개인정보처리방침에 정식 사업자 정보 표기

## AI 번역 API (`api/translate.ts`)

Vercel Serverless Function (Node.js runtime) 하나로 동작합니다.

```
POST /api/translate
{ "target": "pl", "targetName": "Polski",
  "ui":    { "guide": "Guest Guide", ... },              // 선택: 영어 라벨 → 같은 키로 번역
  "rules": [ { "id": "no_smoking", "title": "...", "desc": "..." } ],  // 선택
  "guide": { "name": "...", "tagline": "...", "city": "...", "address": "...",
             "customRules": [], "transport": [], "food": [], "nearby": [], "hostNote": "..." } }

200 { ok: true, target, model, ui?, rules?, guide? }
4xx/5xx { ok: false, code, message }
```

| 상태 | 의미 |
| --- | --- |
| `200` | 번역 완료 (`guide`/`rules`/`ui` 중 요청한 섹션만 반환) |
| `400 invalid_request` / `text_too_long` | 본문 오류 / 번역할 텍스트 총 4,000자 초과 |
| `403 origin_not_allowed` | 자사 도메인·localhost가 아닌 출처 |
| `429 rate_limited` | 같은 IP에서 10분에 24회 초과 |
| `503 translation_not_configured` | `GEMINI_API_KEY` 미설정 — 프론트는 원문+내장 번역 유지 |
| `502 upstream_error` / `bad_model_output` | 번역 모델 응답 실패 (프론트는 원문 유지) |

- `GET /api/translate` → `{ ok, configured, model, maxChars }` — 키 설정 여부를 비용 없이 확인
- 모델: `gemini-3.5-flash-lite` (env `GEMINI_MODEL`로 변경 가능), 없으면 `gemini-3.6-flash`로 한 번 재시도
- 번역 결과는 프론트에서 `(가이드 해시 + 언어)` 키로 `localStorage`에 캐시 → 새로고침·언어 왕복 시 재호출 없음
- 요청에 포함되는 것: 호스트가 쓴 소개·주소·주변 안내·직접 입력 룰·한마디. **와이파이 비밀번호·연락처·숙소명 외
  개인정보는 보내지 않습니다**

### AI 번역 켜기 (Vercel)

1. Vercel → `stayguide` 프로젝트 → **Settings → Environment Variables**
2. 이름 `GEMINI_API_KEY`, 값은 Google AI Studio에서 발급한 Gemini API 키 (Production/Preview 모두)
3. 재배포 후 `GET /api/translate`가 `"configured": true`를 돌려주면 준비 완료

> 키 값은 채팅·코드·로그에 남기지 않습니다. 저장소에는 어떤 키도 들어 있지 않습니다.

## 기술 스택

- **Vite 5 + React 18 + TypeScript + Tailwind CSS 3** — 정적 SPA + Vercel Serverless Function 1개
- `lucide-react` (아이콘), `qrcode` (QR 생성), `lz-string` (링크 압축) — 그 외 런타임 의존성 없음
- 데이터베이스 없음 (가이드 본문은 링크 안에, 번역 캐시는 브라우저에)

## 로컬 실행

```bash
npm install
npm run dev        # http://localhost:5173 (API는 vercel dev 필요)
npm run typecheck  # tsc --noEmit + tsc -p tsconfig.api.json --noEmit
npm run build      # 타입체크 2종 + vite build → dist/
npm run preview    # 빌드 결과 미리보기
```

Node 18 이상이 필요합니다. `/api/translate`까지 로컬에서 확인하려면 `vercel dev`를 쓰거나,
키를 설정한 뒤 `GEMINI_API_KEY` 환경변수와 함께 서버리스 핸들러를 직접 띄우면 됩니다.
키가 없어도 앱은 정상 동작하며, AI 번역만 "미설정" 상태로 안내됩니다.

## 폴더 구조

```
api/
  translate.ts            # AI 번역 Serverless Function (보안·레이트리밋·키 미설정 처리)
src/
  App.tsx                 # 해시 라우터 (#/ , #/sample , #/create , #/g/<payload>)
  types.ts                # GuideData · 내장 15개국어 코드
  i18n/
    index.ts              # 화면 라벨 30개 × 15개국어
    catalog.ts            # 전 세계 83개 언어 목록·검색·브라우저 언어 감지
  components/
    Landing.tsx           # 랜딩 (KO/EN), 요금제, FAQ, 약관 모달
    SamplePage.tsx        # 낙원하우스 샘플 뷰어 (15개국어 + AI 번역)
    Generator.tsx         # 에디터 + 실시간 미리보기 + AI 번역 미리보기 + 공유/QR
    GuideView.tsx         # 게스트가 보는 가이드북 본문 (RTL 지원)
    LangPicker.tsx        # 언어 선택기 (대표 언어 + 전체 검색 + 직접 입력)
    QrPoster.tsx          # QR 생성 · PNG 다운로드 · 인쇄/PDF
    SharedGuide.tsx       # 공유 링크 열람 (브라우저 언어로 자동 시작)
    LangSwitch.tsx        # 랜딩 KO/EN 토글
  data/
    rules.ts              # 표준 하우스 룰 10종 × 15개국어
    sample.ts             # 낙원하우스 샘플 × 15개국어
  lib/
    codec.ts              # 인코딩/디코딩/검증
    translate.ts          # 번역 API 클라이언트 · 캐시 · useLocalization
    langPref.ts           # 게스트 언어 기억
    utils.ts              # 클립보드, className
```

## 데이터는 어디에 저장되나

가이드 객체를 `JSON → LZString.compressToEncodedURIComponent`로 압축해 링크 해시에 넣습니다.
그래서 회원가입도, DB도, 쿠키도 필요 없고 링크를 가진 사람만 내용을 볼 수 있습니다.
링크가 길어지면 QR 밀도가 올라가므로, QR을 쓸 때는 주변 안내 항목을 10개 이내로 유지하는 것을 권장합니다.
작성 중 초안은 `localStorage`(`stayguide:draft:v1`)에만 남고 브라우저 기록을 지우면 사라집니다.
AI 번역 결과도 브라우저(`stayguide:tr:v3:*`)에만 캐시되며 서버에 저장되지 않습니다.

## 로드맵

- [x] 내장 15개국어 + 전 세계 언어 선택기 + AI 번역
- [ ] Pro: 가이드 여러 개 관리, 로고 제거, 사진 갤러리
- [ ] 실결제 연동 (Pro 월 4,900원 / 연 29,000원) — 연동 전까지 결제 버튼을 두지 않습니다
- [ ] 숙소 사진 업로드(현재는 미지원, 에어비앤비·부킹닷컴 목록 안내)
- [ ] OTA 메시지용 체크인 전 자동 안내 문구

## 사업자 정보

- 상호: 보세전문컨설팅215호 · 대표: 이고흔
- 사업자등록번호: 715-04-02210
- 통신판매업신고: 2026-고양덕양구-2077
- 주소: 경기도 고양시 덕양구 꽃마을로 34, 2층 15호
- 문의: leegoheun9@gmail.com

## 참고

`src/data/sample.ts`의 낙원하우스 정보는 호스트가 실제로 안내해 온 운영 정보(체크인 16:00 / 체크아웃 11:00,
대흥역 6호선 1·2번 출구, 공항리무진 6015번 공덕역 하차, 24시간 관광안내 1330 등)를 사용했습니다.
