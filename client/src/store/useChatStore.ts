import { create } from "zustand";
import { persist } from "zustand/middleware";

type UserType = {
  id: string;
  avatar: string | null;
  full_name: string;
};

type MemberType = {
  role: string;
  user: UserType;
};

type LastMessageType = {
  id: string;
  body: string;
  createdAt: string;
  sender: {
    full_name: string;
  };
} | null;


export type ChatThreadType = {
  id: string;
  name: string;
  type: string;
  avatar: string | null;
  members: MemberType[];
  messages: LastMessageType[];
};

type ChatStore = {
  curr_chat: string | null;
  threads: ChatThreadType[];
  loading: boolean;
  error: string | null;
  setCurrChat: (id: string | null) => void;
  setThreads: (threads: ChatThreadType[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
};

export const useChatStore = create<ChatStore>()(
  persist(
    (set) => ({
      curr_chat: null,
      threads: [],
      loading: false,
      error: null,
      setCurrChat: (id) => set({ curr_chat: id }),
      setThreads: (threads) => set({ threads }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
    }),
    {
      name: "chat-store",
      partialize: (state) => ({
        curr_chat: state.curr_chat,
        threads: state.threads.slice(-50)
      }),
    }
  )
);