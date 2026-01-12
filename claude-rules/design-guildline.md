
1. 디자인 철학 (Design Principles)
1.1 카카오톡 기반 친숙성
* 이미 학습된 UI 패턴을 활용 → 인지 부하 최소화
* 좌→우, 상→하 흐름이 명확한 레이아웃
* “대화하듯 진행되는 UI” (Form이 아니라 Conversation)
1.2 ADHD 친화 UX 핵심 원칙
원칙	적용 전략
인지 부하 최소화	한 화면 = 한 작업
시각적 안정감	저채도 컬러 + 명확한 대비
즉각적 피드백	모든 액션에 반응 제공
예측 가능성	버튼 위치, 컬러, 동작 고정
산만함 제거	불필요한 장식 제거
2. 컬러 시스템 (Tailwind Tokens)
카카오톡 계열 + ADHD 안정 색상
// tailwind.config.js
theme: {
  extend: {
    colors: {
      primary: {
        DEFAULT: '#FEE500', // Kakao Yellow
        hover: '#FADA0A',
        muted: '#FFF7CC'
      },
      background: {
        DEFAULT: '#FAFAFA',
        soft: '#F3F4F6'
      },
      text: {
        primary: '#1F2937', // gray-800
        secondary: '#6B7280', // gray-500
        muted: '#9CA3AF' // gray-400
      },
      border: {
        DEFAULT: '#E5E7EB'
      },
      success: '#22C55E',
      warning: '#F59E0B',
      danger: '#EF4444'
    }
  }
}
컬러 사용 가이드
* Primary(노랑): 주요 CTA 1개만 사용
* 경고/위험색: ADHD 사용자에게 과도한 자극 → 최소화
* 배경은 항상 background.soft 또는 background.DEFAULT

3. 타이포그래피 시스템
읽기 쉬움 + 인지 부담 감소
<body class="font-sans text-text-primary">
fontSize: {
  xs: ['0.75rem', '1.1'],
  sm: ['0.875rem', '1.4'],
  base: ['1rem', '1.6'],
  lg: ['1.125rem', '1.7'],
  xl: ['1.25rem', '1.75'],
  '2xl': ['1.5rem', '1.8']
}
규칙
* 본문 최소 text-base
* 버튼 텍스트 text-lg
* 한 화면에 폰트 크기 최대 3종

4. 레이아웃 & 간격 (Spacing Tokens)
“숨 쉴 수 있는 UI”
spacing: {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem'
}
레이아웃 원칙
* 카드 간 간격 최소 gap-4
* 화면 가장자리 px-4 py-6
* 요소 밀집 금지 (정보 압축 ❌)

5. 컴포넌트 가이드
5.1 카카오톡 스타일 말풍선 카드
<div class="max-w-sm bg-white rounded-2xl px-4 py-3 shadow-sm border border-border">
  <p class="text-base">오늘 어떤 검사를 진행할까요?</p>
</div>
* 둥근 모서리: rounded-2xl
* 그림자 최소: shadow-sm

5.2 ADHD 친화 버튼
<button class="w-full bg-primary text-black text-lg py-3 rounded-xl font-semibold
hover:bg-primary-hover transition">
  검사 시작하기
</button>
규칙
* 화면당 Primary 버튼 1개
* 항상 화면 하단 고정 가능

5.3 선택형 카드 (주의 분산 방지)
<div class="flex flex-col gap-3">
  <button class="bg-white border border-border rounded-xl px-4 py-4 text-left hover:border-primary">
    집중이 잘 안 됨
  </button>
</div>
* 체크박스 대신 카드 전체 클릭
* 터치 영역 크게 (py-4 이상)

6. 인터랙션 & 애니메이션
느리고 예측 가능한 움직임
<div class="transition-all duration-200 ease-out">
규칙
* duration-200 이상
* 튀는 애니메이션 ❌
* 마이크로 인터랙션만 사용

7. ADHD 전용 UX 패턴
7.1 진행 상태 시각화
<div class="text-sm text-text-muted mb-2">
  3 / 12 단계
</div>
* 항상 현재 위치 명시
* 퍼센트보다 단계 수 권장

7.2 한 화면 = 한 질문
* 스크롤 최소화
* 이전/다음 버튼 명확히 분리
* 자동 진행 ❌ (통제감 유지)

8. 접근성 & 가독성
* 대비비율 WCAG AA 이상
* 포커스 스타일 명확히
focus:outline-none focus:ring-2 focus:ring-primary

9. 전체 UI 톤 요약
항목	방향
감정	안정적, 부드러움
정보량	적고 명확
컬러	노랑 포인트 + 회색 기반
인터랙션	느리고 예측 가능
구조	대화형, 단계형
10. 한 줄 요약
“카카오톡처럼 익숙하지만, ADHD 사용자를 위해 더 느리고, 더 단순하고, 더 친절한 UI”

