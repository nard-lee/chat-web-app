import { useRef, useState } from "react";
import { Send } from "react-feather";
import { api } from "../lib/api";
import { useChatStore } from "../store/useChatStore";

function ChatForm() {

    const { curr_chat } = useChatStore();
    const [message, setMessage] = useState("");
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleSubmit = async () => {
        if (!message.trim()) return;

        await api.post('/chat/send', {
            message,
            room_id: curr_chat
        });

        setMessage("");
        if (textareaRef.current) textareaRef.current.style.height = "auto";
    };

    return (
        <div className="px-4 py-3 border-white/[0.05]">
            <div className="flex items-end gap-2">
                <textarea
                    ref={textareaRef}
                    rows={1}
                    value={message}
                    placeholder="Type a message..."
                    className="flex-1 bg-white/[0.05] text-[#e8e4ff] placeholder-[#5c5878] text-[13.5px] rounded-2xl px-4 py-2.5 resize-none outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all max-h-[120px] overflow-y-auto  [&::-webkit-scrollbar]:hidden"
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSubmit();
                        }
                    }}
                    onInput={(e) => {
                        const el = e.currentTarget;
                        el.style.height = "auto";
                        el.style.height = `${el.scrollHeight}px`;
                    }}
                />
                <button
                    onClick={handleSubmit}
                    className="w-9 h-9 flex-shrink-0 flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 rounded-full transition-colors text-white"
                >
                    <Send size={16} />
                </button>
            </div>
        </div>
    );
}

export default ChatForm;