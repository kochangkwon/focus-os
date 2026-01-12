"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type {
  Minitest,
  MinitestInsert,
  MinitestUpdate,
  MinitestItem,
  MinitestItemInsert,
  MinitestItemUpdate,
  MinitestResult,
  MinitestResultInsert,
  MinitestResultUpdate,
} from "@/types/database";

export async function getMinitestResults(): Promise<{
  data: MinitestResult[] | null;
  error: string | null;
}> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { data: null, error: "Unauthorized" };
  }

  const { data, error } = await supabase
    .from("minitest_results")
    .select("*")
    .eq("user_id", user.id)
    .order("completed_at", { ascending: false });

  if (error) {
    return { data: null, error: error.message };
  }

  return { data, error: null };
}

export async function getMinitestResultById(
  id: string
): Promise<{ data: MinitestResult | null; error: string | null }> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { data: null, error: "Unauthorized" };
  }

  const { data, error } = await supabase
    .from("minitest_results")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  return { data, error: null };
}

export async function createMinitestResult(
  input: Omit<MinitestResultInsert, "user_id">
): Promise<{ data: MinitestResult | null; error: string | null }> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { data: null, error: "Unauthorized" };
  }

  const { data, error } = await supabase
    .from("minitest_results")
    .insert({ ...input, user_id: user.id })
    .select()
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  revalidatePath("/minitest");
  return { data, error: null };
}

export async function updateMinitestResult(
  id: string,
  input: MinitestResultUpdate
): Promise<{ data: MinitestResult | null; error: string | null }> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { data: null, error: "Unauthorized" };
  }

  const { data, error } = await supabase
    .from("minitest_results")
    .update(input)
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  revalidatePath("/minitest");
  return { data, error: null };
}

export async function deleteMinitestResult(
  id: string
): Promise<{ error: string | null }> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Unauthorized" };
  }

  const { error } = await supabase
    .from("minitest_results")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/minitest");
  return { error: null };
}

// Minitest관련 Server Actions

export async function getAllMinitests(): Promise<{
  data: Minitest[] | null;
  error: string | null;
}> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("minitests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return { data: null, error: error.message };
  }

  return { data, error: null };
}

export async function getMinitestById(
  id: string
): Promise<{ data: Minitest | null; error: string | null }> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("minitests")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  return { data, error: null };
}

export async function getMinitestByType(
  testType: string
): Promise<{ data: Minitest | null; error: string | null }> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("minitests")
    .select("*")
    .eq("test_type", testType)
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  return { data, error: null };
}

// Minitest Items

export async function getMinitestItems(
  minitestId: string
): Promise<{ data: MinitestItem[] | null; error: string | null }> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("minitest_items")
    .select("*")
    .eq("minitest_id", minitestId)
    .order("item_number", { ascending: true });

  if (error) {
    return { data: null, error: error.message };
  }

  return { data, error: null };
}

export async function getMinitestItemsByType(
  testType: string
): Promise<{ data: MinitestItem[] | null; error: string | null }> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("minitest_items")
    .select(
      `
      *,
      minitest:minitests(id, test_type)
    `
    )
    .eq("minitest.test_type", testType)
    .order("item_number", { ascending: true });

  if (error) {
    return { data: null, error: error.message };
  }

  return { data, error: null };
}
