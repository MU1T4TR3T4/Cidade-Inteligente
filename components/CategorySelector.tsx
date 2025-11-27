'use client';

import { CATEGORIES, CategoryId } from '@/lib/types';
import { useState } from 'react';

interface CategorySelectorProps {
  selectedCategory: CategoryId | null;
  onSelectCategory: (category: CategoryId) => void;
}

export default function CategorySelector({ selectedCategory, onSelectCategory }: CategorySelectorProps) {
  return (
    <div className="category-selector">
      <h2>Selecione a categoria do problema</h2>
      <div className="grid grid-2">
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            className={`category-card ${selectedCategory === category.id ? 'selected' : ''}`}
            onClick={() => onSelectCategory(category.id)}
            type="button"
          >
            <div className="category-icon" style={{ backgroundColor: category.color }}>
              <span>{category.icon}</span>
            </div>
            <div className="category-info">
              <h3>{category.name}</h3>
              <p>{category.description}</p>
            </div>
          </button>
        ))}
      </div>

      <style jsx>{`
        .category-selector {
          margin-bottom: var(--spacing-xl);
        }
        
        .category-card {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          padding: var(--spacing-lg);
          background-color: var(--color-white);
          border: 2px solid var(--color-gray-2);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all var(--transition-base);
          text-align: left;
          width: 100%;
          min-height: 60px;
        }
        
        .category-card:hover {
          border-color: var(--color-primary);
          box-shadow: var(--shadow-md);
        }

        @media (min-width: 769px) {
          .category-card:hover {
            transform: translateY(-2px);
          }
        }
        
        .category-card.selected {
          border-color: var(--color-primary);
          background-color: #E8F0FE;
        }
        
        .category-icon {
          width: 60px;
          height: 60px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          flex-shrink: 0;
        }
        
        .category-info h3 {
          font-size: var(--font-size-base);
          font-weight: var(--font-weight-semibold);
          color: var(--color-secondary);
          margin: 0 0 var(--spacing-xs) 0;
        }
        
        .category-info p {
          font-size: var(--font-size-sm);
          color: var(--color-gray-4);
          margin: 0;
        }
        
        @media (max-width: 768px) {
          .category-icon {
            width: 50px;
            height: 50px;
            font-size: 1.5rem;
          }
          
          .category-info h3 {
            font-size: var(--font-size-sm);
          }
          
          .category-info p {
            font-size: var(--font-size-xs);
          }

          .category-card {
            padding: var(--spacing-md);
          }
        }
      `}</style>
    </div>
  );
}
