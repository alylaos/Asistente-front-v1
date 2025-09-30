import React from 'react';

interface TabSelectorProps {
  currentTab: 'APV' | 'TRASPASOS';
  onTabChange: (tab: 'APV' | 'TRASPASOS') => void;
}

const TabSelector: React.FC<TabSelectorProps> = ({ currentTab, onTabChange }) => {
  return (
    <div className="flex bg-gray-200 dark:bg-deepseek-darker rounded-lg p-1 mb-4">
      <button
        onClick={() => onTabChange('APV')}
        className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
          currentTab === 'APV'
            ? 'bg-blue-600 text-white'
            : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
        }`}
      >
        📊 APV
      </button>
      <button
        onClick={() => onTabChange('TRASPASOS')}
        className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
          currentTab === 'TRASPASOS'
            ? 'bg-blue-600 text-white'
            : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
        }`}
      >
        🔄 TRASPASOS
      </button>
    </div>
  );
};

export default TabSelector;