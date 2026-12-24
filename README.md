# 나침반랩 (NachimbanLab)

취준생·직장인과 학생·학부모를 위한 **AI 시대 진로·교육 컨설팅 플랫폼** Next.js (App Router + TypeScript + Tailwind CSS) 웹 프로젝트입니다.

별도의 환경 변수나 백엔드 설정 없이도 `localStorage` 기반 데모 모드로 **즉시 실행 및 배포**할 수 있으며, 추후 Supabase를 연결해 실제 인증·DB·예약 관리로 확장할 수 있습니다.

---

## 주요 페이지 (실제 URL 라우팅)

| 경로 | 설명 |
| --- | --- |
| `/` | 트랙 선택 랜딩 페이지 (취준생·직장인 vs 학생·학부모) |
| `/career` | 취준생·직장인 홈 (딥 슬레이트 + 인디고 테마) |
| `/career/check` | AI·직무 역량 6문항 자가진단 (즉시 무료 결과 + 실행 행동 1가지) |
| `/career/resources` | 직무 자료실 및 2027 유망 직무 탐색 (오픈 / 회원전용 / 구독전용) |
| `/career/resources/[id]` | 자료 상세 가이드 (복사, 마크다운 다운로드, 북마크, 등급 게이팅) |
| `/career/booking` | 3단계 상담 예약(1회 체험 진단 30분 / 대면·온라인) 및 내 예약 관리 |
| `/student` | 학생·학부모 홈 (틸·에메랄드 + 슬레이트 테마) |
| `/student/check` | 학습·진로 점검 6문항 자가진단 |
| `/student/resources` | 자료·진로 탐색 라이브러리 |
| `/student/resources/[id]` | 학생·학부모 자료 상세 가이드 |
| `/student/booking` | 교육·진로 상담 3단계 예약 및 내 예약 관리 |
| `/workspace` | 구독 회원 전용 목표·할 일 체크리스트 워크스페이스 |
| `/auth` | Supabase Auth 대응 로그인·회원가입 UI + 데모 등급 전환기 |

> **정직한 안내**: 본 프로젝트의 컨설턴트 프로필 및 일정은 모두 **샘플(추후 실제 정보로 교체)**로 표기되어 있으며, 과장된 결과 보장이나 임의의 후기·이용자 수 없이 구성되어 있습니다.

---

## 1. 로컬에서 바로 실행하기

환경 변수(`.env`) 없이도 데모 모드로 모든 기능을 테스트할 수 있습니다.

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 을 열어 확인하세요.

- `/auth` 페이지 상단의 **데모 모드 등급 전환기**에서 `비회원 / 무료 회원 / 구독 회원`을 즉시 전환해 자료 등급 게이팅, 예약 관리, 워크스페이스 기능을 바로 테스트할 수 있습니다.

---

## 2. 5분 만에 GitHub → Vercel로 실제 `https://` 배포하기

1. **GitHub 저장소 생성 및 푸시**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: NachimbanLab"
   git branch -M main
   git remote add origin https://github.com/<본인-계정>/nachimbanlab.git
   git push -u origin main
   ```
2. **Vercel 프로젝트 연결**
   - [Vercel](https://vercel.com) 로그인 → **Add New → Project** 클릭
   - 방금 올린 `nachimbanlab` 저장소 선택
   - Framework Preset: **Next.js** (자동 감지됨)
   - 환경 변수(Environment Variables)는 **비워둔 채로** **Deploy** 클릭
3. 약 1~2분 뒤 `https://nachimbanlab-xxxx.vercel.app` 형태의 실제 HTTPS 주소가 발급됩니다.
4. (선택) 나중에 `Settings → Domains`에서 자체 도메인을 연결할 수 있습니다.

---

## 3. 선택 사항: Supabase 연결하기

실제 회원 인증과 데이터베이스를 연동하려면 아래 순서로 설정하세요.

1. [Supabase](https://supabase.com)에서 새 프로젝트를 생성합니다.
2. 대시보드 **SQL Editor**에서 `supabase/migrations/001_init.sql` 내용을 붙여 넣고 실행합니다.
   - 포함 테이블: `profiles`, `subscriptions`, `payments`, `resources`, `diagnostic_results`, `subscriber_goals`, `goal_tasks`, `consulting_slots`, `bookings`
   - RLS(Row Level Security) 정책 및 동일 시간대 중복 예약 방지 제약 포함
3. `.env.example`을 `.env.local`로 복사하고 아래 값을 입력합니다.
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
   SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
   ```
4. Vercel 배포 환경에도 동일하게 `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`를 등록한 뒤 재배포합니다.

---

## 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS, Pretendard 웹폰트
- **Icons**: `lucide-react`
- **Backend Ready**: Supabase SSR/Client 스텁 + SQL 마이그레이션
