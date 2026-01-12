-- ADHD 검사 결과 테이블들 생성

-- 검사 유형 ENUM
DO $$ BEGIN
  CREATE TYPE screening_type AS ENUM ('ASRS', 'ADULT_ADHD', 'CHILD_ADHD');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- 검사 결과 테이블 (초진 검사)
CREATE TABLE IF NOT EXISTS public.screening_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  screening_type screening_type NOT NULL DEFAULT 'ASRS',
  answers JSONB NOT NULL,
  total_score INTEGER NOT NULL,
  risk_level TEXT NOT NULL,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- updated_at 트리거
DROP TRIGGER IF EXISTS update_screening_results_updated_at ON public.screening_results;
CREATE TRIGGER update_screening_results_updated_at
  BEFORE UPDATE ON public.screening_results
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- RLS 활성화
ALTER TABLE public.screening_results ENABLE ROW LEVEL SECURITY;

-- RLS 정책
CREATE POLICY "Users can view own screening results"
  ON public.screening_results
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own screening results"
  ON public.screening_results
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own screening results"
  ON public.screening_results
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own screening results"
  ON public.screening_results
  FOR DELETE
  USING (auth.uid() = user_id);

-- 인덱스
CREATE INDEX IF NOT EXISTS screening_results_user_id_idx ON public.screening_results(user_id);
CREATE INDEX IF NOT EXISTS screening_results_completed_at_idx ON public.screening_results(completed_at DESC);


-- 미니 테스트 결과 테이블 (간단한 자가진단)
CREATE TABLE IF NOT EXISTS public.minitest_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  test_type TEXT NOT NULL,
  answers JSONB NOT NULL,
  score INTEGER NOT NULL,
  result_summary TEXT,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- updated_at 트리거
DROP TRIGGER IF EXISTS update_minitest_results_updated_at ON public.minitest_results;
CREATE TRIGGER update_minitest_results_updated_at
  BEFORE UPDATE ON public.minitest_results
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- RLS 활성화
ALTER TABLE public.minitest_results ENABLE ROW LEVEL SECURITY;

-- RLS 정책
CREATE POLICY "Users can view own minitest results"
  ON public.minitest_results
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own minitest results"
  ON public.minitest_results
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own minitest results"
  ON public.minitest_results
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own minitest results"
  ON public.minitest_results
  FOR DELETE
  USING (auth.uid() = user_id);

-- 인덱스
CREATE INDEX IF NOT EXISTS minitest_results_user_id_idx ON public.minitest_results(user_id);
CREATE INDEX IF NOT EXISTS minitest_results_test_type_idx ON public.minitest_results(test_type);


-- 커뮤니티 댓글/경험 공유 테이블
CREATE TABLE IF NOT EXISTS public.comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES public.comments(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'general',
  is_anonymous BOOLEAN NOT NULL DEFAULT false,
  likes_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- updated_at 트리거
DROP TRIGGER IF EXISTS update_comments_updated_at ON public.comments;
CREATE TRIGGER update_comments_updated_at
  BEFORE UPDATE ON public.comments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- RLS 활성화
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

-- RLS 정책: 모든 인증된 사용자가 댓글 조회 가능
CREATE POLICY "Authenticated users can view comments"
  ON public.comments
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own comments"
  ON public.comments
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own comments"
  ON public.comments
  FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own comments"
  ON public.comments
  FOR DELETE
  USING (auth.uid() = user_id);

-- 인덱스
CREATE INDEX IF NOT EXISTS comments_user_id_idx ON public.comments(user_id);
CREATE INDEX IF NOT EXISTS comments_parent_id_idx ON public.comments(parent_id);
CREATE INDEX IF NOT EXISTS comments_category_idx ON public.comments(category);
CREATE INDEX IF NOT EXISTS comments_created_at_idx ON public.comments(created_at DESC);
