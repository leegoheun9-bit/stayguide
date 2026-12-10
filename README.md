# StayGuide (스테이가이드)

외국인 민박·에어비앤비 호스트를 위한 **4개국어 모바일 게스트 가이드북 + 객실 QR 포스터 생성기**의 1차 MVP입니다.

> 체크인 시간, 와이파이, 하우스 룰, 공항버스까지 — 한국어 · English · 日本語 · 中文 네 언어로 한 번에.
> 입력은 3분, 결과는 링크 하나와 A4 QR 포스터 한 장.

- **라이브 샘플**: `/#/sample` — 서울 마포 **낙원하우스** 실제 운영 정보로 만든 4개국어 가이드북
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
| 4개국어 전환 | 화면 라벨 + 표준 하우스 룰 10종이 4개국어로 완역. 언어 전환은 즉시 반영 |
| 3분 생성기 | 숙소명·위치·체크인/아웃·와이파이·연락처·하우스 룰·주변 안내 입력 |
| 실시간 미리보기 | 입력하는 그대로 게스트 화면이 바뀌는 모바일 프레임 |
| 공유 링크 복사 | LZ 압축 + URL-safe 인코딩으로 링크 한 번에 복사 |
| QR 포스터 | `qrcode`로 실제 QR 생성 → A4 PNG 다운로드 / 인쇄(PDF 저장) |
| 개인정보 | 서버·DB 없음. 초안은 브라우저 localStorage에만 저장 |

### 절대 지킨 선

- 가짜 후기, 가짜 방문자 수, 가짜 결제 알림, 하드코딩 API 키 **없음**
- 실제 결제 연동 전이므로 **가짜 결제 승인 버튼 없음**. Pro는 "준비 중"으로 표시하고 사전 알림(메일)만 받습니다
- 푸터·이용약관·개인정보처리방침에 정식 사업자 정보 표기

## 기술 스택

- **Vite 5 + React 18 + TypeScript + Tailwind CSS 3** — 정적 SPA, Vercel에 그대로 배포 가능
- `lucide-react` (아이콘), `qrcode` (QR 생성), `lz-string` (링크 압축) — 그 외 런타임 의존성 없음
- 백엔드·DB 없음

## 로컬 실행

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # tsc --noEmit
npm run build      # tsc --noEmit && vite build → dist/
npm run preview    # 빌드 결과 미리보기
```

Node 18 이상이 필요합니다.

## 폴더 구조

```
src/
  App.tsx                 # 해시 라우터 (#/ , #/sample , #/create , #/g/<payload>)
  types.ts                # GuideData 모델
  i18n.ts                 # 4개국어 화면 라벨
  index.css
  components/
    Landing.tsx           # 랜딩 (KO/EN), 요금제, FAQ, 약관 모달
    SamplePage.tsx        # 낙원하우스 샘플 뷰어 (4개국어)
    Generator.tsx         # 에디터 + 실시간 미리보기 + 공유/QR
    GuideView.tsx         # 게스트가 보는 가이드북 본문
    QrPoster.tsx          # QR 생성 · PNG 다운로드 · 인쇄/PDF
    SharedGuide.tsx       # 공유 링크 열람
    LangSwitch.tsx
  data/
    rules.ts              # 표준 하우스 룰 10종 (4개국어)
    sample.ts             # 낙원하우스 4개국어 샘플
  lib/
    codec.ts              # 인코딩/디코딩/검증
    utils.ts              # 클립보드, className
```

## 데이터는 어디에 저장되나

가이드 객체를 `JSON → LZString.compressToEncodedURIComponent`로 압축해 링크 해시에 넣습니다.
그래서 회원가입도, DB도, 쿠키도 필요 없고 링크를 가진 사람만 내용을 볼 수 있습니다.
링크가 길어지면 QR 밀도가 올라가므로, QR을 쓸 때는 주변 안내 항목을 10개 이내로 유지하는 것을 권장합니다.
작성 중 초안은 `localStorage`(`stayguide:draft:v1`)에만 남고 브라우저 기록을 지우면 사라집니다.

## 다음 단계 (배포)

1. Vercel에서 **Add New → Project → Import Git Repository**로 이 저장소를 선택
2. Framework Preset: **Vite** (Build `npm run build`, Output `dist` 자동 인식)
3. Deploy → `https://<project>.vercel.app` 발급. 해시 라우팅이라 별도 rewrite 설정이 필요 없습니다
4. (선택) 도메인 연결 후 랜딩의 OG 이미지·`index.html` 메타 설명 교체

## 로드맵

- [ ] Pro: 가이드 여러 개 관리, 로고 제거, 사진 갤러리, 직접 입력 문장 자동 번역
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
**와이파이 SSID·비밀번호는 샘플 표시용 예시값**이며 실제 비밀번호가 아닙니다.
