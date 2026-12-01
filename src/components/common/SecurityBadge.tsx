import React from 'react';
import { ShieldCheck, ShieldAlert, AlertTriangle, Info } from 'lucide-react';

interface Props {
  status: 'ALLOWED' | 'SECURE' | 'DENIED' | 'BLOCKED' | 'WARNING' | 'FLAGGED' | 'INFO';
  label?: string;
  size?: 'sm' | 'md';
}

export const SecurityBadge: React.FC<Props> = ({ status, label, size = 'md' }) => {
  const isSm = size === 'sm';
  const iconSize = isSm ? 12 : 14;

  switch (status) {
    case 'ALLOWED':
    case 'SECURE':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
          <ShieldCheck size={iconSize} className="text-emerald-500" />
          <span>{label || 'Allowed / Secure'}</span>
        </span>
      );
    case 'DENIED':
    case 'BLOCKED':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-400">
          <ShieldAlert size={iconSize} className="text-rose-500" />
          <span>{label || 'Blocked / Denied'}</span>
        </span>
      );
    case 'WARNING':
    case 'FLAGGED':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-400">
          <AlertTriangle size={iconSize} className="text-amber-500" />
          <span>{label || 'Warning / Flagged'}</span>
        </span>
      );
    case 'INFO':
    default:
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400">
          <Info size={iconSize} className="text-sky-500" />
          <span>{label || 'Informational'}</span>
        </span>
      );
  }
};
