import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './index';

const selectItems = (state: RootState) => state.books.items;
export const selectSort = (state: RootState) => state.books.sort;

/** 按当前排序状态返回书籍列表（记忆化，避免无谓重渲染）。 */
export const selectSortedBooks = createSelector([selectItems, selectSort], (items, sort) => {
  if (!sort) return items;
  const sorted = [...items].sort((a, b) => {
    let cmp: number;
    if (sort.field === 'price') {
      cmp = a.price - b.price;
    } else {
      cmp = a[sort.field].localeCompare(b[sort.field], 'zh');
    }
    return sort.dir === 'asc' ? cmp : -cmp;
  });
  return sorted;
});

export const selectSelectedIds = (state: RootState) => state.books.selectedIds;
