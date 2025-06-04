// src/components/sections/AuditLogsSection.tsx
"use client";
import React from 'react';
import Card from '../ui/Card';
import Table from '../ui/Table';
// import Card from '../../ui/Card';
// import Table from '../../ui/Table';

interface AuditLog {
  id: string; timestamp: string; user: string; action: string; details: string;
}

interface AuditLogsSectionProps {
  auditLogs?: AuditLog[];
  setAuditLogs?: React.Dispatch<React.SetStateAction<AuditLog[]>>;
}

const AuditLogsSection: React.FC<AuditLogsSectionProps> = ({ auditLogs }) => {
  return (
    <Card>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Audit Logs</h2>
      <Table headers={['Timestamp', 'User', 'Action', 'Details']}>
        {/* {auditLogs.map(log => (
          <tr key={log.id} className="border-b hover:bg-gray-50">
            <td className="py-3 px-4 text-sm text-gray-800">{new Date(log.timestamp).toLocaleString()}</td>
            <td className="py-3 px-4 text-sm text-gray-800">{log.user}</td>
            <td className="py-3 px-4 text-sm text-gray-800">{log.action}</td>
            <td className="py-3 px-4 text-sm text-gray-800">{log.details}</td>
          </tr>
        ))} */}
      </Table>
      {/* {auditLogs.length === 0 && (
        <p className="text-center text-gray-500 mt-4">No audit logs found.</p>
      )} */}
    </Card>
  );
};

export default AuditLogsSection;