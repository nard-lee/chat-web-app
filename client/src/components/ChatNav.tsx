import { useEffect, useState } from "react";
import { Edit, Search } from "react-feather";
import { api } from "../lib/api";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useUserStore";
import { PlusCircle } from "react-feather";
import { socket } from "../lib/socket";

type UserResult = {
    id: string;
    full_name: string;
    avatar: string | null;
};

function ChatNav() {

    const { user } = useAuthStore();
    const { curr_chat } = useChatStore();
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<UserResult[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!curr_chat) return;

        socket.on('user_added', (member) => {
            console.log("md: ", member)
        });

        return () => {
            socket.off('user_added');
        };
    }, [curr_chat]);

    const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setQuery(val);

        if (!val.trim()) return setResults([]);

        setLoading(true);
        try {
            const res = await api.get(`/users/search?q=${val}`);
            setResults(res.data.users);
        } catch {
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    const addUser = async (id: string) => {
        if (!id) return;

        try {
            const res = await api.post('/chat/add-user', { user_id: id, room_id: curr_chat });
            console.log(res);
        } catch (err) {
            console.error("error: ", err);
        }
    }

    return (
        <div className="px-[18px] pb-3 border-b border-white/[0.07] bg-[#13131f]">
            <div className="flex items-center justify-between mb-3">
                <div>
                    <p className="bg-gray-700 rounded-full p-1 pl-3 pr-3 text-gray-200 text-sm">{user?.full_name}</p>
                </div>

                <button
                    className="w-[34px] h-[34px] rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-[#9d97c0] hover:bg-white/10 transition-colors"
                >
                    <Edit size={15} strokeWidth={2.2} />
                </button>
            </div>

            <div className="relative">
                <Search size={14} strokeWidth={2.2} className="absolute left-[10px] top-1/2 -translate-y-1/2 text-[#3d3a55] pointer-events-none" />
                <input
                    type="text"
                    value={query}
                    onChange={handleSearch}
                    placeholder="Search users…"
                    className="w-full pl-8 pr-3 py-2 text-[13px] bg-white/[0.04] border border-white/[0.07] rounded-[10px] text-[#ccc9e8] placeholder-[#3d3a55] outline-none focus:border-violet-500/30"
                />

                {/* Results dropdown */}
                {query && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-[#1a1a2e] border border-white/[0.07] rounded-[10px] overflow-hidden z-50">
                        {loading && (
                            <div className="px-4 py-3 text-[12px] text-[#5c5878]">Searching...</div>
                        )}
                        {!loading && results.length === 0 && (
                            <div className="px-4 py-3 text-[12px] text-[#5c5878]">No users found</div>
                        )}
                        {!loading && results.map((u) => (
                            <div
                                key={u.id}
                                className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/[0.05] cursor-pointer transition-colors"
                            >
                                <div className="w-8 h-8 rounded-full bg-violet-500/20 flex items-center justify-center text-[12px] text-violet-300 flex-shrink-0">
                                    {u.avatar ? <img src={u.avatar} className="w-full h-full rounded-full object-cover" /> : u.full_name[0]}
                                </div>
                                <span className="text-[13px] text-[#ccc9e8] flex-1">{u.full_name}</span>
                                {curr_chat && (
                                    <button onClick={() => addUser(u.id)} className="text-violet-400 hover:text-violet-300 transition-colors">
                                        <PlusCircle size={14} strokeWidth={2.2} />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default ChatNav;