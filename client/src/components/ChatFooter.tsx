import { MessageCircle, Users, LogOut } from "react-feather";
import { logout } from "../actions/auth.actions";

function ChatFooter() {
    return (
        <div className="border-t border-white/[0.07] px-5 pt-2.5 pb-6 flex justify-around bg-[#13131f]">
            <button className="flex flex-col items-center gap-1 text-[#7c6fff]">
                <MessageCircle size={20} strokeWidth={1.8} />
                <span className="text-[11px] font-medium">Chats</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-[#3d3a55] hover:text-[#6058a0] transition-colors">
                <Users size={20} strokeWidth={1.8} />
                <span className="text-[11px]">Groups</span>
            </button>
            <button onClick={logout} className="flex flex-col items-center gap-1 text-[#3d3a55] hover:text-red-400 transition-colors">
                <LogOut size={20} strokeWidth={1.8} />
                <span className="text-[11px]">Logout</span>
            </button>
        </div>
    );
}

export default ChatFooter;