import { useEffect, useState, type FormEvent } from 'react';
import type { Book, BookDraft } from '../types';
import { Modal } from './Modal';

interface BookFormModalProps {
  open: boolean;
  /** 传入则为「编辑」模式；不传为「新增」模式。 */
  book?: Book | null;
  onClose: () => void;
  onSubmit: (draft: BookDraft) => void;
  /** 仅编辑模式提供：删除当前书籍。 */
  onDelete?: () => void;
}

const empty: BookDraft = { title: '', price: 0, category: '', description: '' };

/** 新增 / 编辑共用的表单弹窗。 */
export function BookFormModal({ open, book, onClose, onSubmit, onDelete }: BookFormModalProps) {
  const isEdit = Boolean(book);
  const [form, setForm] = useState<BookDraft>(empty);
  const [error, setError] = useState('');

  // 每次打开时用传入的 book 初始化表单。
  useEffect(() => {
    if (open) {
      setForm(book ? { title: book.title, price: book.price, category: book.category, description: book.description } : empty);
      setError('');
    }
  }, [open, book]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const title = form.title.trim();
    const category = form.category.trim();
    if (!title) return setError('请填写书名');
    if (!category) return setError('请填写分类');
    if (Number.isNaN(form.price) || form.price < 0) return setError('价格需为非负数字');
    onSubmit({ ...form, title, category, description: form.description.trim() });
  };

  return (
    <Modal open={open} title={isEdit ? '编辑书籍' : '添加书籍'} onClose={onClose}>
      <form className="book-form" onSubmit={handleSubmit}>
        <label>
          书名
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="例如：深入理解计算机系统"
            autoFocus
          />
        </label>

        <div className="form-row">
          <label>
            价格（元）
            <input
              type="number"
              min="0"
              step="0.01"
              value={Number.isNaN(form.price) ? '' : form.price}
              onChange={(e) => setForm({ ...form, price: e.target.valueAsNumber })}
            />
          </label>
          <label>
            分类
            <input
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="例如：计算机"
            />
          </label>
        </div>

        <label>
          描述
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="一句话简介（可选）"
          />
        </label>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          {isEdit && onDelete && (
            <button type="button" className="btn btn-danger btn-ghost" onClick={onDelete}>
              删除
            </button>
          )}
          <span className="spacer" />
          <button type="button" className="btn" onClick={onClose}>
            取消
          </button>
          <button type="submit" className="btn btn-primary">
            {isEdit ? '保存' : '添加'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
