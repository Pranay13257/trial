import React from 'react';

interface SectionProps {
  children?: React.ReactNode;
  title: string;
  subtitle?: string;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ children, title, subtitle, className = '' }) => {
  return (
    <section className={`mb-12 ${className}`}>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-text-primary mb-2">{title}</h2>
        {subtitle && <p className="text-text-secondary text-lg">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
};
