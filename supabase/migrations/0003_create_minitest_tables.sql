-- 미니 테스트 테이블들 생성

-- 미니 테스트 메타데이터 테이블
CREATE TABLE IF NOT EXISTS public.minitests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  test_type TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT,
  difficulty TEXT NOT NULL DEFAULT 'medium', -- easy, medium, hard
  duration_seconds INTEGER NOT NULL DEFAULT 60,
  category TEXT NOT NULL, -- inattention, hyperactivity, executive_function
  instructions TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- updated_at 트리거
DROP TRIGGER IF EXISTS update_minitests_updated_at ON public.minitests;
CREATE TRIGGER update_minitests_updated_at
  BEFORE UPDATE ON public.minitests
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- 미니 테스트 문항 테이블
CREATE TABLE IF NOT EXISTS public.minitest_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  minitest_id UUID NOT NULL REFERENCES public.minitests(id) ON DELETE CASCADE,
  item_number INTEGER NOT NULL,
  question_text TEXT NOT NULL,
  question_type TEXT NOT NULL DEFAULT 'multiple_choice', -- multiple_choice, input, sequence, timing
  options JSONB, -- 선택지 배열 (예: ["보기1", "보기2", "보기3"])
  correct_answer JSONB NOT NULL, -- 정답 (예: "0", "정답", [1, 2, 3])
  score_value INTEGER NOT NULL DEFAULT 1,
  hint TEXT,
  explanation TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT unique_item_number UNIQUE (minitest_id, item_number)
);

-- updated_at 트리거
DROP TRIGGER IF EXISTS update_minitest_items_updated_at ON public.minitest_items;
CREATE TRIGGER update_minitest_items_updated_at
  BEFORE UPDATE ON public.minitest_items
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- RLS 활성화
ALTER TABLE public.minitests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.minitest_items ENABLE ROW LEVEL SECURITY;

-- RLS 정책: minitests (모든 인증된 사용자가 조회 가능)
CREATE POLICY "Authenticated users can view minitests"
  ON public.minitests
  FOR SELECT
  TO authenticated
  USING (true);

-- RLS 정책: minitest_items (모든 인증된 사용자가 조회 가능)
CREATE POLICY "Authenticated users can view minitest items"
  ON public.minitest_items
  FOR SELECT
  TO authenticated
  USING (true);

-- 인덱스
CREATE INDEX IF NOT EXISTS minitests_test_type_idx ON public.minitests(test_type);
CREATE INDEX IF NOT EXISTS minitests_category_idx ON public.minitests(category);
CREATE INDEX IF NOT EXISTS minitest_items_minitest_id_idx ON public.minitest_items(minitest_id);
CREATE INDEX IF NOT EXISTS minitest_items_item_number_idx ON public.minitest_items(item_number);
