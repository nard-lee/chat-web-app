import { useEffect, useRef } from "react";
import { useChatStore } from "../store/useChatStore";
import { ArrowLeft, AlignJustify } from "react-feather";
import { useMessageStore } from "../store/useMessageStore";
import { useAuthStore } from "../store/useUserStore";
import ChatForm from "./ChatForm";
import ChatBubble from "./ChatBubble";
import { fetchMessages } from "../actions/chat.actions";
import { socket } from "../lib/socket";

function ChatMessage() {
    const bottomRef = useRef<HTMLDivElement>(null);

    const { curr_chat, threads, setCurrChat } = useChatStore();
    const thread = threads.find((t) => t.id === curr_chat);
    const { loading, messages } = useMessageStore();
    const { user } = useAuthStore();

    useEffect(() => {
        if (!curr_chat) return;
        fetchMessages();
        useMessageStore.getState().setMessages([]);

        const joinRoom = () => {
            socket.emit('join_room', curr_chat);
        };

        if (socket.connected) {
            joinRoom();
        } else {
            socket.on('connect', joinRoom);
        }

        socket.on('new_message', (message) => {
            console.log("is_triggered")
            useMessageStore.getState().addMessage(message);
        });

        return () => {
            socket.emit('leave_room', curr_chat);
            socket.off('new_message');
            socket.off('connect', joinRoom);
        };
    }, [curr_chat]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const formatTime = (date: string) => {
        return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="absolute inset-0 flex flex-col">

            <div className="flex items-center justify-between px-4 py-3 border-white/[0.05]">
                <button
                    onClick={() => setCurrChat(null)}
                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/[0.05] transition-colors text-[#5c5878] hover:text-[#e8e4ff]"
                >
                    <ArrowLeft size={18} />
                </button>

                <div className="flex flex-col items-center">
                    <span className="text-[14px] font-medium text-[#e8e4ff]">{thread?.name ?? "Chat"}</span>
                    <span className="text-[11px] text-[#5c5878]">
                        {thread?.members?.length ?? 0} members
                    </span>
                </div>

                <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/[0.05] transition-colors text-[#5c5878] hover:text-[#e8e4ff]">
                    <AlignJustify size={18} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3 scrollbar-none [&::-webkit-scrollbar]:hidden">
                {loading && messages.length === 0 ? (
                    <div className="flex-1 flex items-center justify-center">
                        <span className="text-[#5c5878] text-sm">Loading messages...</span>
                    </div>
                ) : !loading && messages.length === 0 ? (
                    <div className="flex-1 flex items-center justify-center">
                        <span className="text-[#5c5878] text-sm">No messages yet</span>
                    </div>
                ) : (
                    messages.map((msg) => (
                        <ChatBubble
                            key={msg.id}
                            body={msg.body}
                            isMine={msg.sender.id === user?.id}
                            time={formatTime(msg.createdAt)}
                        />
                    ))
                )}
                <div ref={bottomRef} />
            </div>
            <ChatForm />
        </div>
    );
}

export default ChatMessage;