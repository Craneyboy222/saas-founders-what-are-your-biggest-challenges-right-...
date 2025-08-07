import React, { useState } from 'react';

interface WizardProps {
  children: React.ReactNode[];
}

const Wizard: React.FC<WizardProps> = ({ children }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const next = () => {
    setCurrentStep((prev) => Math.min(prev + 1, children.length - 1));
  };

  const back = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div>
      <div>{children[currentStep]}</div>
      <div className="flex justify-between">
        <button onClick={back} disabled={currentStep === 0} className="btn btn-secondary">
          Back
        </button>
        <button onClick={next} disabled={currentStep === children.length - 1} className="btn btn-primary">
          Next
        </button>
      </div>
    </div>
  );
};

export default Wizard;