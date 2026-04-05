import { useState } from "react";
import { Search } from "react-feather";

function DirectForm() {

    const [directSearch, setDirectSearch] = useState("");

    // const contacts = [
    //     { name: "Jake L.", handle: "@jakel", initials: "JL", color: "bg-violet-500" },
    //     { name: "Nina W.", handle: "@ninaw", initials: "NW", color: "bg-pink-700" },
    //     { name: "Tom R.", handle: "@tomr", initials: "TR", color: "bg-sky-700" },
    //     { name: "Ana P.", handle: "@anap", initials: "AP", color: "bg-amber-600" },
    // ];

    return (
        <>
            <div className="px-[18px] py-2.5 border-b border-white/[0.07] relative">
                <Search size={14} strokeWidth={2.2} className="absolute left-7 top-1/2 -translate-y-1/2 text-[#3d3a55] pointer-events-none" />
                <input
                    value={directSearch}
                    onChange={(e) => setDirectSearch(e.target.value)}
                    type="text"
                    placeholder="Search people…"
                    className="w-full pl-8 pr-3 py-2 text-[13px] bg-white/[0.04] border border-white/[0.07] rounded-[10px] text-[#ccc9e8] placeholder-[#3d3a55] outline-none"
                />
            </div>
            {/* <p className="text-[11px] font-medium text-[#3d3a55] uppercase tracking-wide px-[18px] pt-2.5 pb-1.5">
                Suggested
            </p>
            {filteredDirect.length > 0 ? (
                filteredDirect.map((c) => (
                    <div key={c.name} className="flex items-center gap-3 px-[18px] py-2.5 hover:bg-white/[0.03] cursor-pointer transition-colors">
                        <div className={`w-[38px] h-[38px] rounded-full ${c.color} flex items-center justify-center text-white text-[12px] font-medium flex-shrink-0`}>
                            {c.initials}
                        </div>
                        <div>
                            <p className="text-[14px] text-[#ccc9e8]">{c.name}</p>
                            <p className="text-[12px] text-[#4a4760]">{c.handle}</p>
                        </div>
                    </div>
                ))
            ) : (
                <p className="text-[13px] text-[#3d3a55] text-center py-5">No results</p>
            )} */}
        </>
    );
}

export default DirectForm;