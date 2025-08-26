import React from 'react';
import classNames from 'classnames';

type StepperProps = {
  steps: string[];
  currentStep: number;
};

export const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, index) => (
          <li key={step} className={classNames('relative', index !== steps.length - 1 && 'pr-8')}>            
            <div className="flex items-center">
              <div className={classNames(
                'h-2.5 w-2.5 rounded-full',
                index < currentStep ? 'bg-indigo-600' : 'bg-gray-300'
              )}>
                <span className="sr-only">{step}</span>
              </div>
              {index !== steps.length - 1 && (
                <div className="absolute top-0 left-0 mt-0.5 w-full border-t-2 border-gray-300" aria-hidden="true" />
              )}
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;