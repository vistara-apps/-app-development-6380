import React from 'react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  variant?: 'default' | 'minimal';
  onClick?: () => void;
  children?: React.ReactNode;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ 
  title, 
  description, 
  icon, 
  variant = 'default',
  onClick,
  children 
}) => {
  const cardClasses = variant === 'minimal' 
    ? 'p-4 border border-border rounded-md hover:border-primary transition-colors'
    : 'p-6 bg-surface border border-border rounded-lg shadow-card hover:shadow-lg transition-all duration-250';

  return (
    <div 
      className={`${cardClasses} ${onClick ? 'cursor-pointer' : ''} animate-fade-in`}
      onClick={onClick}
    >
      {icon && (
        <div className="mb-4 text-primary">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-semibold text-text-primary mb-2">{title}</h3>
      <p className="text-text-secondary text-base leading-7 mb-4">{description}</p>
      {children}
    </div>
  );
};