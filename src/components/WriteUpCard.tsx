import React from 'react';
import { Link } from 'react-router-dom';
import { WriteUp } from '../data/writeUps';

interface WriteUpCardProps {
  writeUp: WriteUp;
}

const WriteUpCard: React.FC<WriteUpCardProps> = ({ writeUp }) => {
  return (
    <Link
      to={`/write-ups/${writeUp.slug}`}
      className="flex flex-col h-full bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow p-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400 mb-2">
        {writeUp.kicker}
      </p>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{writeUp.title}</h3>
      <p className="text-gray-600 dark:text-gray-300 flex-1 mb-4">{writeUp.summary}</p>
      <span className="inline-flex items-center text-blue-600 dark:text-blue-400 font-medium">
        Read write-up
        <span className="ml-1" aria-hidden="true">
          →
        </span>
      </span>
    </Link>
  );
};

export default WriteUpCard;
