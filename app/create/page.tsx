"use client"

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Create() {
    const [title, setTitle] = useState("")
    const router = useRouter()

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
        if (!title) return

        const response = await fetch("/api/tasks", {
            method: 'POST',
            headers: { 'Content-Type' : 'application/json' },
            body: JSON.stringify({ title })
        })

        if (response.ok) {
            router.push("/")
        } else {
            alert("Failed to create task")
        }
    }

    return (
        <div className="flex flex-col gap-3 items-center p-10">
            <h1 className="text-2xl font-bold">Create Task</h1>

            <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
                <input type="text" value={title} onChange={(event) => setTitle(event.target.value)} 
                    placeholder=" Task Title" className="border rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" 
                />

                <button type="submit" className="bg-blue-500 px-8 py-1 rounded-2xl font-semibold hover:bg-blue-600 transition-colors cursor-pointer">Create</button>
            </form>
        </div>
    )
}