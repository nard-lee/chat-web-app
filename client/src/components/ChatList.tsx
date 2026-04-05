import { useEffect } from "react";
import { fetchThreads } from "../actions/chat.actions";
import { useChatStore } from "../store/useChatStore";

const AVATAR_COLORS = [
    "bg-indigo-500",
    "bg-cyan-600",
    "bg-emerald-600",
    "bg-amber-600",
    "bg-rose-600",
    "bg-violet-600",
];

function getInitials(name: string): string {
    return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}

function getColor(index: number): string {
    return AVATAR_COLORS[index % AVATAR_COLORS.length];
}

function ChatList() {

    const { threads, loading, setCurrChat, curr_chat } = useChatStore();

    useEffect(() => {
        fetchThreads();
    }, []);

    if (loading) return (
        <div className="flex-1 flex pt-2 items-center justify-center">
            <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        </div>
    );

    return (
        <div className="flex-1 overflow-y-auto">
            {threads && threads.map((chat, index) => {
                return (
                    <div
                        key={chat.id}
                        onClick={() => setCurrChat(chat.id)}
                        className={`flex items-center gap-3 px-[18px] py-[11px] border-white/[0.05] hover:bg-white/[0.03] cursor-pointer transition-colors ${curr_chat === chat.id ? "bg-white/[0.05]" : ""}`}
                    >
                        <div className="relative flex-shrink-0 w-11 h-11">
                            {chat.avatar ? (
                                <img src={chat.avatar} alt={chat.name} className="w-11 h-11 rounded-full object-cover" />
                            ) : chat.members?.length > 1 ? (

                                <div className="relative w-11 h-11">
                                    {chat.members.slice(0, 3).map((m, i) => (
                                        <div
                                            key={m.user.id}
                                            className={`absolute w-7 h-7 rounded-full border-2 border-[#13131f] flex items-center justify-center text-white text-[10px] font-medium ${getColor(i)}
                        ${i === 0 ? "top-0 left-0 z-30" : i === 1 ? "bottom-0 right-0 z-20" : "top-0 right-0 z-10"}`}
                                        >
                                            {m.user.avatar
                                                ? <img src={m.user.avatar} className="w-full h-full rounded-full object-cover" />
                                                : getInitials(m.user.full_name)
                                            }
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className={`w-11 h-11 rounded-full ${getColor(index)} flex items-center justify-center text-white text-[13px] font-medium`}>
                                    {getInitials(chat.name)}
                                </div>
                            )}
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center mb-[2px]">
                                <span className="text-[14px] font-medium text-[#e8e4ff]">
                                    {chat.name}
                                </span>
                                <span className="text-[11px] text-[#3d3a55]">9:41 AM</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-[12.5px] text-[#5c5878] truncate max-w-[195px]">
                                    {chat.messages
                                        ? `${chat.messages[0]?.sender.full_name}: ${chat.messages[0]?.body}`
                                        : "No messages yet"
                                    }
                                </span>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default ChatList;