'use client';

import { useActionState } from 'react';
import { importCassettesFromTxt, ImportResult } from '../lib/import';
import { Button } from './input';

const initialState: ImportResult = { inserted: 0, failed: 0, duplicates: 0, errors: [] };

type Props = {
  cassetteType: string;        // 'slim' | 'round' | 'slot' и т.п.
  label?: string;              // текст на кнопке
  className?: string;
};

export function ImportTxtButton({ cassetteType, label, className }: Props) {
  const [state, formAction] = useActionState(importCassettesFromTxt, initialState);

  return (
    <form action={formAction} className={className ?? 'space-y-2'}>
      <input type="hidden" name="type" value={cassetteType} />

      <div className="flex items-center gap-2">
        <input
          type="file"
          name="file"
          accept=".txt"
          required
          className="block text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50"
        />
        <Button type="submit">
          {label ?? 'Импорт из файла'}
        </Button>
      </div>

      <div aria-live="polite" aria-atomic="true" className="text-xs text-gray-600">
        {(state.inserted > 0 || state.failed > 0 || state.duplicates > 0 ) && (
          <span>
            Добавлено: {state.inserted}, ошибок: {state.failed}, Дубликатов: {state.duplicates}
          </span>
        )}
        {state.errors.length > 0 && (
          <ul className="mt-1 text-red-600 list-disc list-inside max-h-24 overflow-auto">
            {state.errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        )}
      </div>
    </form>
  );
}