import type { SortField } from '../types';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { deleteSelected, setSort } from '../store/booksSlice';
import { selectSelectedIds, selectSort } from '../store/selectors';

interface ToolbarProps {
  onAdd: () => void;
}

const sortOptions: { value: string; label: string }[] = [
  { value: '', label: '默认顺序' },
  { value: 'title:asc', label: '书名 ↑' },
  { value: 'title:desc', label: '书名 ↓' },
  { value: 'price:asc', label: '价格 ↑' },
  { value: 'price:desc', label: '价格 ↓' },
  { value: 'category:asc', label: '分类 ↑' },
  { value: 'category:desc', label: '分类 ↓' },
];

/** 顶部工具栏：添加按钮、排序选择、批量删除。 */
export function Toolbar({ onAdd }: ToolbarProps) {
  const dispatch = useAppDispatch();
  const selectedIds = useAppSelector(selectSelectedIds);
  const sort = useAppSelector(selectSort);

  const sortValue = sort ? `${sort.field}:${sort.dir}` : '';

  const handleSortChange = (value: string) => {
    if (!value) return dispatch(setSort(null));
    const [field, dir] = value.split(':') as [SortField, 'asc' | 'desc'];
    dispatch(setSort({ field, dir }));
  };

  const handleBatchDelete = () => {
    if (selectedIds.length === 0) return;
    if (window.confirm(`确定删除选中的 ${selectedIds.length} 本书？`)) {
      dispatch(deleteSelected());
    }
  };

  return (
    <div className="toolbar">
      <button className="btn btn-primary" onClick={onAdd}>
        ＋ 添加书籍
      </button>

      <div className="toolbar-right">
        <label className="sort-label">
          排序
          <select value={sortValue} onChange={(e) => handleSortChange(e.target.value)}>
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>

        <button
          className="btn btn-danger"
          disabled={selectedIds.length === 0}
          onClick={handleBatchDelete}
        >
          批量删除{selectedIds.length > 0 ? `（${selectedIds.length}）` : ''}
        </button>
      </div>
    </div>
  );
}
