import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';
import type { Book, BookDraft, SortState } from '../types';

interface BooksState {
  items: Book[];
  /** 已勾选（用于批量删除）的书籍 id 集合。 */
  selectedIds: string[];
  /** 当前排序；null 表示保持插入顺序。 */
  sort: SortState | null;
}

/** 预置几条示例数据，便于打开即看到效果。 */
const seed: Book[] = [
  { id: nanoid(), title: '深入理解计算机系统', price: 139, category: '计算机', description: '经典 CSAPP，从程序员视角讲解计算机系统。' },
  { id: nanoid(), title: '小王子', price: 28, category: '文学', description: '献给每一个曾经是孩子的大人。' },
  { id: nanoid(), title: '人类简史', price: 68, category: '历史', description: '从认知革命到科学革命的宏大叙事。' },
];

const initialState: BooksState = {
  items: seed,
  selectedIds: [],
  sort: null,
};

const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    addBook: {
      reducer(state, action: PayloadAction<Book>) {
        state.items.push(action.payload);
      },
      // prepare 负责生成 id，让组件只关心表单字段。
      prepare(draft: BookDraft) {
        return { payload: { id: nanoid(), ...draft } satisfies Book };
      },
    },

    updateBook(state, action: PayloadAction<Book>) {
      const idx = state.items.findIndex((b) => b.id === action.payload.id);
      if (idx !== -1) {
        state.items[idx] = action.payload;
      }
    },

    deleteBook(state, action: PayloadAction<string>) {
      state.items = state.items.filter((b) => b.id !== action.payload);
      state.selectedIds = state.selectedIds.filter((id) => id !== action.payload);
    },

    // —— 加分项：批量删除 ——
    toggleSelect(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.selectedIds = state.selectedIds.includes(id)
        ? state.selectedIds.filter((x) => x !== id)
        : [...state.selectedIds, id];
    },

    toggleSelectAll(state, action: PayloadAction<boolean>) {
      state.selectedIds = action.payload ? state.items.map((b) => b.id) : [];
    },

    deleteSelected(state) {
      const set = new Set(state.selectedIds);
      state.items = state.items.filter((b) => !set.has(b.id));
      state.selectedIds = [];
    },

    // —— 加分项：排序 ——
    setSort(state, action: PayloadAction<SortState | null>) {
      state.sort = action.payload;
    },
  },
});

export const {
  addBook,
  updateBook,
  deleteBook,
  toggleSelect,
  toggleSelectAll,
  deleteSelected,
  setSort,
} = booksSlice.actions;

export default booksSlice.reducer;
