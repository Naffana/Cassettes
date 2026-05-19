'use client';

import { useState } from 'react';
import { CassetteKind, getCassetteTypeName } from '../lib/definitions';

export function ExportCassettesButton({ type }: { type: CassetteKind }) {
  const [loading, setLoading] = useState(false);
  const label = getCassetteTypeName(type);
  const handleClick = async () => {
    try {
      setLoading(true);

      const res = await fetch(`/lib?type=${encodeURIComponent(type)}`);

      if (!res.ok) {
        const text = await res.text();
        alert(`Ошибка экспорта: ${text}`);
        return;
      }
      const date = new Date().toISOString().slice(0, 10);
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${label}_${date}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);
    } catch (e) {
      console.error(e);
      alert('Ошибка при экспорте кассет');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className="rounded-xl bg-blue-300 px-3 py-2 mt-2 disabled:bg-gray-400"
    >
      {loading ? 'Экспорт...' : `Экспорт (${label})`}
    </button>
  );
}