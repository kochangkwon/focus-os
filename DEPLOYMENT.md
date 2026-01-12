# 배포 및 도메인 연결 가이드

## 📋 개요

이 문서는 Focus OS 프로젝트를 Vercel에 배포하고 커스텀 도메인을 연결하는 단계별 가이드입니다.

---

## 1️⃣ Vercel 배포 설정

### 1.1 프로젝트 생성 및 연결

```bash
# GitHub에서 프로젝트가 푸시되면 자동으로 감지됩니다
# Vercel 대시보드: https://vercel.com/dashboard

# 또는 Vercel CLI를 사용하여 수동 배포
npm i -g vercel
vercel
```

### 1.2 환경 변수 설정

Vercel 프로젝트 설정 → Settings → Environment Variables에서 다음 변수들을 추가합니다:

```env
NEXT_PUBLIC_SUPABASE_URL=https://[project-id].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

**중요**: `NEXT_PUBLIC_` 접두사가 붙은 변수는 클라이언트 사이드에서 접근 가능합니다.

### 1.3 빌드 설정 확인

Vercel은 `vercel.json` 파일에서 다음을 자동으로 인식합니다:

- Build Command: `npm run build`
- Output Directory: `.next`
- Install Command: `npm install`

---

## 2️⃣ 도메인 연결 (adht.com 기준)

### 2.1 Vercel에서 도메인 추가

1. Vercel Dashboard → Project Settings → Domains
2. "Add Domain" 클릭
3. 도메인 입력: `adht.com`
4. 도메인 소유 인증

### 2.2 DNS 레코드 설정

도메인 호스팅 서비스(GoDaddy, Route53, Namecheap 등)의 DNS 설정에서:

#### 2.2.1 Vercel 기본 설정 (권장)

Vercel이 제공하는 네임서버 사용:

```
ns1.vercel-dns.com
ns2.vercel-dns.com
```

또는 CNAME 레코드 설정:

```
CNAME 레코드:
Host: @ (또는 도메인명)
Value: cname.vercel-dns.com
```

#### 2.2.2 A 레코드 설정 (고급)

Vercel IP 주소:

```
A 레코드:
Host: @
Value: 76.76.19.165

또는 IPv6 (AAAA 레코드):
Host: @
Value: 2604:4e4:8b4:5900::1005
```

### 2.3 WWW 서브도메인 설정

```
CNAME 레코드:
Host: www
Value: cname.vercel-dns.com
```

또는 Vercel 자동 리다이렉트 활용:
- `www.adht.com` → `adht.com`로 자동 리다이렉트

---

## 3️⃣ SSL/TLS 인증서 (HTTPS)

### 3.1 자동 갱신

Vercel은 Let's Encrypt를 통해 **자동으로 SSL 인증서 발급 및 갱신**합니다.

- 도메인 연결 후 약 24시간 내에 인증서 발급
- 90일 자동 갱신 (사용자가 별도 조치 불필요)

### 3.2 HSTS 설정

`vercel.json`에 HSTS 헤더 추가:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Strict-Transport-Security",
          "value": "max-age=31536000; includeSubDomains; preload"
        }
      ]
    }
  ]
}
```

---

## 4️⃣ GitHub Actions CI/CD 파이프라인

### 4.1 GitHub Secrets 설정

GitHub 레포지토리 → Settings → Secrets and Variables → Actions에서:

```
VERCEL_TOKEN      # Vercel 토큰 (Account Settings에서 발급)
VERCEL_ORG_ID     # Vercel Organization ID
VERCEL_PROJECT_ID # Vercel Project ID
```

### 4.2 토큰 발급 방법

1. Vercel 계정 → Settings → Tokens
2. "Create Token" 클릭
3. Scope: Full Account 선택
4. GitHub에 복사하여 저장

### 4.3 파이프라인 동작

- `main` 브랜치 푸시 → 프로덕션 배포
- `develop` 브랜치 푸시 → 프리뷰 배포
- PR 생성 → 자동 테스트 및 린트

---

## 5️⃣ 배포 후 확인 사항

### 5.1 성능 최적화 확인

```bash
# 로컬에서 프로덕션 빌드 테스트
npm run build
npm start
```

### 5.2 보안 헤더 확인

```bash
# 배포된 사이트의 헤더 확인
curl -I https://adht.com

# 응답 예:
# X-Content-Type-Options: nosniff
# X-Frame-Options: SAMEORIGIN
# X-XSS-Protection: 1; mode=block
```

### 5.3 SEO 확인

- robots.txt: `/robots.txt` 설정 (필요시)
- sitemap.xml: `/app/sitemap.ts` 생성 권장
- Open Graph 메타태그: `/app/layout.tsx` 확인

### 5.4 모니터링

Vercel Analytics:
- Dashboard → Analytics 탭
- 실시간 사용자 수, 성능 메트릭 모니터링

---

## 6️⃣ 트러블슈팅

### 6.1 도메인 연결 안 될 때

```bash
# DNS 전파 확인
nslookup adht.com
# 또는
dig adht.com
```

**해결책**:
1. DNS 전파 완료 대기 (최대 48시간)
2. 호스팅 서비스 DNS 캐시 초기화
3. Vercel 대시보드에서 "Refresh" 버튼 클릭

### 6.2 HTTPS 인증서 발급 안 될 때

1. DNS 설정이 올바른지 확인
2. 도메인 소유권 인증 재시도
3. Vercel 지원팀에 문의

### 6.3 빌드 실패

```bash
# 로컬에서 빌드 테스트
npm run build
npm run lint

# 에러 메시지 확인
# GitHub Actions 로그 확인
```

---

## 7️⃣ 환경별 배포

### 프리뷰 (Preview)
- `develop` 브랜치 푸시
- 자동 URL: `focus-os-develop.vercel.app`
- PR별 고유 URL 생성

### 스테이징 (Staging)
- 별도 Vercel 프로젝트 생성 (선택사항)
- 스테이징용 도메인: `staging.adht.com`

### 프로덕션 (Production)
- `main` 브랜치 푸시
- 도메인: `adht.com`
- HTTPS 자동 활성화

---

## 📞 참고 링크

- [Vercel 공식 문서](https://vercel.com/docs)
- [Next.js 배포 가이드](https://nextjs.org/docs/deployment)
- [Let's Encrypt](https://letsencrypt.org/)
- [DNS 설정 가이드](https://vercel.com/docs/concepts/projects/domains/add-a-domain)
