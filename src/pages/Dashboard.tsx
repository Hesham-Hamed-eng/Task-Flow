
import { useData } from "../context/DataContext";

export function Dashboard() {
  const { projects, tasks, members } = useData();

  const today = new Date();
  const todayDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const totalProjects = projects.length;

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "done"
  ).length;

  const overdueTasks = tasks.filter(
    (task) => task.dueDate < todayDate && task.status !== "done"
  ).length;

  const recentProjects = [...projects]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  const upcomingTasks = [...tasks]
    .filter(
      (task) =>
        task.dueDate >= todayDate &&
        task.status !== "done"
    )
    .sort(
      (a, b) =>
        new Date(a.dueDate).getTime() -
        new Date(b.dueDate).getTime()
    )
    .slice(0, 5);

  const statistics = [
    {
      title: "Total Projects",
      value: totalProjects,
    },
    {
      title: "Total Tasks",
      value: totalTasks,
    },
    {
      title: "Completed Tasks",
      value: completedTasks,
    },
    {
      title: "Overdue Tasks",
      value: overdueTasks,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="mt-2 text-gray-500">
          Welcome to TaskFlow Dashboard.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => (
          <div
            key={item.title}
            className="rounded-xl bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-medium text-gray-500">
              {item.title}
            </p>

            <p className="mt-3 text-3xl font-bold text-gray-800">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold text-gray-800">
          Recent Projects
        </h2>

        <div className="space-y-4">
          {recentProjects.map((project) => (
            <div
              key={project.id}
              className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
            >
              <div>
                <h3 className="font-semibold text-gray-800">
                  {project.title}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {project.description}
                </p>

                <p className="mt-2 text-xs text-gray-400">
                  Created:{" "}
                  {new Date(project.createdAt).toLocaleDateString("en-GB")}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700">
                  {project.status}
                </span>

                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                  {project.priority}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold text-gray-800">
          Upcoming Tasks
        </h2>

        <div className="space-y-4">
          {upcomingTasks.map((task) => {
            const assignedMember = members.find(
              (member) => member.id === task.assigneeId
            );

            return (
              <div
                key={task.id}
                className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
              >
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {task.title}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Assigned to: {assignedMember?.name ?? "Unknown"}
                  </p>
                </div>

                <div className="text-sm text-gray-500">
                  Due: {task.dueDate}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
