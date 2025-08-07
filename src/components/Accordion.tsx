import React, { useState } from 'react';

interface AccordionProps {
  title: string;
  content: React.ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border rounded mb-2" aria-expanded={isOpen} aria-label="Accordion Component">
      <button
        className="w-full text-left p-4 bg-gray-100"
        onClick={() => setIsOpen(!isOpen)}
        aria-controls="accordion-content"
      >
        {title}
      </button>
      {isOpen && (
        <div id="accordion-content" className="p-4">
          {content}
        </div>
      )}
    </div>
  );
};

export default Accordion;
