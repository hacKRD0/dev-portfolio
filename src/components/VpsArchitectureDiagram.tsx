import React from 'react';

const boxes = [
  { title: 'Ubuntu VPS', detail: 'Always-on host' },
  { title: 'systemd', detail: 'Keeps worker services running' },
  { title: 'Docker', detail: 'Containerized task execution' },
  { title: 'Git worktrees', detail: 'One isolated tree per task' },
];

const workers = [
  { title: 'Cursor workers', detail: 'Cloud-agent workers' },
  { title: 'OpenCode remote workers', detail: 'Remote coding-agent workers' },
];

const VpsArchitectureDiagram: React.FC = () => {
  return (
    <figure className="my-8 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-6">
      <figcaption className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-4">
        Remote coding-agent platform
      </figcaption>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {boxes.map((box) => (
          <div
            key={box.title}
            className="rounded-md border border-blue-100 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/40 px-4 py-3"
          >
            <p className="font-semibold text-gray-900 dark:text-white">{box.title}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">{box.detail}</p>
          </div>
        ))}
      </div>
      <p className="text-center text-sm text-gray-500 dark:text-gray-400 my-3" aria-hidden="true">
        Workers run side by side
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {workers.map((worker) => (
          <div
            key={worker.title}
            className="rounded-md border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/40 px-4 py-3"
          >
            <p className="font-semibold text-gray-900 dark:text-white">{worker.title}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">{worker.detail}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
        A unified agent-worker setup skill brings Cursor workers and OpenCode remote workers up on
        this host.
      </p>
    </figure>
  );
};

export default VpsArchitectureDiagram;
