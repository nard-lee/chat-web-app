import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useChatStore } from "./useChatStore";

type SenderType = {
    id: string;
    avatar: string | null;
    full_name: string;
};

export type ChatMessageType = {
    id: string;
    body: string;
    type: string;
    createdAt: string;
    sender: SenderType;
};

type MessageStore = {
    loading: boolean,
    messages: ChatMessageType[];
    error: string | null;
    setLoading: (loading: boolean) => void;
    setMessages: (messages: ChatMessageType[]) => void;
    addMessage: (message: ChatMessageType) => void;
    setError: (error: string | null) => void;
};

export const useMessageStore = create<MessageStore>()(
    persist(
        (set) => ({
            messages: [],
            loading: false,
            error: null,
            setLoading: (loading) => set({ loading }),
            setMessages: (messages) => set({ messages }),
            addMessage: (message: ChatMessageType) => set((state) => ({
                messages: [...state.messages, message]
            })),
            setError: (error) => set({ error }),
        }),
        {
            name: `message-store-${useChatStore.getState().curr_chat}`,
            partialize: (state) => ({ 
                messages: state.messages.slice(-50)
            }),
        }
    )
);