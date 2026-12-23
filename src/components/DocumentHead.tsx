import React, { useEffect } from 'react';

const DEFAULT_TITLE = 'Keshava Rajavaram | AI Engineer';
const DEFAULT_DESCRIPTION =
  'Keshava Rajavaram is an AI engineer building production multi-agent systems, evaluation and observability, and autonomous coding-agent infrastructure.';

interface DocumentHeadProps {
  title?: string;
  description?: string;
}

const DocumentHead: React.FC<DocumentHeadProps> = ({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
}) => {
  useEffect(() => {
    document.title = title;

    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute('content', description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', description);
    }

    return () => {
      document.title = DEFAULT_TITLE;
      if (descriptionTag) {
        descriptionTag.setAttribute('content', DEFAULT_DESCRIPTION);
      }
      if (ogTitle) {
        ogTitle.setAttribute('content', DEFAULT_TITLE);
      }
      if (ogDescription) {
        ogDescription.setAttribute('content', DEFAULT_DESCRIPTION);
      }
    };
  }, [title, description]);

  return null;
};

export default DocumentHead;
