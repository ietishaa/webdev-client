async function safeFetch(url: string) {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export default async function Lab6() {
  const server = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const status = await safeFetch(`${server}/lab6/status`);
  const todos = await safeFetch(`${server}/lab6/todos`);
  const users = await safeFetch(`${server}/api/users`);

  const todosArray = Array.isArray(todos) ? todos : [];
  const usersArray = Array.isArray(users) ? users : [];

  return (
    <div style={{ padding: 20 }}>
      <h2>Lab 6 - MongoDB</h2>

      <h3>Connection Status</h3>
      <a href={`${server}/lab6/status`} target="_blank" rel="noreferrer">{`${server}/lab6/status`}</a>
      <pre>{JSON.stringify(status, null, 2)}</pre>

      <h3>Todos (from MongoDB)</h3>
      <a href={`${server}/lab6/todos`} target="_blank" rel="noreferrer">{`${server}/lab6/todos`}</a>
      <ul>
        {todosArray.map((t: { _id: string; title: string; completed: boolean }) => (
          <li key={t._id}>{t.title} - {t.completed ? "done" : "not done"}</li>
        ))}
      </ul>

      <h3>Users (from MongoDB)</h3>
      <a href={`${server}/api/users`} target="_blank" rel="noreferrer">{`${server}/api/users`}</a>
      <ul>
        {usersArray.map((u: { _id: string; username: string; role: string }) => (
          <li key={u._id}>{u.username} ({u.role})</li>
        ))}
      </ul>
    </div>
  );
}