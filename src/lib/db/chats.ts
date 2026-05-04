import type { SupabaseClient } from "@supabase/supabase-js";
import type { ChatMessage, ChatRole } from "@/src/types/chat";
import type { Citation } from "@/src/types/paper";

type ChatMessageRow = {
  id: string;
  paper_id: string;
  role: ChatRole;
  content: string;
  citations: Citation[];
  created_at: string;
  updated_at: string;
};

function toChatMessage(row: ChatMessageRow): ChatMessage {
  return {
    id: row.id,
    paperId: row.paper_id,
    role: row.role,
    content: row.content,
    citations: row.citations ?? [],
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function toChatMessageRow(message: ChatMessage) {
  return {
    id: message.id,
    paper_id: message.paperId,
    role: message.role,
    content: message.content,
    citations: message.citations,
    created_at: message.createdAt,
    updated_at: message.updatedAt
  };
}

export async function getPaperChatMessages(supabase: SupabaseClient, paperId: string) {
  const { data, error } = await supabase
    .from("chat_messages")
    .select("*")
    .eq("paper_id", paperId)
    .order("created_at", { ascending: true })
    .returns<ChatMessageRow[]>();

  if (error) {
    throw new Error(`Failed to fetch chat messages: ${error.message}`);
  }

  return (data ?? []).map(toChatMessage);
}

export async function appendChatMessages(supabase: SupabaseClient, messages: ChatMessage[]) {
  if (messages.length === 0) return [];

  const { data, error } = await supabase
    .from("chat_messages")
    .insert(messages.map(toChatMessageRow))
    .select("*")
    .returns<ChatMessageRow[]>();

  if (error) {
    throw new Error(`Failed to append chat messages: ${error.message}`);
  }

  return (data ?? []).map(toChatMessage);
}
