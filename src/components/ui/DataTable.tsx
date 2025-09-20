import React from 'react';

interface Column {
  key: string;
  header: string;
  render?: (value: any, row: any) => React.ReactNode;
}

interface DataTableProps {
  columns: Column[];
  data: any[];
  variant?: 'default' | 'paginated';
}

export const DataTable: React.FC<DataTableProps> = ({ 
  columns, 
  data, 
  variant = 'default' 
}) => {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border border-border rounded-lg">
        <thead className="bg-bg">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className="px-4 py-3 text-left text-sm font-medium text-text-primary border-b border-border"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-surface">
          {data.map((row, index) => (
            <tr key={index} className="border-b border-border hover:bg-bg/50 transition-colors">
              {columns.map((column) => (
                <td key={column.key} className="px-4 py-3 text-sm text-text-secondary">
                  {column.render ? column.render(row[column.key], row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};