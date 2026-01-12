# 배포 전 체크리스트

배포 전에 다음 사항들을 확인하세요.

## 📝 코드 검증

- [ ] `npm run lint` 실행 및 모든 린팅 경고 해결
- [ ] `npm run build` 빌드 성공 확인
- [ ] `npm start` 프로덕션 빌드 로컬 테스트 완료
- [ ] 환경 변수 설정 (.env.local 확인)
- [ ] 불필요한 콘솔 로그 제거
- [ ] 개인정보 또는 시크릿 키 포함 확인

## 🔐 보안 확인

- [ ] Supabase RLS 정책 활성화 확인
  - `screening_results` 테이블 RLS 체크
  - `minitest_results` 테이블 RLS 체크
  - `minitests`, `minitest_items` 테이블 RLS 체크

- [ ] 환경 변수 보안
  - [ ] `NEXT_PUBLIC_` 접두사가 있는 변수만 노출
  - [ ] Service Role Key는 서버 액션에서만 사용
  - [ ] `.env.local`은 Git에 커밋되지 않음 (.gitignore 확인)

- [ ] API 보안
  - [ ] CORS 설정 확인 (필요시)
  - [ ] Rate limiting 고려
  - [ ] 입력값 검증 (Zod schema)

## 📊 성능 확인

- [ ] 이미지 최적화 확인
  - [ ] NextImage 사용 (src/components/ui)
  - [ ] 원격 이미지 크기 제한
  - [ ] WebP 포맷 지원

- [ ] 번들 크기 확인
```bash
npm install -g next-bundle-analyzer
ANALYZE=true npm run build
```

- [ ] 핵심 Web Vitals
  - [ ] LCP (Largest Contentful Paint) < 2.5s
  - [ ] FID (First Input Delay) < 100ms
  - [ ] CLS (Cumulative Layout Shift) < 0.1

## 🗄️ 데이터베이스 확인

- [ ] Supabase 마이그레이션 완료
  - [ ] `0001_create_profiles_table.sql`
  - [ ] `0002_create_screening_tables.sql`
  - [ ] `0003_create_minitest_tables.sql`

- [ ] 데이터베이스 백업 생성
```bash
# Supabase Dashboard → Backups 확인
```

- [ ] 샘플 데이터 (없으면 스킵)
  - [ ] 테스트 계정 생성
  - [ ] 샘플 검사 결과 추가

## 🧪 기능 테스트

### 인증 플로우
- [ ] 회원가입 정상 동작
- [ ] 이메일 인증 정상 동작
- [ ] 로그인 정상 동작
- [ ] 로그아웃 정상 동작
- [ ] 비밀번호 재설정 정상 동작

### 검사 기능
- [ ] 랜딩 페이지 로드
- [ ] 검사 페이지 로드
- [ ] 모든 10개 문항 진행 가능
- [ ] 결과 페이지 표시
- [ ] 차트 시각화 정상 동작
- [ ] 행동치료 팁 표시
- [ ] 데이터베이스 저장 확인

### 반응형 디자인
- [ ] 모바일 (320px) 테스트
- [ ] 태블릿 (768px) 테스트
- [ ] 데스크톱 (1024px) 테스트

### 브라우저 호환성
- [ ] Chrome 최신 버전
- [ ] Firefox 최신 버전
- [ ] Safari 최신 버전
- [ ] Edge 최신 버전

## 🚀 배포 준비

### Vercel 설정
- [ ] Vercel 계정 생성 (https://vercel.com)
- [ ] GitHub 레포지토리 연결
- [ ] Vercel 환경 변수 설정
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`

### GitHub Actions 설정
- [ ] GitHub Secrets 설정
  - [ ] `VERCEL_TOKEN`
  - [ ] `VERCEL_ORG_ID`
  - [ ] `VERCEL_PROJECT_ID`

### 도메인 설정
- [ ] 도메인 등록 (adht.com)
- [ ] Vercel에 도메인 추가
- [ ] DNS 레코드 설정 (네임서버 또는 CNAME)
- [ ] DNS 전파 확인 (최대 48시간)
- [ ] HTTPS 인증서 발급 확인

## 📱 프로덕션 배포

### 배포 전 최종 확인
- [ ] `main` 브랜치 최신 상태 확인
- [ ] 모든 테스트 통과
- [ ] 커밋 메시지 정리

### 배포 실행
```bash
# GitHub에 푸시
git add .
git commit -m "feat: prepare for production deployment"
git push origin main

# Vercel이 자동으로 배포 시작
# Vercel Dashboard에서 배포 상태 모니터링
```

### 배포 후 확인
- [ ] 프로덕션 사이트 접속 가능 (https://adht.com)
- [ ] 모든 기능 정상 동작
- [ ] 환경 변수 정상 로드
- [ ] 에러 로그 확인 (Vercel Logs)
- [ ] 보안 헤더 확인

```bash
# HTTPS 및 헤더 확인
curl -I https://adht.com
```

## 📊 모니터링 설정

- [ ] Vercel Analytics 활성화
  - [ ] Dashboard → Analytics 탭
  - [ ] Core Web Vitals 모니터링

- [ ] Supabase 모니터링
  - [ ] Logs 탭에서 에러 확인
  - [ ] Database 사용량 모니터링

- [ ] 에러 추적 (선택사항)
  - [ ] Sentry 통합 (https://sentry.io)
  - [ ] 슬랙 알림 설정

## 🔄 배포 후 운영

### 정기 확인 사항
- 주간: 에러 로그 확인
- 월간: 성능 메트릭 검토
- 월간: 보안 업데이트 확인

### 백업 및 복구 계획
- [ ] 주간 Supabase 백업 (자동)
- [ ] 긴급 복구 절차 문서화

---

## 📞 도움말

- [Vercel 배포 가이드](https://vercel.com/docs)
- [DEPLOYMENT.md](./DEPLOYMENT.md) 상세 가이드
- [Supabase 문서](https://supabase.com/docs)
- [Next.js 배포](https://nextjs.org/docs/deployment)

---

**마지막 확인**: 모든 항목에 체크 표시가 되었나요? 그렇다면 배포 준비 완료입니다! 🚀
