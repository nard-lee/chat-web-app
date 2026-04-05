import { api } from "../lib/api";
import { useChatStore, type ChatThreadType } from "../store/useChatStore";
import { useMessageStore, type ChatMessageType } from "../store/useMessageStore";

export const fetchThreads = async () => {

    const { setThreads, setLoading, setError } = useChatStore.getState();

    setLoading(true);
    setError(null);
    try {
        const res = await api.get<ChatThreadType[]>(`/chat/thread`);
        console.log(res.data[0].messages)
        setThreads(res.data.map((t: ChatThreadType) => ({
            ...t,
            lastMessage: t.messages ?? null
        })));
    } catch (err) {
        setError("Failed to fetch chat threads");
        console.error("error: ", err);
    } finally {
        setLoading(false);
    }
};

export const fetchMessages = async () => {
    const { curr_chat } = useChatStore.getState();
    const { setMessages, setLoading } = useMessageStore.getState();

    if (!curr_chat) return;
    setLoading(true);

    try {
        const res = await api.get<ChatMessageType[]>(`/chat/messages/${curr_chat}`);
        setMessages(res.data);
    } catch (err) {
        console.error("error: ", err);
    } finally {
        setLoading(false);
    }
};