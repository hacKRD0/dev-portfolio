import React from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../assets/projectDetails.json';
import getProjectIcon from '../utils/getProjectIcon';
import TechPill from '../components/TechPill';
import DocumentHead from '../components/DocumentHead';

const featuredIds = ['sreai', 'fashion-finder', 'stockcentral'];

const Projects: React.FC = () => {
  const featured = featuredIds
    .map((id) => projectsData.find((project) => project.id === id))
    .filter((project): project is (typeof projectsData)[number] => Boolean(project));
  const earlier = projectsData.filter((project) => !featuredIds.includes(project.id));

  const renderCard = (project: (typeof projectsData)[number]) => (
    <div
      key={project.id}
      className="
        group bg-white dark:bg-gray-800 rounded-lg overflow-hidden
        shadow-sm hover:shadow-md transition-shadow duration-300
        border border-gray-100 dark:border-gray-700
        flex flex-col h-full
      "
    >
      <div className="p-6 flex-1 flex flex-col">
        <div className="text-3xl text-gray-700 dark:text-gray-100 mb-3">
          {getProjectIcon(project.id)}
        </div>
        <div className="flex justify-between items-start mb-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {project.title}
          </h2>
        </div>

        <p className="text-gray-600 dark:text-gray-300 flex-1 mb-4">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.techStack.map((tech) => (
            <TechPill key={tech} tech={tech} />
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
          <Link
            to={`/projects/${project.id}`}
            className="
              inline-flex items-center text-blue-600 dark:text-blue-400
              hover:text-blue-800 dark:hover:text-blue-300 font-medium
              group-hover:underline transition-colors
            "
          >
            View Project
            <svg
              className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      <DocumentHead
        title="Projects | Keshava Rajavaram"
        description="Selected AI and product projects by Keshava Rajavaram, with earlier student work kept available below."
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold mb-2">Projects</h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Recent AI and product work first. Earlier student projects stay reachable below.
          </p>
        </div>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Selected work</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map(renderCard)}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6">Earlier projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {earlier.map(renderCard)}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Projects;
