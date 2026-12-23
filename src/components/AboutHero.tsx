import React from 'react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { AboutHeroProps } from '../types/types';
import { SiLeetcode } from 'react-icons/si';

const AboutHero: React.FC<AboutHeroProps> = ({
  title,
  role,
  paragraph,
  secondaryParagraph,
  imageUrl,
  linkedInUrl = 'https://linkedin.com/in/your-linkedin-profile',
  githubUrl = 'https://github.com/your-github-profile',
  leetcodeUrl = 'https://leetcode.com/u/dattakeshava/',
}) => {
  return (
    <section
      className="
      w-full max-w-6xl mx-auto px-4 py-10
      flex flex-col-reverse md:flex-row justify-center items-center gap-8
      text-center md:text-left
    "
    >
      <div className="w-full md:w-1/2 flex flex-col items-center md:items-start">
        {title && (
          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-800 dark:text-gray-100">
            {title}
          </h1>
        )}
        {role && (
          <p className="text-lg md:text-xl font-semibold text-blue-700 dark:text-blue-300 mb-4">
            {role}
          </p>
        )}
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4 text-md">
          {paragraph}
        </p>
        {secondaryParagraph && (
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-md">
            {secondaryParagraph}
          </p>
        )}

        <div className="flex flex-wrap justify-center md:justify-start gap-4">
          <a
            href={linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center rounded-md
              border border-black dark:border-white
              bg-white text-black
              dark:bg-gray-800 dark:text-white
              px-4 py-2
              transition-colors duration-300
              hover:bg-black hover:text-white
              dark:hover:bg-white dark:hover:text-black
            "
          >
            <FaLinkedin className="text-xl lg:mr-2" />
            <span className="hidden lg:inline">View LinkedIn</span>
            <span className="sr-only lg:hidden">View LinkedIn</span>
          </a>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center rounded-md
              border border-black dark:border-white
              bg-white text-black
              dark:bg-gray-800 dark:text-white
              px-4 py-2
              transition-colors duration-300
              hover:bg-black hover:text-white
              dark:hover:bg-white dark:hover:text-black
            "
          >
            <FaGithub className="text-xl lg:mr-2" />
            <span className="hidden lg:inline">View GitHub</span>
            <span className="sr-only lg:hidden">View GitHub</span>
          </a>
          <a
            href={leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center rounded-md
              border border-black dark:border-white
              bg-white text-black
              dark:bg-gray-800 dark:text-white
              px-4 py-2
              transition-colors duration-300
              hover:bg-black hover:text-white
              dark:hover:bg-white dark:hover:text-black
            "
          >
            <SiLeetcode className="text-xl lg:mr-2" />
            <span className="hidden lg:inline">View Leetcode</span>
            <span className="sr-only lg:hidden">View Leetcode</span>
          </a>
        </div>
      </div>

      <div className="w-full md:w-1/3 flex justify-center">
        <img
          src={imageUrl}
          alt="Keshava Rajavaram"
          className="rounded-full shadow-md w-48 h-48 sm:w-64 sm:h-64 md:w-full md:h-auto md:max-w-sm object-cover"
        />
      </div>
    </section>
  );
};

export default AboutHero;
