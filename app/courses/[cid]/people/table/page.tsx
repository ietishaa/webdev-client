export default async function PeopleTable({ params }: { params: Promise<{ cid: string }> }) {
  const { cid } = await params;
  const server = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const people = await fetch(`${server}/api/courses/${cid}/users`, { cache: "no-store" }).then((r) => r.json());

  return (
    <div id="wd-people">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200 text-left">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Role</th>
          </tr>
        </thead>
        <tbody>
          {people.map((p: { _id: string; firstName?: string; lastName?: string; email?: string; role?: string }) => (
            <tr key={p._id} className="hover:bg-gray-50">
              <td className="p-2 border">{p.firstName} {p.lastName}</td>
              <td className="p-2 border">{p.email}</td>
              <td className="p-2 border">{p.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}