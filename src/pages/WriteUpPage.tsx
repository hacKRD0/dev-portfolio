import React from 'react';
import { Link, useParams } from 'react-router-dom';
import DocumentHead from '../components/DocumentHead';
import VpsArchitectureDiagram from '../components/VpsArchitectureDiagram';
import { getWriteUp, writeUps } from '../data/writeUps';

const WriteUpPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const writeUp = slug ? getWriteUp(slug) : undefined;

  if (!writeUp) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 px-4 py-12">
        <DocumentHead
          title="Write-up not found | Keshava Rajavaram"
          description="The requested write-up could not be found."
        />
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4">Write-up not found</h1>
          <Link to="/write-ups" className="text-blue-600 dark:text-blue-400 hover:underline">
            Back to write-ups
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = writeUps.findIndex((item) => item.slug === writeUp.slug);
  const previous = currentIndex > 0 ? writeUps[currentIndex - 1] : undefined;
  const next = currentIndex < writeUps.length - 1 ? writeUps[currentIndex + 1] : undefined;

  return (
    <article className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      <DocumentHead
        title={`${writeUp.title} | Keshava Rajavaram`}
        description={writeUp.description}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <p className="mb-6">
          <Link to="/write-ups" className="text-blue-600 dark:text-blue-400 hover:underline">
            ← Back to write-ups
          </Link>
        </p>
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400 mb-2">
            {writeUp.kicker}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {writeUp.title}
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">{writeUp.summary}</p>
        </header>

        {writeUp.metrics && writeUp.metrics.length > 0 && (
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
            {writeUp.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4"
              >
                <dt className="text-sm text-gray-500 dark:text-gray-400">{metric.label}</dt>
                <dd className="text-lg font-semibold text-gray-900 dark:text-white">{metric.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {writeUp.sections.map((section) => (
          <section key={section.heading} className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
            {section.bullets && (
              <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
            {writeUp.slug === 'remote-coding-agent-platform' &&
              section.heading === 'What runs on the machine' && <VpsArchitectureDiagram />}
          </section>
        ))}

        <nav
          className="mt-12 pt-6 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row sm:justify-between gap-4"
          aria-label="Write-up navigation"
        >
          {previous ? (
            <Link
              to={`/write-ups/${previous.slug}`}
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              ← {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to={`/write-ups/${next.slug}`}
              className="text-blue-600 dark:text-blue-400 hover:underline sm:text-right"
            >
              {next.title} →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </article>
  );
};

export default WriteUpPage;
