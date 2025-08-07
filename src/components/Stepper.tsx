import React from 'react';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, index) => (
          <li key={step} className="relative flex-1 flex">
            {index !== 0 && (
              <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                <div className="w-full border-t-2 border-gray-300" />
              </div>
            )}
            <button
              type="button"
              className={`relative w-8 h-8 flex items-center justify-center bg-white border-2 rounded-full transition-colors ${
                index <= currentStep ? 'border-indigo-600' : 'border-gray-300'
              }`}
              aria-current={index === currentStep ? 'step' : undefined}
            >
              <span className="sr-only">{step}</span>
              <span
                className={`${
                  index <= currentStep ? 'bg-indigo-600' : 'bg-transparent'
                } w-2.5 h-2.5 rounded-full`}
              />
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;