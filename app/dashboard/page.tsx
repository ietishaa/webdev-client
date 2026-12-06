import CourseCard from "./CourseCard";

export default async function Dashboard() {
  const server = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const courses = await fetch(`${server}/api/courses`, { cache: "no-store" }).then((r) => r.json());

  return (
    <div id="wd-dashboard" className="p-4">
      <h1 id="wd-dashboard-title">Dashboard</h1>
      <hr />
      <h2 id="wd-dashboard-published">Published Courses ({courses.length})</h2>
      <hr />
      <div id="wd-dashboard-courses" className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {courses.map((c: { _id: string; name: string; description?: string }) => (
          <CourseCard
            key={c._id}
            course={c}
            onEdit={() => {}}
            onDelete={() => {}}
            image={`https://picsum.photos/seed/${c._id}/300/160`}
          />
        ))}
      </div>
    </div>
  );
}