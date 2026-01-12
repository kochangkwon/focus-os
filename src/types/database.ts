// Profile
export type Profile = {
  id: string;
  email: string;
  display_name: string | null;
  avatar_url: string | null;
  terms_accepted_at: string | null;
  privacy_accepted_at: string | null;
  created_at: string;
  updated_at: string;
};

export type ProfileInsert = Omit<Profile, "created_at" | "updated_at">;
export type ProfileUpdate = Partial<Omit<Profile, "id" | "created_at">>;

// Screening Result
export type ScreeningType = "ASRS" | "ADULT_ADHD" | "CHILD_ADHD";

export type ScreeningResult = {
  id: string;
  user_id: string;
  screening_type: ScreeningType;
  answers: Record<string, number | string>;
  total_score: number;
  risk_level: string;
  completed_at: string;
  created_at: string;
  updated_at: string;
};

export type ScreeningResultInsert = Omit<
  ScreeningResult,
  "id" | "created_at" | "updated_at" | "completed_at"
> & {
  completed_at?: string;
};

export type ScreeningResultUpdate = Partial<
  Omit<ScreeningResult, "id" | "user_id" | "created_at">
>;

// Minitest Result
export type MinitestResult = {
  id: string;
  user_id: string;
  test_type: string;
  answers: Record<string, number | string>;
  score: number;
  result_summary: string | null;
  completed_at: string;
  created_at: string;
  updated_at: string;
};

export type MinitestResultInsert = Omit<
  MinitestResult,
  "id" | "created_at" | "updated_at" | "completed_at"
> & {
  completed_at?: string;
};

export type MinitestResultUpdate = Partial<
  Omit<MinitestResult, "id" | "user_id" | "created_at">
>;

// Comment
export type Comment = {
  id: string;
  user_id: string;
  parent_id: string | null;
  content: string;
  category: string;
  is_anonymous: boolean;
  likes_count: number;
  created_at: string;
  updated_at: string;
};

export type CommentInsert = Omit<
  Comment,
  "id" | "created_at" | "updated_at" | "likes_count"
> & {
  likes_count?: number;
};

export type CommentUpdate = Partial<
  Omit<Comment, "id" | "user_id" | "created_at">
>;

// Database Schema
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: ProfileInsert;
        Update: ProfileUpdate;
      };
      screening_results: {
        Row: ScreeningResult;
        Insert: ScreeningResultInsert;
        Update: ScreeningResultUpdate;
      };
      minitest_results: {
        Row: MinitestResult;
        Insert: MinitestResultInsert;
        Update: MinitestResultUpdate;
      };
      comments: {
        Row: Comment;
        Insert: CommentInsert;
        Update: CommentUpdate;
      };
    };
  };
};
