import React, { useState } from 'react';
import classNames from 'classnames';

interface Tab {
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
}

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <ul className="flex border-b">
        {tabs.map((tab, index) => (
          <li key={index} className="mr-1">
            <button
              className={classNames(
                'inline-block py-2 px-4 font-semibold',
                {
                  'border-b-2 border-blue-500 text-blue-500': index === activeIndex,
                  'text-gray-500 hover:text-gray-700': index !== activeIndex,
                }
              )}
              onClick={() => setActiveIndex(index)}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
      <div className="p-4">
        {tabs[activeIndex] && tabs[activeIndex].content}
      </div>
    </div>
  );
};

export default Tabs;
