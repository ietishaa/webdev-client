export default async function Modules({ params }: { params: Promise<{ cid: string }> }) {
  const { cid } = await params;
  const server = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const modules = await fetch(`${server}/api/courses/${cid}/modules`, { cache: "no-store" }).then((r) => r.json());

  return (
    <div id="wd-modules">
      <ul className="list-none p-0 m-0 space-y-4">
        {modules.map((m: { _id: string; name: string }) => (
          <li key={m._id} className="border border-gray-300 rounded">
            <div className="bg-gray-200 font-semibold p-3 border-l-4 border-l-green-600">{m.name}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}