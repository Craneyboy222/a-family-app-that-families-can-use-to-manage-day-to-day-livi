import React from 'react';
import { Transition } from '@headlessui/react';

type DrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children }) => {
  return (
    <Transition show={isOpen} className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="drawer-heading">
      <div className="absolute inset-0 bg-gray-600 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={onClose}></div>
      <section className="absolute inset-y-0 right-0 max-w-full flex" aria-labelledby="drawer-heading">
        <div className="w-screen max-w-md">
          <div className="h-full flex flex-col py-6 bg-white shadow-xl overflow-y-auto">
            <header className="px-4 sm:px-6">
              <h2 id="drawer-heading" className="text-lg font-medium text-gray-900">Menu</h2>
            </header>
            <div className="mt-6 relative flex-1 px-4 sm:px-6">
              {children}
            </div>
          </div>
        </div>
      </section>
    </Transition>
  );
};

export default Drawer;