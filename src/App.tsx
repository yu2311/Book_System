import { useState } from 'react';
import type { Book, BookDraft } from './types';
import { useAppDispatch } from './store/hooks';
import { addBook, updateBook, deleteBook } from './store/booksSlice';
import { Toolbar } from './components/Toolbar';
import { BookList } from './components/BookList';
import { BookFormModal } from './components/BookFormModal';

type ModalState = { mode: 'closed' } | { mode: 'add' } | { mode: 'edit'; book: Book };

export default function App() {
  const dispatch = useAppDispatch();
  const [modal, setModal] = useState<ModalState>({ mode: 'closed' });

  const close = () => setModal({ mode: 'closed' });

  const handleSubmit = (draft: BookDraft) => {
    if (modal.mode === 'add') {
      dispatch(addBook(draft));
    } else if (modal.mode === 'edit') {
      dispatch(updateBook({ id: modal.book.id, ...draft }));
    }
    close();
  };

  const handleDelete = () => {
    if (modal.mode === 'edit' && window.confirm(`确定删除《${modal.book.title}》？`)) {
      dispatch(deleteBook(modal.book.id));
      close();
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📚 线上图书系统</h1>
        <p className="subtitle">在线书店管理 · 添加、编辑、删除你的书目</p>
      </header>

      <main className="container">
        <Toolbar onAdd={() => setModal({ mode: 'add' })} />
        <BookList onEdit={(book) => setModal({ mode: 'edit', book })} />
      </main>

      <BookFormModal
        open={modal.mode !== 'closed'}
        book={modal.mode === 'edit' ? modal.book : null}
        onClose={close}
        onSubmit={handleSubmit}
        onDelete={modal.mode === 'edit' ? handleDelete : undefined}
      />
    </div>
  );
}
