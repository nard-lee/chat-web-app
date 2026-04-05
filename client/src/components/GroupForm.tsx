import { useState } from "react";

interface GroupFormProps {
    selected: string[],
}

function GroupForm({
    selected,
}:GroupFormProps) {

    const [groupName, setGroupName] = useState("");

    return (
        <>
            <div className="px-[18px] py-2.5 border-b border-white/[0.07]">
                <input
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                    type="text"
                    placeholder="Group name…"
                    className="w-full px-3 py-2 text-[13px] bg-white/[0.04] border border-white/[0.07] rounded-[10px] text-[#ccc9e8] placeholder-[#3d3a55] outline-none"
                />
            </div>

            <button className="mx-[18px] mt-3 w-[calc(100%-36px)] py-2.5 bg-indigo-600 hover:bg-indigo-700 text-indigo-200 text-[14px] font-medium rounded-[10px] transition-colors">
                Create group{selected.length > 0 && ` (${selected.length})`}
            </button>
        </>
    );
}

export default GroupForm;