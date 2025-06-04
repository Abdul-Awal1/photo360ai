// src/components/ui/Table.tsx
import React from 'react';

interface TableProps {
  headers: string[]; // Array of strings for table headers
  children: React.ReactNode; // Table rows will be passed as children
}

const Table: React.FC<TableProps> = ({ headers, children }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-lg shadow-sm">
        <thead className="bg-gray-100 border-b border-gray-200">
          <tr>
            {headers.map((header, index) => (
              <th key={index} className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {children}
        </tbody>
      </table>
    </div>
  );
};

export default Table;