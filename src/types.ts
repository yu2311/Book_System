/** 一本书的领域模型。 */
export interface Book {
  id: string;
  title: string;
  /** 价格，单位元；以数字存储，展示时格式化。 */
  price: number;
  category: string;
  description: string;
}

/** 新增 / 编辑表单提交的数据（不含 id，id 由 store 生成）。 */
export type BookDraft = Omit<Book, 'id'>;

/** 列表排序字段。 */
export type SortField = 'title' | 'price' | 'category';

export type SortDir = 'asc' | 'desc';

export interface SortState {
  field: SortField;
  dir: SortDir;
}
