import type { Book } from '../types';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { deleteBook, toggleSelect, toggleSelectAll } from '../store/booksSlice';
import { selectSelectedIds, selectSortedBooks } from '../store/selectors';

interface BookListProps {
  /** 点击某一行（非勾选/删除区域）触发编辑。 */
  onEdit: (book: Book) => void;
}

const formatPrice = (n: number) =>
  `¥${n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** 主列表：展示书名 / 价格 / 分类 / 删除按钮，支持勾选与点击编辑。 */
export function BookList({ onEdit }: BookListProps) {
  const dispatch = useAppDispatch();
  const books = useAppSelector(selectSortedBooks);
  const selectedIds = useAppSelector(selectSelectedIds);

  const allChecked = books.length > 0 && selectedIds.length === books.length;

  if (books.length === 0) {
    return <p className="empty">暂无书籍，点击右上角「添加书籍」开始。</p>;
  }

  return (
    <table className="book-table">
      <thead>
        <tr>
          <th className="col-check">
            <input
              type="checkbox"
              checked={allChecked}
              onChange={(e) => dispatch(toggleSelectAll(e.target.checked))}
              aria-label="全选"
            />
          </th>
          <th>书名</th>
          <th className="col-price">价格</th>
          <th className="col-category">分类</th>
          <th className="col-action">操作</th>
        </tr>
      </thead>
      <tbody>
        {books.map((book) => (
          <tr key={book.id} className="book-row" onClick={() => onEdit(book)}>
            <td className="col-check" onClick={(e) => e.stopPropagation()}>
              <input
                type="checkbox"
                checked={selectedIds.includes(book.id)}
                onChange={() => dispatch(toggleSelect(book.id))}
                aria-label={`选择 ${book.title}`}
              />
            </td>
            <td>
              <span className="book-title">{book.title}</span>
              {book.description && <span className="book-desc">{book.description}</span>}
            </td>
            <td className="col-price">{formatPrice(book.price)}</td>
            <td className="col-category">
              <span className="tag">{book.category}</span>
            </td>
            <td className="col-action" onClick={(e) => e.stopPropagation()}>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => {
                  if (window.confirm(`确定删除《${book.title}》？`)) {
                    dispatch(deleteBook(book.id));
                  }
                }}
              >
                删除
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
