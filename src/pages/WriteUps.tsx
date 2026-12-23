import React from 'react';
import DocumentHead from '../components/DocumentHead';
import WriteUpCard from '../components/WriteUpCard';
import { writeUps } from '../data/writeUps';

const WriteUps: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      <DocumentHead
        title="Write-ups | Keshava Rajavaram"
        description="Long-form notes on agent autonomy, a remote coding-agent platform, and data-driven verification skills."
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold mb-3">Write-ups</h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Notes on production AI engineering work: unattended coding-agent workflows, remote
            worker infrastructure, and verification that uses measured data.
          </p>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {writeUps.map((writeUp) => (
            <WriteUpCard key={writeUp.slug} writeUp={writeUp} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WriteUps;
