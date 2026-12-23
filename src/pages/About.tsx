import React from 'react';
import AboutHero from '../components/AboutHero';
import ProjectCard from '../components/ProjectCard';
import Timeline from '../components/Timeline';
import { Link } from 'react-router-dom';
import resumeData from '../assets/resumeData.json';
import { getStackIcons } from '../utils/getStackIcons';
import getProjectIcon from '../utils/getProjectIcon';
import CompetenciesSection from '../components/Competencies';
import DocumentHead from '../components/DocumentHead';
import WriteUpCard from '../components/WriteUpCard';
import { writeUps } from '../data/writeUps';

const { experience, projects } = resumeData;
const featuredProjects = projects.filter((project) => project.featured);

const highlights = [
  { value: '90%+', label: 'faster AI evaluation cycles' },
  { value: '60%', label: 'lower multi-agent workflow latency' },
  { value: '93%', label: 'fewer 3D draw calls on Playfield' },
  { value: '~45 to ~10 min', label: 'analytics pipeline runtime' },
];

const About: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center">
      <DocumentHead />
      <AboutHero
        title="Keshava Rajavaram"
        role="AI Engineer"
        paragraph="I build production AI systems: multi-agent applications, evaluation and observability, and autonomous coding-agent infrastructure. I have 3+ years of experience across healthcare, analytics, talent technology, and startups. Full-stack and data work support that AI engineering, and they stay secondary on this site."
        secondaryParagraph="I currently work as an AI Engineer at DaVita on the AI assistant for nephrologists, and as Founding Engineer, Platform & AI at Trikona. At DaVita I designed the core orchestrator and cut evaluation cycles by 90%+ and multi-agent latency by 60%. At Trikona I built a 24/7 unattended Playfield development workflow with a human merge gate, plus a remote coding-agent platform on a VPS. Before that I shipped a production analytics agent platform at 85SIXTY."
        imageUrl="/assets/dp.jpeg"
        linkedInUrl="https://www.linkedin.com/in/keshava-rd/"
        githubUrl="https://github.com/hacKRD0"
        leetcodeUrl="https://leetcode.com/u/dattakeshava/"
      />

      <section className="w-full max-w-6xl px-4 pb-6" aria-label="Selected results">
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 text-center"
            >
              <dt className="text-sm text-gray-500 dark:text-gray-400">{item.label}</dt>
              <dd className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="w-full max-w-6xl px-4 py-10">
        <div className="relative mb-8 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
          </div>
          <div className="relative inline-flex items-center bg-gray-50 dark:bg-gray-900 px-4 gap-2">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">
              Write-ups
            </h2>
            <Link
              to="/write-ups"
              className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-800 px-3 py-1 rounded-full border border-blue-100 dark:border-gray-700 bg-white dark:bg-gray-900"
            >
              View All <span className="ml-1">→</span>
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {writeUps.map((writeUp) => (
            <WriteUpCard key={writeUp.slug} writeUp={writeUp} />
          ))}
        </div>
      </section>

      <section className="w-full max-w-6xl px-4 py-10">
        <div className="relative mb-8 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
          </div>
          <div className="relative inline-flex items-center bg-gray-50 dark:bg-gray-900 px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">
              Skills & Competencies
            </h2>
          </div>
        </div>
        <CompetenciesSection />
      </section>

      <section className="w-full max-w-6xl px-4 py-10">
        <div className="relative mb-8 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
          </div>
          <div className="relative inline-flex items-center bg-gray-50 dark:bg-gray-900 px-4 gap-2">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">
              Work Experience
            </h2>
            <Link
              to="/resume"
              className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-800 px-3 py-1 rounded-full border border-blue-100 dark:border-gray-700 bg-white dark:bg-gray-900"
            >
              View All <span className="ml-1">→</span>
            </Link>
          </div>
        </div>
        <Timeline experience={experience} />
      </section>

      <section className="w-full max-w-6xl px-4 py-10">
        <div className="relative mb-8 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
          </div>
          <div className="relative inline-flex items-center bg-gray-50 dark:bg-gray-900 px-4 gap-2">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">
              Selected projects
            </h2>
            <Link
              to="/projects"
              className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-800 px-3 py-1 rounded-full border border-blue-100 dark:border-gray-700 bg-white dark:bg-gray-900"
            >
              View All <span className="ml-1">→</span>
            </Link>
          </div>
        </div>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
          Recent AI and product work. Earlier student projects stay on the projects page.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              icon={getProjectIcon(project.id)}
              title={project.title}
              description={project.description.join(' ')}
              stackIcons={getStackIcons(project.techStack)}
              sourceCodeUrl={project.sourceCodeUrl}
              liveSiteUrl={project.liveSiteUrl}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
