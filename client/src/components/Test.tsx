import { useState } from "react";
import { api } from "../lib/api";
import type { AxiosError } from "axios";

interface CreateGroupResponse {
    errors?: []
}

export default function App() {
    const [name, setName] = useState("");

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const res = await api.post<CreateGroupResponse>('/chat/create', { name, type: 'GROUP', avatar: undefined });
            console.log(res.data)
        } catch (err) {
            const axiousError = err as AxiosError;
            console.log(axiousError.response?.data)
        }

        console.log(name);
    };

    return (
        <div className="h-screen flex items-center justify-center">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded-lg shadow-md w-80"
            >
                <label className="block mb-2 text-sm font-medium">
                    Name
                </label>

                <input
                    type="text"
                    value={name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setName(e.target.value)
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 mb-4
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your name"
                />

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 rounded"
                >
                    Submit
                </button>
            </form>
        </div>
    );
}