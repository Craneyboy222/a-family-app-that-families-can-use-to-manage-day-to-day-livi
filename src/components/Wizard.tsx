import React from 'react';
import Stepper from './Stepper';

type WizardProps = {
  steps: string[];
  currentStep: number;
  children: React.ReactNode;
};

export const Wizard: React.FC<WizardProps> = ({ steps, currentStep, children }) => {
  return (
    <div>
      <Stepper steps={steps} currentStep={currentStep} />
      <div className="mt-8">
        {children}
      </div>
    </div>
  );
};

export default Wizard;