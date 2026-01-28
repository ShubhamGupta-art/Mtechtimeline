import React from 'react';
import { format, subMonths, startOfMonth } from 'date-fns';

const MonthSelector = ({ selectedMonth, onMonthChange }) => {
    // Generate only months for year 2026
    const months = Array.from({ length: 12 }).map((_, i) => {
        const date = new Date(2026, i, 1);
        return {
            key: format(date, 'yyyy-MM'),
            label: format(date, 'MMMM yyyy'),
            date
        };
    });

    return (
        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide px-4 -mx-4">
            {months.map((month) => {
                const isActive = month.key === selectedMonth;
                return (
                    <button
                        key={month.key}
                        onClick={() => onMonthChange(month.key)}
                        className={`
                            whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all
                            ${isActive 
                                ? 'bg-accent text-white shadow-lg shadow-accent/20' 
                                : 'bg-card border border-card-border text-neutral-400 hover:border-neutral-600'}
                        `}
                    >
                        {month.label}
                    </button>
                );
            })}
        </div>
    );
};

export default MonthSelector;
