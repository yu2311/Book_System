# 线上图书系统（Book System）

一个无后端的单页面图书管理应用（SPA）。书店老板可以添加、编辑、删除书目，
所有数据保存在前端（Redux store）中。

> 佛山迈丹娜科技 — 综合开发者考试 · 任务二

**在线预览**：部署后地址为 `https://yu2311.github.io/Book_System/`

---

## 技术栈

| 技术 | 用途 | 选型理由 |
| --- | --- | --- |
| **TypeScript** | 全量类型 | 题目硬性要求 |
| **Redux Toolkit** | 状态管理 | 题目要求用 Redux；RTK 是官方现代写法，用 `createSlice` 免去老式 action/reducer 样板，内置 Immer 可写「看似可变」的不可变更新 |
| **React 18** | 视图层 | 与 Redux 生态契合最成熟，组件化清晰 |
| **Vite 5** | 构建/开发 | 启动与 HMR 极快，构建产物现代轻量 |

> 选型原则：贴合题目（TS + Redux），同时避免过时与繁琐——RTK 取代手写 Redux 样板，Vite 取代 CRA/Webpack 老脚手架。

---

## 功能清单

### 核心要求
- ✅ 主页面以表格展示每本书的 **书名 / 价格 / 分类**，每行带 **删除按钮**
- ✅ 顶部 **「添加书籍」** 按钮
- ✅ **添加弹窗**：输入书名、价格、分类、描述，提交后加入列表
- ✅ **点击书籍行 → 编辑弹窗**：可修改书名/价格/分类/描述，保存后更新主页面；弹窗内含删除按钮
- ✅ 无后端，数据全部保存在前端 Redux store

### 加分项
- ✅ **Checkbox 批量删除**（支持表头全选）
- ✅ **排序**：按书名 / 价格 / 分类 升降序
- ✅ **GitHub Pages 部署**（GitHub Actions 自动构建发布）
- ✅ 表单校验、空状态提示、删除二次确认、Esc/点遮罩关闭弹窗等体验细节

---

## 本地运行

```bash
npm install      # 安装依赖
npm run dev      # 启动开发服务器（默认 http://localhost:5173/Book_System/）
npm run build    # 类型检查 + 生产构建到 dist/
npm run preview  # 本地预览构建产物
```

---

## 目录结构

```
Book_System/
├── src/
│   ├── main.tsx                  # 入口：挂载 React + Redux Provider
│   ├── App.tsx                   # 顶层：组合工具栏/列表/弹窗，管理弹窗开闭
│   ├── types.ts                  # Book / BookDraft / 排序等类型
│   ├── index.css                 # 全部样式
│   ├── store/
│   │   ├── index.ts              # configureStore + RootState/AppDispatch 类型
│   │   ├── hooks.ts              # 带类型的 useAppDispatch / useAppSelector
│   │   ├── booksSlice.ts         # 书籍状态与所有 reducer（增删改/批量/排序）
│   │   └── selectors.ts          # 记忆化的「排序后列表」等选择器
│   └── components/
│       ├── Toolbar.tsx           # 添加按钮 + 排序下拉 + 批量删除
│       ├── BookList.tsx          # 主表格（含勾选、点击编辑、行内删除）
│       ├── Modal.tsx             # 通用弹窗（遮罩/Esc 关闭）
│       └── BookFormModal.tsx     # 添加/编辑共用的表单弹窗
├── .github/workflows/deploy.yml  # GitHub Pages 自动部署
├── vite.config.ts                # base 指向仓库名以适配 Pages
└── package.json
```

---

## 架构说明

### 状态管理（Redux）

所有书籍数据是唯一数据源，保存在 `books` slice：

```ts
interface BooksState {
  items: Book[];          // 全部书籍
  selectedIds: string[];  // 勾选项（批量删除用）
  sort: SortState | null; // 当前排序
}
```

- **增 / 删 / 改**：`addBook` / `deleteBook` / `updateBook`，`addBook` 用 `prepare` 自动生成 id；
- **批量删除**：`toggleSelect` / `toggleSelectAll` / `deleteSelected`；
- **排序**：`setSort` 只存「排序意图」，真正的排序在 `selectSortedBooks` 选择器里用
  `createSelector` 记忆化计算——状态保持精简，派生数据按需推导。

### 组件职责

- `App` 只管「当前打开哪个弹窗」（用一个判别联合 `ModalState` 表达 closed/add/edit）；
- 增删改查的真实逻辑全部 dispatch 给 store，组件保持「薄」；
- 添加与编辑复用同一个 `BookFormModal`，通过是否传入 `book` 区分两种模式，避免重复表单代码。

---

## 部署到 GitHub Pages

仓库已内置 `.github/workflows/deploy.yml`。首次使用只需在 GitHub 仓库
**Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**，
之后每次推送到 `main` 会自动构建并发布到
`https://yu2311.github.io/Book_System/`。

> `vite.config.ts` 中的 `base: '/Book_System/'` 用于让资源路径匹配 Pages 的子路径。
