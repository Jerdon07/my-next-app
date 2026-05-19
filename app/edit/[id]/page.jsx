'use client'

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Edit({ params: { id } }) {
    const [title, setTitle] = useState('');
    const router = useRouter()
    const { id } = params

    useEffect(() => {
        const fetchTask = async () => {
            const response = await fetch(`/api/tasks/${id}`)

            if (!response.ok) console.log('Failed to fetch task'); return

            const task = await response.json()

            setTitle(task.title)
        }

        fetchTask()
    }, [id])

    const handleSubmit = async (event) => {
        event.preventDefault()

        const response = await fetch(`/api/tasks/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title })
        })

        if (response.ok) {
            router.push('/')
        } else {
            alert('Failed to update task')
        }
    }

    return (
        <div className="">
            <h1>Edit Task</h1>

            <form onSubmit={handleSubmit}>
                <input type="text" value={title} onChange={(event) => setTitle(event.target.value)} />

                <button>Update</button>
            </form>
        </div>
    )
}