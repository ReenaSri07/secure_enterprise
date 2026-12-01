import React from 'react';
import { DocumentClassification } from '../../types';

interface Props {
  classification: DocumentClassification;
  showIcon?: boolean;
}

export const ClassificationBadge: React.FC<Props> = ({ classification }) => {
  switch (classification) {
    case 'HIGHLY CONFIDENTIAL':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-rose-400">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
          HIGHLY CONFIDENTIAL
        </span>
      );
    case 'CONFIDENTIAL':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-amber-400">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
          CONFIDENTIAL
        </span>
      );
    case 'INTERNAL':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-indigo-400">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
          INTERNAL
        </span>
      );
    case 'PUBLIC':
    default:
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          PUBLIC
        </span>
      );
  }
};
