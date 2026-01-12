

1.  **프레임워크 현대화 (Next.js 15 App Router):** 
    *   CRA 대신 Next.js 15를 도입하여 서버 컴포넌트(RSC)를 통한 초기 로딩 속도 향상 및 SEO 최적화를 확보합니다. 
    *   `React Router` 대신 Next.js의 파일 시스템 기반 라우팅을 사용하여 설정 복잡도를 대폭 줄였습니다.
2.  **데이터베이스 및 인프라 전환 (Supabase):** 
    *   Firebase 대신 Supabase(PostgreSQL)를 사용하여 관계형 데이터(유저-검사결과-게시글-댓글)를 더 유연하고 견고하게 관리합니다.
    *   Supabase의 **Auth, Database, Storage**를 통합 활용하여 백엔드 구축 시간을 제로에 가깝게 단축합니다.
3.  **데이터 페칭 및 상태 관리 단순화 (Server Actions):**
    *   별도의 API route나 복잡한 상태 관리 라이브러리(Redux, Context API 등) 없이, Next.js 15의 **Server Actions**를 사용하여 DB에 직접 접근함으로써 코드량을 줄이고 개발 속도를 극대화합니다.
4.  **디렉토리 구조 최적화:** 
    *   Next.js 15의 `app` 디렉토리 구조 내에서 기능별(features) 또는 도메인별로 응집도 있게 배치하여 유지보수성을 높였습니다.
5.  **스타일링 및 UI:**
    *   MVP의 빠른 UI 구현을 위해 `Tailwind CSS`와 `shadcn/ui` 조합을 추천하여 디자인 결정 시간을 단축했습니다.

---

# [개선본] 기술 요구사항 문서 (TRD)

## 1. 기술 요약
- **프로젝트 개요**  
  ADHD 초진 검사, 정보 제공 및 유저 커뮤니티 기능을 포함한 Next.js 기반 행동치료 참여형 서비스
- **핵심 기술 스택**  
  Next.js 15 (App Router) + Supabase (Auth·DB) + Tailwind CSS
- **주요 기술 목표**  
  • **극대화된 TTM(Time To Market):** Server Actions와 Supabase 클라이언트 직접 연동으로 개발 속도 극대화  
  • **최상의 사용자 경험:** 서버 컴포넌트(RSC)를 통한 빠른 FCP 및 SEO 확보  
  • **낮은 운영 비용:** Supabase Free Tier 및 Vercel 배포를 통한 제로 비용 시작
- **주요 가정**  
  • 초기 사용자는 익명 또는 간편 소셜 로그인을 선호함  
  • 복잡한 클라이언트 상태보다 서버 데이터 동기화가 더 중요함

## 2. 기술 스택

| 카테고리 | 기술 / 라이브러리 | 선택 이유 |
| :--- | :--- | :--- |
| **Framework** | **Next.js 15 (App Router)** | 최신 성능 최적화(RSC), 서버 액션, 기본 SEO 내장 |
| **Database** | **Supabase (PostgreSQL)** | 관계형 데이터 모델링, 실시간 구독, SQL 기반 RLS 보안 |
| **Auth** | **Supabase Auth** | 소셜 로그인 및 익명 로그인 간편 통합 |
| **Styling** | **Tailwind CSS + shadcn/ui** | 유틸리티 퍼스트 기반의 빠른 UI 빌드 및 고품질 컴포넌트 |
| **State/Fetching** | **Server Actions** | API 엔드포인트 작성 없이 서버 로직 수행, 복잡도 최소화 |
| **Deployment** | **Vercel** | Next.js 최적화 배포 환경, 자동 CI/CD 및 프리뷰 환경 |

## 3. 시스템 아키텍처 설계

### 상위 구성 요소
- **Next.js App Router (Frontend/BFF):** UI 렌더링 및 서버 측 비즈니스 로직(Server Actions) 수행
- **Supabase Cloud (Backend as a Service):** 
    - **PostgreSQL:** 유저 프로필, 검사 결과, 게시물/댓글 저장
    - **RLS (Row Level Security):** DB 레벨에서의 권한 제어 (내 데이터만 수정 가능 등)
- **Vercel Edge Network:** 글로벌 정적 자산 배포 및 서버리스 함수 실행

### 데이터 흐름 다이어그램
```mermaid
graph LR
    U[사용자 브라우저] -- "Server Actions" --> S[Next.js Server]
    S -- "Service Role/User Auth" --> DB[(Supabase DB)]
    U -- "Client SDK" --> Auth[Supabase Auth]
    U -- "Direct Query (Read)" --> DB
```

### 코드 조직 (Next.js 15 최적화)
```
/src
├── app/                  # 라우트 핸들러 및 페이지 (App Router)
│   ├── (auth)/           # 인증 관련 그룹 (login, signup)
│   ├── screening/        # 검사 폼 및 결과 페이지
│   ├── community/        # 게시판 리스트 및 상세
│   └── info/             # 정보 컨텐츠 (Static)
├── components/           # 공통 UI 컴포넌트 (Shared/UI)
├── lib/                  # Supabase 클라이언트 설정 및 유틸리티
│   ├── supabase/         # server, client, middleware 설정
│   └── utils.ts
├── services/             # 비즈니스 로직 및 Server Actions
│   ├── screening.ts      # 검사 결과 저장/조회 액션
│   └── post.ts           # 게시글 CRUD 액션
└── types/                # Database Type Definitions (Supabase CLI로 생성)
```

## 4. MVP 기능 최소 구현 전략
- **검사 기능:** 폼 제출 시 Server Action을 통해 Supabase에 즉시 저장. 복잡한 클라이언트 상태(Context) 배제.
- **커뮤니티:** `supabase-js`의 실시간 구독(Realtime) 기능을 필요 시에만 도입하여 복잡도 감소. 초기에는 단순 페이지 새로고침/재검증(Revalidate) 방식 채택.
- **보안:** Supabase의 **RLS(Row Level Security)** 정책을 활용하여 백엔드 보안 코드 작성을 최소화.

## 5. 구현 로드맵 및 마일스톤

### Phase 1: MVP 기초 (1주)
- 환경 설정: Next.js 15 + Supabase 프로젝트 연결
- DB 스키마 설계: 유저, 검사결과, 게시글 테이블 생성
- 인증: Google/Kakao 소셜 로그인 연동

### Phase 2: 핵심 기능 구현 (1.5주)
- ADHD 검사: 검사지 폼 UI 및 결과 산출 로직(Server Action)
- 정보 페이지: MDX 또는 정적 페이지 기반 정보 제공
- 커뮤니티: 기본적인 CRUD (Server Actions 활용)

### Phase 3: 안정화 및 배포 (0.5주)
- 성능 최적화: `next/image` 및 캐싱 전략 설정
- 모바일 대응: Tailwind 기반 반응형 웹 최종 점검
- 배포: Vercel 프로덕션 배포 및 도메인 연결

## 6. 위험 평가 및 완화 전략

| 위험 요소 | 영향도 | 완화 전략 |
| :--- | :--- | :--- |
| **데이터 관계 복잡성** | 중간 | Supabase(PostgreSQL)의 FK와 View를 활용하여 정규화 유지 |
| **서버 액션 보안** | 높음 | Zod 라이브러리를 사용한 서버측 입력값 검증 필수 적용 |
| **초기 로딩 속도** | 낮음 | 서버 컴포넌트 적극 활용 및 폰트/이미지 최적화 기능 사용 |
| **민감 정보(심리)** | 높음 | Supabase RLS 정책을 통해 본인 외 데이터 접근 원천 차단 |