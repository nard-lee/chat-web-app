import { useEffect, useState } from "react";
import { api } from "../lib/api";

type LinkPreview = {
    title: string;
    description: string;
    image: string | null;
    url: string;
};

type Props = {
    body: string;
    isMine: boolean;
    time: string;
};

const URL_REGEX = /(https?:\/\/[^\s]+)/g;

function extractUrls(text: string): string[] {
    return text.match(URL_REGEX) ?? [];
}

function renderBody(text: string) {
    const parts = text.split(URL_REGEX);
    return parts.map((part, i) =>
        URL_REGEX.test(part) ? (
            <a key={i} href={part} target="_blank" rel="noopener noreferrer"
                className="underline underline-offset-2 opacity-80 hover:opacity-100 break-all">
                {part}
            </a>
        ) : (
            <span key={i}>{part}</span>
        )
    );
}

function ChatBubble({ body, isMine, time }: Props) {
    const [preview, setPreview] = useState<LinkPreview | null>(null);
    const urls = extractUrls(body);

    useEffect(() => {
        if (urls.length === 0) return;
        api.get(`/chat/link-preview?url=${encodeURIComponent(urls[0])}`)
            .then(res => setPreview(res.data))
            .catch(() => null);
    }, [body]);

    return (
        <div className={`flex flex-col gap-1 ${isMine ? "items-end" : "items-start"}`}>
            <div className={`max-w-[75%] rounded-2xl text-[13.5px] leading-relaxed break-words overflow-hidden
                ${isMine
                    ? "bg-[#7c6af7] text-white rounded-br-sm"
                    : "bg-white/[0.07] text-[#e8e4ff] rounded-bl-sm"
                }`}>

                <p className="px-3.5 py-2">{renderBody(body)}</p>

                {/* Link preview */}
                {preview && (
                    <a href={preview.url} target="_blank" rel="noopener noreferrer"
                        className={`block border-t ${isMine ? "border-white/20" : "border-white/[0.07]"} hover:opacity-90 transition-opacity`}>
                        {preview.image && (
                            <img src={preview.image} alt={preview.title}
                                className="w-full h-32 object-cover" />
                        )}
                        <div className={`px-3.5 py-2 ${isMine ? "bg-[#6a5ce6]" : "bg-white/[0.05]"}`}>
                            <p className="text-[12px] font-medium truncate">{preview.title}</p>
                            {preview.description && (
                                <p className="text-[11px] opacity-60 truncate mt-0.5">{preview.description}</p>
                            )}
                        </div>
                    </a>
                )}
            </div>
            <span className="text-[10.5px] text-[#3d3a55] px-1">{time}</span>
        </div>
    );
}

export default ChatBubble;