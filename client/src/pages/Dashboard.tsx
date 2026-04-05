import ChatList from "../components/ChatList";
import ChatNav from "../components/ChatNav";
import ChatFooter from "../components/ChatFooter";
import { useChatStore } from "../store/useChatStore";
import ChatMessage from "../components/ChatMessage";

function Dashboard() {

    const { curr_chat } = useChatStore();

    return (
        <div className="min-h-screen bg-[#0e0e18] flex items-center justify-center">
            <div className="relative">
                <div
                    className="relative w-[375px] rounded-[52px] p-[3px]"
                    style={{
                        background: "linear-gradient(145deg, #2a2a3d, #0a0a14)",
                        boxShadow: `
                    0 50px 120px rgba(0,0,0,0.8),
                    0 20px 40px rgba(0,0,0,0.6),
                    inset 0 1px 0 rgba(255,255,255,0.08),
                    inset 0 -1px 0 rgba(0,0,0,0.5)
                `
                    }}
                >
                    <div className="absolute -left-[3px] top-[120px] w-[3px] h-8 bg-[#1e1e2e] rounded-l-sm" />
                    <div className="absolute -left-[3px] top-[164px] w-[3px] h-8 bg-[#1e1e2e] rounded-l-sm" />
                    <div className="absolute -right-[3px] top-[140px] w-[3px] h-12 bg-[#1e1e2e] rounded-r-sm" />
                    <div className="bg-[#13131f] rounded-[50px] overflow-hidden" style={{ height: "780px" }}>
                        <div className="flex justify-center pt-3 pb-1">
                            <div className="w-[120px] h-[34px] bg-black rounded-full" />
                        </div>
                        <div className="flex flex-col h-[calc(100%-50px)] relative">
                            <ChatNav />
                            <div className="flex-1 relative">
                                {curr_chat ? <ChatMessage /> : <ChatList />}
                            </div>
                            <ChatFooter />
                        </div>

                    </div>
                </div>
                <div
                    className="absolute inset-x-4 -bottom-6 h-8 rounded-full blur-xl opacity-20"
                    style={{ background: "radial-gradient(ellipse, #7c6af7, transparent)" }}
                />
            </div>
        </div>
    );
}

export default Dashboard;