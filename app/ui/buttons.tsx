
import Link from 'next/link';
import { deleteCassette } from '../lib/action';
// import { deleteInvoice } from '@/app/lib/action';

export function CreateCassette() {
  return (
    <Link
      href="/db/create"
      className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-500 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      <span className="hidden md:block">Добавить запись</span>{' '}
    </Link>
  );
}

export function UpdateCassette({ id }: { id: string }) {
  
  return (
    <Link
      href={`/db/edit/${id}`}
      className="rounded-md border p-2 hover:bg-gray-100"
    > 
    Редактировать
    </Link>
  );
}

export function DeleteCassette({ id }: { id: string }) {
  const deleteInvoiceWithId = deleteCassette.bind(null, id);
  return (
    <form action={deleteInvoiceWithId}>
      <button type="submit" className="rounded-md border p-2 hover:bg-gray-100">
        <span className="">Удалить</span>
      </button>
    </form>
  );
}
