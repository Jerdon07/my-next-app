import Link from "next/link";

export default async function Home() {

  const response = await fetch('http://localhost:3000/api/tasks')
  const tasks = await response.json()

  return (
    <div className="flex flex-col gap-3 items-center p-10">
      <h1 className="text-2xl font-bold">Task List</h1>

      <ul>
        {tasks.map((task: { id: string, title: string }) => (
          <li key={task.id}>{ task.title } - <Link href={`/edit/${task.id}`} className=" font-semibold hover:underline text-blue-500">Edit</Link></li>
        ))}
      </ul>
    </div>
  );
}
