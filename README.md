<p align="center">
  <a href="https://www.npmjs.com/package/blockui"><img src="https://img.shields.io/npm/v/blockui?style=flat-square&color=0ea5e9" alt="npm version" /></a>
  <a href="https://github.com/gitstq/BlockUI/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/blockui?style=flat-square&color=22c55e" alt="license" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-Ready-3178c6?style=flat-square&logo=typescript" alt="TypeScript" /></a>
  <a href="https://github.com/gitstq/BlockUI/actions"><img src="https://img.shields.io/github/actions/workflow/status/gitstq/BlockUI/ci.yml?style=flat-square&color=8b5cf6" alt="Build Status" /></a>
  <a href="https://bundlephobia.com/package/blockui"><img src="https://img.shields.io/bundlephobia/zero/blockui?style=flat-square&color=f59e0b" alt="zero deps" /></a>
</p>

<h1 align="center">🧱 BlockUI</h1>

<p align="center">
  <b>Premium data-dense component library for React + Tailwind CSS</b><br/>
  Copy-paste ready · Fully typed · Zero runtime deps
</p>

<p align="center">
  <a href="#lang-zh-cn">简体中文</a> ·
  <a href="#lang-zh-tw">繁體中文</a> ·
  <a href="#lang-en">English</a> ·
  <a href="#lang-ja">日本語</a>
</p>

---

<a id="lang-zh-cn"></a>

# 🧱 BlockUI — 高密度数据组件库

## 🎉 项目简介

> **一句话定位**：为中后台场景打造的高密度数据组件库，开箱即用、完全类型化、零运行时依赖。

在构建数据密集型应用时，开发者往往面临以下痛点：

- **组件库太重**：动辄数百 KB 的运行时依赖，拖慢首屏加载
- **定制成本高**：主题系统复杂，改个配色要翻遍文档
- **类型体验差**：泛型推断不完整，`any` 到处飞
- **中后台不适配**：面向 C 端设计的组件，数据密度不够

**BlockUI** 正是为解决这些问题而生。我们聚焦于数据密集型场景（后台管理、数据分析、内部工具），提供 10 个精心打磨的组件，覆盖表格、表单、筛选、图表、布局等核心需求。每个组件都遵循「**复制即用**」的设计理念——不需要配置文件，不需要 Provider 包裹，不需要学习自定义 DSL。

### 🏆 差异化亮点

| 特性 | BlockUI | 其他方案 |
|------|---------|----------|
| 运行时依赖 | **0**（仅 React peer dep） | 5~20+ |
| 主题方案 | **CSS 变量**，Tailwind 原生 | 自定义 Provider / CSS-in-JS |
| 类型推断 | **完整泛型推导**，无需手动标注 | 部分支持或需手动 cast |
| 包体积 | **Tree-shakeable ESM**，按需引入 | 全量引入或分割不彻底 |
| 设计定位 | **数据密集型**中后台场景 | 通用 / C 端优先 |

---

## ✨ 核心特性

- 🎨 **CSS 自定义属性主题**：通过 CSS 变量实现亮色/暗色模式切换，与 Tailwind 完美融合
- 📦 **零运行时依赖**：仅将 React 作为 peer dependency，不引入任何第三方运行时包
- 🔧 **完整 TypeScript 类型推断**：泛型推导贯穿 API 设计，IDE 自动补全体验一流
- ♿ **无障碍访问**：内置 ARIA 属性、键盘导航、焦点管理，符合 WAI-ARIA 规范
- 🌍 **暗色模式内置**：基于 CSS 变量的 dark mode，一行代码切换
- ⚡ **Tree-shakeable**：ESM + CJS 双格式输出，未使用的组件不会打包进产物
- 🧪 **测试覆盖**：20+ 单元测试，基于 Vitest，CI 全量通过
- 📐 **高密度设计**：专为数据密集型场景优化，信息密度远超通用组件库

---

## 🚀 快速开始

### 安装

```bash
# npm
npm install blockui

# pnpm（推荐）
pnpm add blockui

# yarn
yarn add blockui
```

### 前置条件

- React >= 18.0.0
- Tailwind CSS >= 4.0（用于样式工具类，组件本身不强制依赖）

### 基础使用

```tsx
import { DataTable } from 'blockui';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const columns = [
  { key: 'id' as const, label: 'ID', sortable: true },
  { key: 'name' as const, label: '姓名', sortable: true },
  { key: 'email' as const, label: '邮箱' },
  { key: 'role' as const, label: '角色', filterable: true },
];

const data: User[] = [
  { id: 1, name: '张三', email: 'zhangsan@example.com', role: '管理员' },
  { id: 2, name: '李四', email: 'lisi@example.com', role: '编辑' },
];

export default function UserPage() {
  return (
    <DataTable
      columns={columns}
      data={data}
      pagination={{ pageSize: 10 }}
      onRowClick={(row) => console.log('选中行:', row)}
    />
  );
}
```

---

## 📖 详细使用指南

### 1. DataTable — 高级数据表格

支持排序、筛选、分页、行选择、虚拟滚动的全能数据表格。

```tsx
import { DataTable, type Column } from 'blockui';

interface Order {
  id: string;
  product: string;
  amount: number;
  status: 'pending' | 'shipped' | 'delivered';
  createdAt: string;
}

const columns: Column<Order>[] = [
  { key: 'id', label: '订单号', sortable: true, width: '120px' },
  { key: 'product', label: '商品名称', sortable: true },
  {
    key: 'amount',
    label: '金额',
    sortable: true,
    render: (val) => `¥${val.toLocaleString()}`,
  },
  {
    key: 'status',
    label: '状态',
    filterable: true,
    render: (val) => {
      const map = { pending: '待发货', shipped: '运输中', delivered: '已送达' };
      return map[val];
    },
  },
  { key: 'createdAt', label: '创建时间', sortable: true },
];

export function OrderTable({ data }: { data: Order[] }) {
  return (
    <DataTable
      columns={columns}
      data={data}
      rowSelection
      virtualScroll={{ itemHeight: 48, overscan: 5 }}
      pagination={{ pageSize: 20 }}
      onSort={(key, dir) => console.log(`排序: ${key} ${dir}`)}
      onFilter={(key, value) => console.log(`筛选: ${key} = ${value}`)}
      onSelectionChange={(selected) => console.log('已选:', selected)}
    />
  );
}
```

**核心能力**：
- `sortable`：列级排序，支持单列和多列
- `filterable`：列级筛选，内置 15 种操作符
- `virtualScroll`：万行数据流畅渲染
- `rowSelection`：复选框行选择，支持全选/反选
- `render`：自定义单元格渲染

---

### 2. SchemaForm — JSON Schema 驱动表单

通过 JSON Schema 定义表单结构，自动生成表单 UI 并处理校验。

```tsx
import { SchemaForm } from 'blockui';

const schema = {
  type: 'object',
  properties: {
    username: {
      type: 'string',
      title: '用户名',
      minLength: 3,
      maxLength: 20,
    },
    email: {
      type: 'string',
      title: '邮箱',
      format: 'email',
    },
    role: {
      type: 'string',
      title: '角色',
      enum: ['admin', 'editor', 'viewer'],
      enumNames: ['管理员', '编辑', '访客'],
    },
    notify: {
      type: 'boolean',
      title: '发送通知',
      default: true,
    },
  },
  required: ['username', 'email'],
};

export function UserForm() {
  const handleSubmit = (values: Record<string, unknown>) => {
    console.log('表单提交:', values);
  };

  return (
    <SchemaForm
      schema={schema}
      layout="vertical"
      onSubmit={handleSubmit}
      conditionalFields={{
        notify: {
          true: [{
            key: 'notifyChannel',
            type: 'string',
            title: '通知渠道',
            enum: ['email', 'sms', 'webhook'],
          }],
        },
      }}
    />
  );
}
```

**核心能力**：
- `layout`：支持 `horizontal` / `vertical` / `inline` 三种布局
- `conditionalFields`：条件字段，根据其他字段值动态显示
- `validateOnChange`：实时校验，错误信息即时反馈
- 完整的 JSON Schema Draft 7 支持

---

### 3. FilterBar — 可组合筛选条件栏

声明式定义筛选条件，支持 15 种操作符。

```tsx
import { FilterBar } from 'blockui';

const filters = [
  {
    key: 'status',
    label: '状态',
    type: 'select' as const,
    options: [
      { label: '全部', value: '' },
      { label: '活跃', value: 'active' },
      { label: '禁用', value: 'disabled' },
    ],
  },
  {
    key: 'amount',
    label: '金额',
    type: 'number' as const,
    operators: ['eq', 'ne', 'gt', 'lt', 'gte', 'lte', 'between'],
  },
  {
    key: 'createdAt',
    label: '创建时间',
    type: 'date' as const,
    operators: ['eq', 'between', 'before', 'after'],
  },
  {
    key: 'name',
    label: '名称',
    type: 'text' as const,
    operators: ['contains', 'startsWith', 'endsWith', 'eq'],
  },
];

export function ProductFilterBar() {
  return (
    <FilterBar
      filters={filters}
      onFilterChange={(conditions) => {
        console.log('筛选条件:', conditions);
        // conditions: [{ key: 'status', operator: 'eq', value: 'active' }, ...]
      }}
      defaultValues={[{ key: 'status', operator: 'eq', value: 'active' }]}
    />
  );
}
```

**支持的 15 种操作符**：
`eq` · `ne` · `gt` · `lt` · `gte` · `lte` · `contains` · `notContains` · `startsWith` · `endsWith` · `between` · `in` · `notIn` · `before` · `after`

---

### 4. StatCard — 数据统计卡片

带趋势指标的数据展示卡片。

```tsx
import { StatCard } from 'blockui';

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="总营收"
        value="¥1,234,567"
        trend={{ value: 12.5, direction: 'up' }}
        description="较上月增长"
      />
      <StatCard
        title="活跃用户"
        value="8,432"
        trend={{ value: 3.2, direction: 'up' }}
        description="日均活跃"
      />
      <StatCard
        title="转化率"
        value="24.8%"
        trend={{ value: 1.5, direction: 'down' }}
        description="较上周下降"
        trendColor="red"
      />
      <StatCard
        title="工单处理"
        value="156"
        trend={{ value: 0, direction: 'flat' }}
        description="今日待处理"
      />
    </div>
  );
}
```

---

### 5. ChartPanel — 图表容器面板

为图表组件提供统一的容器，内置加载态和空态处理。

```tsx
import { ChartPanel } from 'blockui';

export function RevenueChart() {
  const { data, loading, error } = useRevenueData();

  return (
    <ChartPanel
      title="营收趋势"
      subtitle="最近 30 天"
      loading={loading}
      empty={!data?.length}
      error={error}
      onRetry={() => refetch()}
      actions={<button>导出</button>}
    >
      {/* 你的图表组件，如 ECharts / Recharts / Chart.js */}
      <MyLineChart data={data} />
    </ChartPanel>
  );
}
```

---

### 6. SidebarLayout — 可折叠侧边栏布局

开箱即用的侧边栏 + 内容区布局方案。

```tsx
import { SidebarLayout } from 'blockui';

const menuItems = [
  { key: 'dashboard', label: '仪表盘', icon: '📊' },
  { key: 'users', label: '用户管理', icon: '👥' },
  { key: 'orders', label: '订单管理', icon: '📦' },
  { key: 'settings', label: '系统设置', icon: '⚙️' },
];

export function AppLayout() {
  return (
    <SidebarLayout
      sidebar={{
        title: '管理后台',
        items: menuItems,
        collapsible: true,
        defaultCollapsed: false,
        width: '240px',
        collapsedWidth: '64px',
      }}
      header={{
        title: '用户管理',
        actions: <UserAvatar />,
      }}
      activeKey="users"
      onMenuClick={(key) => console.log('导航:', key)}
    >
      {/* 页面内容 */}
      <UserManagementPage />
    </SidebarLayout>
  );
}
```

---

### 7. CommandPalette — 命令面板

Spotlight 风格的全局命令面板，支持键盘导航（⌘K / Ctrl+K）。

```tsx
import { CommandPalette } from 'blockui';

const commands = [
  { id: 'nav-users', label: '前往用户管理', category: '导航', shortcut: 'G U' },
  { id: 'nav-orders', label: '前往订单管理', category: '导航', shortcut: 'G O' },
  { id: 'create-user', label: '新建用户', category: '操作', shortcut: 'C' },
  { id: 'toggle-theme', label: '切换主题', category: '设置' },
  { id: 'export-data', label: '导出数据', category: '操作', shortcut: 'E' },
];

export function App() {
  const [open, setOpen] = useState(false);

  // 全局快捷键监听
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      <button onClick={() => setOpen(true)}>⌘K 命令面板</button>
      <CommandPalette
        open={open}
        onClose={() => setOpen(false)}
        commands={commands}
        onCommand={(cmd) => console.log('执行命令:', cmd.id)}
        placeholder="搜索命令..."
      />
    </>
  );
}
```

---

### 8. EmptyState — 空状态占位

优雅地展示空数据状态，支持自定义操作按钮。

```tsx
import { EmptyState } from 'blockui';

export function EmptyProducts() {
  return (
    <EmptyState
      title="暂无商品"
      description="点击下方按钮添加你的第一个商品"
      icon="📦"
      actions={[
        {
          label: '添加商品',
          variant: 'primary',
          onClick: () => navigate('/products/new'),
        },
        {
          label: '导入商品',
          variant: 'secondary',
          onClick: () => navigate('/products/import'),
        },
      ]}
    />
  );
}
```

---

### 9. ErrorBoundary — React 错误边界

捕获子组件树中的 JavaScript 错误，展示降级 UI。

```tsx
import { ErrorBoundary } from 'blockui';

export function SafeDashboard() {
  return (
    <ErrorBoundary
      fallback={({ error, resetErrorBoundary }) => (
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
          <h2 className="text-xl font-semibold text-red-600">页面出错了</h2>
          <p className="text-gray-500">{error.message}</p>
          <button
            onClick={resetErrorBoundary}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            重试
          </button>
        </div>
      )}
      onError={(error, info) => {
        // 上报错误到监控系统
        trackError(error, info.componentStack);
      }}
    >
      <DashboardContent />
    </ErrorBoundary>
  );
}
```

---

### 10. ConfirmDialog — 确认对话框

支持 danger / warning 变体的确认弹窗。

```tsx
import { ConfirmDialog } from 'blockui';

export function DangerZone() {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleDelete = async () => {
    await deleteAccount();
    setConfirmOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setConfirmOpen(true)}
        className="px-4 py-2 bg-red-500 text-white rounded-lg"
      >
        删除账户
      </button>
      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        title="确认删除"
        message="此操作不可撤销，所有数据将被永久删除。确定要继续吗？"
        variant="danger"
        confirmText="确认删除"
        cancelText="取消"
      />
    </>
  );
}
```

---

## 💡 设计理念与路线图

### 设计理念

1. **数据优先**：每个组件都围绕「如何更好地展示和操作数据」来设计
2. **渐进增强**：基础用法零配置，高级功能按需开启
3. **类型安全**：TypeScript 不是可选的附加项，而是 API 设计的起点
4. **样式无关**：通过 CSS 变量暴露主题接口，不绑定任何设计系统
5. **可组合性**：组件之间可以自由组合，不强制全家桶引入

### 路线图

- [ ] **v1.1** — DataTable 新增列固定、行拖拽排序
- [ ] **v1.2** — SchemaForm 支持异步校验、文件上传字段
- [ ] **v1.3** — 新增 DatePicker、TimePicker 组件
- [ ] **v2.0** — 可视化主题编辑器、Figma 设计稿同步
- [ ] **v2.1** — Vue 3 适配层

---

## 📦 构建与部署

### 本地开发

```bash
# 克隆仓库
git clone https://github.com/gitstq/BlockUI.git
cd BlockUI

# 安装依赖
pnpm install

# 启动开发模式（监听文件变更）
pnpm dev

# 运行测试
pnpm test

# 运行测试并查看覆盖率
pnpm test:coverage
```

### 构建产物

```bash
# 构建库
pnpm build
```

构建产物目录结构：

```
dist/
├── index.cjs          # CommonJS 格式
├── index.mjs          # ES Module 格式
├── index.d.ts         # TypeScript 类型声明
└── components/        # 各组件独立入口（tree-shaking）
    ├── DataTable/
    ├── SchemaForm/
    └── ...
```

### 发布到 npm

```bash
# 更新版本号
pnpm version patch  # 或 minor / major

# 发布
pnpm publish
```

---

## 🤝 参与贡献

我们欢迎任何形式的贡献！无论是提交 Bug、改进文档，还是贡献新组件。

### 贡献流程

1. **Fork** 本仓库
2. 创建特性分支：`git checkout -b feature/my-new-feature`
3. 提交变更：`git commit -m 'feat: add new feature'`
4. 推送分支：`git push origin feature/my-new-feature`
5. 提交 **Pull Request**

### Commit 规范

遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

- `feat:` 新功能
- `fix:` 修复 Bug
- `docs:` 文档变更
- `style:` 代码格式（不影响逻辑）
- `refactor:` 重构
- `test:` 测试相关
- `chore:` 构建/工具链变更

### 开发环境要求

- Node.js >= 18
- pnpm >= 8
- React >= 18

---

## 📄 许可证

[MIT](https://github.com/gitstq/BlockUI/blob/main/LICENSE) © BlockUI Contributors

---

<a id="lang-zh-tw"></a>

# 🧱 BlockUI — 高密度資料元件庫

## 🎉 專案簡介

> **一句話定位**：為中後台場景打造的高密度資料元件庫，開箱即用、完整型別推導、零執行期依賴。

在建構資料密集型應用時，開發者往往面臨以下痛點：

- **元件庫太重**：動輒數百 KB 的執行期依賴，拖慢首屏載入速度
- **客製成本高**：主題系統複雜，改個配色要翻遍文件
- **型別體驗差**：泛型推導不完整，`any` 到處飛
- **中後台不適配**：面向 C 端設計的元件，資料密度不夠

**BlockUI** 正是為解決這些問題而生。我們聚焦於資料密集型場景（後台管理、資料分析、內部工具），提供 10 個精心打磨的元件，涵蓋表格、表單、篩選、圖表、佈局等核心需求。每個元件都遵循「**複製即用**」的設計理念——不需要設定檔，不需要 Provider 包裹，不需要學習自訂 DSL。

### 🏆 差異化亮點

| 特性 | BlockUI | 其他方案 |
|------|---------|----------|
| 執行期依賴 | **0**（僅 React peer dep） | 5~20+ |
| 主題方案 | **CSS 變數**，Tailwind 原生 | 自訂 Provider / CSS-in-JS |
| 型別推導 | **完整泛型推導**，無需手動標註 | 部分支援或需手動 cast |
| 包體積 | **Tree-shakeable ESM**，按需引入 | 全量引入或分割不徹底 |
| 設計定位 | **資料密集型**中後台場景 | 通用 / C 端優先 |

---

## ✨ 核心特性

- 🎨 **CSS 自訂屬性主題**：透過 CSS 變數實現亮色/暗色模式切換，與 Tailwind 完美融合
- 📦 **零執行期依賴**：僅將 React 作為 peer dependency，不引入任何第三方執行期套件
- 🔧 **完整 TypeScript 型別推導**：泛型推導貫穿 API 設計，IDE 自動補全體驗一流
- ♿ **無障礙存取**：內建 ARIA 屬性、鍵盤導航、焦點管理，符合 WAI-ARIA 規範
- 🌍 **暗色模式內建**：基於 CSS 變數的 dark mode，一行程式碼切換
- ⚡ **Tree-shakeable**：ESM + CJS 雙格式輸出，未使用的元件不會打包進產物
- 🧪 **測試覆蓋**：20+ 單元測試，基於 Vitest，CI 全量通過
- 📐 **高密度設計**：專為資料密集型場景優化，資訊密度遠超通用元件庫

---

## 🚀 快速開始

### 安裝

```bash
# npm
npm install blockui

# pnpm（推薦）
pnpm add blockui

# yarn
yarn add blockui
```

### 前置條件

- React >= 18.0.0
- Tailwind CSS >= 4.0（用於樣式工具類，元件本身不強制依賴）

### 基礎使用

```tsx
import { DataTable } from 'blockui';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const columns = [
  { key: 'id' as const, label: 'ID', sortable: true },
  { key: 'name' as const, label: '姓名', sortable: true },
  { key: 'email' as const, label: '電子信箱' },
  { key: 'role' as const, label: '角色', filterable: true },
];

const data: User[] = [
  { id: 1, name: '張三', email: 'zhangsan@example.com', role: '管理員' },
  { id: 2, name: '李四', email: 'lisi@example.com', role: '編輯' },
];

export default function UserPage() {
  return (
    <DataTable
      columns={columns}
      data={data}
      pagination={{ pageSize: 10 }}
      onRowClick={(row) => console.log('選中行:', row)}
    />
  );
}
```

---

## 📖 詳細使用指南

### 1. DataTable — 進階資料表格

支援排序、篩選、分頁、行選擇、虛擬捲動的全能資料表格。

```tsx
import { DataTable, type Column } from 'blockui';

interface Order {
  id: string;
  product: string;
  amount: number;
  status: 'pending' | 'shipped' | 'delivered';
  createdAt: string;
}

const columns: Column<Order>[] = [
  { key: 'id', label: '訂單編號', sortable: true, width: '120px' },
  { key: 'product', label: '商品名稱', sortable: true },
  {
    key: 'amount',
    label: '金額',
    sortable: true,
    render: (val) => `¥${val.toLocaleString()}`,
  },
  {
    key: 'status',
    label: '狀態',
    filterable: true,
    render: (val) => {
      const map = { pending: '待出貨', shipped: '運送中', delivered: '已送達' };
      return map[val];
    },
  },
  { key: 'createdAt', label: '建立時間', sortable: true },
];

export function OrderTable({ data }: { data: Order[] }) {
  return (
    <DataTable
      columns={columns}
      data={data}
      rowSelection
      virtualScroll={{ itemHeight: 48, overscan: 5 }}
      pagination={{ pageSize: 20 }}
      onSort={(key, dir) => console.log(`排序: ${key} ${dir}`)}
      onFilter={(key, value) => console.log(`篩選: ${key} = ${value}`)}
      onSelectionChange={(selected) => console.log('已選:', selected)}
    />
  );
}
```

**核心能力**：
- `sortable`：欄位級排序，支援單欄和多欄
- `filterable`：欄位級篩選，內建 15 種操作符
- `virtualScroll`：萬行資料流暢渲染
- `rowSelection`：核取方塊行選擇，支援全選/反選
- `render`：自訂儲存格渲染

---

### 2. SchemaForm — JSON Schema 驅動表單

透過 JSON Schema 定義表單結構，自動生成表單 UI 並處理驗證。

```tsx
import { SchemaForm } from 'blockui';

const schema = {
  type: 'object',
  properties: {
    username: {
      type: 'string',
      title: '使用者名稱',
      minLength: 3,
      maxLength: 20,
    },
    email: {
      type: 'string',
      title: '電子信箱',
      format: 'email',
    },
    role: {
      type: 'string',
      title: '角色',
      enum: ['admin', 'editor', 'viewer'],
      enumNames: ['管理員', '編輯', '訪客'],
    },
    notify: {
      type: 'boolean',
      title: '發送通知',
      default: true,
    },
  },
  required: ['username', 'email'],
};

export function UserForm() {
  const handleSubmit = (values: Record<string, unknown>) => {
    console.log('表單提交:', values);
  };

  return (
    <SchemaForm
      schema={schema}
      layout="vertical"
      onSubmit={handleSubmit}
      conditionalFields={{
        notify: {
          true: [{
            key: 'notifyChannel',
            type: 'string',
            title: '通知管道',
            enum: ['email', 'sms', 'webhook'],
          }],
        },
      }}
    />
  );
}
```

**核心能力**：
- `layout`：支援 `horizontal` / `vertical` / `inline` 三種佈局
- `conditionalFields`：條件欄位，根據其他欄位值動態顯示
- `validateOnChange`：即時驗證，錯誤訊息即時回饋
- 完整的 JSON Schema Draft 7 支援

---

### 3. FilterBar — 可組合篩選條件列

宣告式定義篩選條件，支援 15 種操作符。

```tsx
import { FilterBar } from 'blockui';

const filters = [
  {
    key: 'status',
    label: '狀態',
    type: 'select' as const,
    options: [
      { label: '全部', value: '' },
      { label: '活躍', value: 'active' },
      { label: '停用', value: 'disabled' },
    ],
  },
  {
    key: 'amount',
    label: '金額',
    type: 'number' as const,
    operators: ['eq', 'ne', 'gt', 'lt', 'gte', 'lte', 'between'],
  },
  {
    key: 'createdAt',
    label: '建立時間',
    type: 'date' as const,
    operators: ['eq', 'between', 'before', 'after'],
  },
  {
    key: 'name',
    label: '名稱',
    type: 'text' as const,
    operators: ['contains', 'startsWith', 'endsWith', 'eq'],
  },
];

export function ProductFilterBar() {
  return (
    <FilterBar
      filters={filters}
      onFilterChange={(conditions) => {
        console.log('篩選條件:', conditions);
      }}
      defaultValues={[{ key: 'status', operator: 'eq', value: 'active' }]}
    />
  );
}
```

**支援的 15 種操作符**：
`eq` · `ne` · `gt` · `lt` · `gte` · `lte` · `contains` · `notContains` · `startsWith` · `endsWith` · `between` · `in` · `notIn` · `before` · `after`

---

### 4. StatCard — 資料統計卡片

帶趨勢指標的資料展示卡片。

```tsx
import { StatCard } from 'blockui';

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="總營收"
        value="¥1,234,567"
        trend={{ value: 12.5, direction: 'up' }}
        description="較上月成長"
      />
      <StatCard
        title="活躍使用者"
        value="8,432"
        trend={{ value: 3.2, direction: 'up' }}
        description="日均活躍"
      />
      <StatCard
        title="轉換率"
        value="24.8%"
        trend={{ value: 1.5, direction: 'down' }}
        description="較上週下降"
        trendColor="red"
      />
      <StatCard
        title="工單處理"
        value="156"
        trend={{ value: 0, direction: 'flat' }}
        description="今日待處理"
      />
    </div>
  );
}
```

---

### 5. ChartPanel — 圖表容器面板

為圖表元件提供統一的容器，內建載入態和空態處理。

```tsx
import { ChartPanel } from 'blockui';

export function RevenueChart() {
  const { data, loading, error } = useRevenueData();

  return (
    <ChartPanel
      title="營收趨勢"
      subtitle="最近 30 天"
      loading={loading}
      empty={!data?.length}
      error={error}
      onRetry={() => refetch()}
      actions={<button>匯出</button>}
    >
      <MyLineChart data={data} />
    </ChartPanel>
  );
}
```

---

### 6. SidebarLayout — 可折疊側邊欄佈局

開箱即用的側邊欄 + 內容區佈局方案。

```tsx
import { SidebarLayout } from 'blockui';

const menuItems = [
  { key: 'dashboard', label: '儀表板', icon: '📊' },
  { key: 'users', label: '使用者管理', icon: '👥' },
  { key: 'orders', label: '訂單管理', icon: '📦' },
  { key: 'settings', label: '系統設定', icon: '⚙️' },
];

export function AppLayout() {
  return (
    <SidebarLayout
      sidebar={{
        title: '管理後台',
        items: menuItems,
        collapsible: true,
        defaultCollapsed: false,
        width: '240px',
        collapsedWidth: '64px',
      }}
      header={{
        title: '使用者管理',
        actions: <UserAvatar />,
      }}
      activeKey="users"
      onMenuClick={(key) => console.log('導航:', key)}
    >
      <UserManagementPage />
    </SidebarLayout>
  );
}
```

---

### 7. CommandPalette — 命令面板

Spotlight 風格的全域命令面板，支援鍵盤導航（⌘K / Ctrl+K）。

```tsx
import { CommandPalette } from 'blockui';

const commands = [
  { id: 'nav-users', label: '前往使用者管理', category: '導航', shortcut: 'G U' },
  { id: 'nav-orders', label: '前往訂單管理', category: '導航', shortcut: 'G O' },
  { id: 'create-user', label: '新建使用者', category: '操作', shortcut: 'C' },
  { id: 'toggle-theme', label: '切換主題', category: '設定' },
  { id: 'export-data', label: '匯出資料', category: '操作', shortcut: 'E' },
];

export function App() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      <button onClick={() => setOpen(true)}>⌘K 命令面板</button>
      <CommandPalette
        open={open}
        onClose={() => setOpen(false)}
        commands={commands}
        onCommand={(cmd) => console.log('執行命令:', cmd.id)}
        placeholder="搜尋命令..."
      />
    </>
  );
}
```

---

### 8. EmptyState — 空狀態佔位

優雅地展示空資料狀態，支援自訂操作按鈕。

```tsx
import { EmptyState } from 'blockui';

export function EmptyProducts() {
  return (
    <EmptyState
      title="暫無商品"
      description="點擊下方按鈕新增你的第一個商品"
      icon="📦"
      actions={[
        {
          label: '新增商品',
          variant: 'primary',
          onClick: () => navigate('/products/new'),
        },
        {
          label: '匯入商品',
          variant: 'secondary',
          onClick: () => navigate('/products/import'),
        },
      ]}
    />
  );
}
```

---

### 9. ErrorBoundary — React 錯誤邊界

捕獲子元件樹中的 JavaScript 錯誤，展示降級 UI。

```tsx
import { ErrorBoundary } from 'blockui';

export function SafeDashboard() {
  return (
    <ErrorBoundary
      fallback={({ error, resetErrorBoundary }) => (
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
          <h2 className="text-xl font-semibold text-red-600">頁面出錯了</h2>
          <p className="text-gray-500">{error.message}</p>
          <button
            onClick={resetErrorBoundary}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            重試
          </button>
        </div>
      )}
      onError={(error, info) => {
        trackError(error, info.componentStack);
      }}
    >
      <DashboardContent />
    </ErrorBoundary>
  );
}
```

---

### 10. ConfirmDialog — 確認對話框

支援 danger / warning 變體的確認彈窗。

```tsx
import { ConfirmDialog } from 'blockui';

export function DangerZone() {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleDelete = async () => {
    await deleteAccount();
    setConfirmOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setConfirmOpen(true)}
        className="px-4 py-2 bg-red-500 text-white rounded-lg"
      >
        刪除帳戶
      </button>
      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        title="確認刪除"
        message="此操作不可撤銷，所有資料將被永久刪除。確定要繼續嗎？"
        variant="danger"
        confirmText="確認刪除"
        cancelText="取消"
      />
    </>
  );
}
```

---

## 💡 設計理念與路線圖

### 設計理念

1. **資料優先**：每個元件都圍繞「如何更好地展示和操作資料」來設計
2. **漸進增強**：基礎用法零配置，進階功能按需開啟
3. **型別安全**：TypeScript 不是可選的附加項，而是 API 設計的起點
4. **樣式無關**：透過 CSS 變數暴露主題介面，不綁定任何設計系統
5. **可組合性**：元件之間可以自由組合，不強制全家桶引入

### 路線圖

- [ ] **v1.1** — DataTable 新增欄位固定、行拖曳排序
- [ ] **v1.2** — SchemaForm 支援非同步驗證、檔案上傳欄位
- [ ] **v1.3** — 新增 DatePicker、TimePicker 元件
- [ ] **v2.0** — 視覺化主題編輯器、Figma 設計稿同步
- [ ] **v2.1** — Vue 3 适配層

---

## 📦 建置與部署

### 本地開發

```bash
# 克隆倉庫
git clone https://github.com/gitstq/BlockUI.git
cd BlockUI

# 安裝依賴
pnpm install

# 啟動開發模式（監聽檔案變更）
pnpm dev

# 執行測試
pnpm test

# 執行測試並查看覆蓋率
pnpm test:coverage
```

### 建置產物

```bash
# 建置元件庫
pnpm build
```

建置產物目錄結構：

```
dist/
├── index.cjs          # CommonJS 格式
├── index.mjs          # ES Module 格式
├── index.d.ts         # TypeScript 型別宣告
└── components/        # 各元件獨立入口（tree-shaking）
    ├── DataTable/
    ├── SchemaForm/
    └── ...
```

### 發佈到 npm

```bash
# 更新版本號
pnpm version patch  # 或 minor / major

# 發佈
pnpm publish
```

---

## 🤝 參與貢獻

我們歡迎任何形式的貢獻！無論是提交 Bug、改善文件，還是貢獻新元件。

### 貢獻流程

1. **Fork** 本倉庫
2. 建立特性分支：`git checkout -b feature/my-new-feature`
3. 提交變更：`git commit -m 'feat: add new feature'`
4. 推送分支：`git push origin feature/my-new-feature`
5. 提交 **Pull Request**

### Commit 規範

遵循 [Conventional Commits](https://www.conventionalcommits.org/) 規範：

- `feat:` 新功能
- `fix:` 修復 Bug
- `docs:` 文件變更
- `style:` 程式碼格式（不影響邏輯）
- `refactor:` 重構
- `test:` 測試相關
- `chore:` 建置/工具鏈變更

### 開發環境要求

- Node.js >= 18
- pnpm >= 8
- React >= 18

---

## 📄 授權條款

[MIT](https://github.com/gitstq/BlockUI/blob/main/LICENSE) © BlockUI Contributors

---

<a id="lang-en"></a>

# 🧱 BlockUI — Premium Data-Dense Component Library

## 🎉 Introduction

> **In a nutshell**: A high-density data component library purpose-built for admin panels and internal tools. Copy-paste ready, fully typed, zero runtime dependencies.

Building data-intensive applications comes with a recurring set of frustrations:

- **Bloated component libraries**: Hundreds of KB in runtime dependencies dragging down initial load times
- **Expensive customization**: Over-engineered theming systems that require reading through walls of documentation just to change a color
- **Poor type experience**: Incomplete generic inference, `any` types scattered everywhere, manual casting required
- **Wrong design focus**: Most libraries target consumer-facing products where data density is an afterthought

**BlockUI** was built to solve exactly these problems. We focus exclusively on data-intensive scenarios — admin dashboards, analytics platforms, internal tooling — and deliver 10 meticulously crafted components covering tables, forms, filters, charts, and layouts. Every component follows a **copy-paste-first** design philosophy: no config files, no Provider wrappers, no custom DSLs to learn.

### 🏆 What Sets Us Apart

| Feature | BlockUI | Typical Alternatives |
|---------|---------|---------------------|
| Runtime dependencies | **0** (React peer dep only) | 5–20+ |
| Theming approach | **CSS custom properties**, Tailwind-native | Custom Provider / CSS-in-JS |
| Type inference | **Full generic derivation**, zero manual casts | Partial support, frequent casting needed |
| Bundle size | **Tree-shakeable ESM**, import only what you use | Full imports or incomplete code-splitting |
| Design focus | **Data-dense** admin / internal tools | General-purpose / consumer-first |

---

## ✨ Core Features

- 🎨 **CSS custom property theming**: Light/dark mode switching via CSS variables, seamlessly integrated with Tailwind
- 📦 **Zero runtime dependencies**: React is the only peer dependency — no third-party runtime packages
- 🔧 **Full TypeScript type inference**: Generics are woven into every API surface for first-class IDE autocomplete
- ♿ **Accessible by default**: Built-in ARIA attributes, keyboard navigation, and focus management following WAI-ARIA
- 🌍 **Built-in dark mode**: CSS variable-based dark mode — toggle with a single line of code
- ⚡ **Tree-shakeable**: Dual ESM + CJS output; unused components are eliminated at build time
- 🧪 **Test coverage**: 20+ unit tests powered by Vitest, all passing in CI
- 📐 **High-density design**: Optimized for data-intensive screens with information density that outpaces general-purpose libraries

---

## 🚀 Quick Start

### Installation

```bash
# npm
npm install blockui

# pnpm (recommended)
pnpm add blockui

# yarn
yarn add blockui
```

### Prerequisites

- React >= 18.0.0
- Tailwind CSS >= 4.0 (for utility classes; components themselves have no hard dependency)

### Basic Usage

```tsx
import { DataTable } from 'blockui';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const columns = [
  { key: 'id' as const, label: 'ID', sortable: true },
  { key: 'name' as const, label: 'Name', sortable: true },
  { key: 'email' as const, label: 'Email' },
  { key: 'role' as const, label: 'Role', filterable: true },
];

const data: User[] = [
  { id: 1, name: 'Alice', email: 'alice@example.com', role: 'Admin' },
  { id: 2, name: 'Bob', email: 'bob@example.com', role: 'Editor' },
];

export default function UserPage() {
  return (
    <DataTable
      columns={columns}
      data={data}
      pagination={{ pageSize: 10 }}
      onRowClick={(row) => console.log('Selected row:', row)}
    />
  );
}
```

---

## 📖 Detailed Usage Guide

### 1. DataTable — Advanced Data Table

A full-featured data table with sorting, filtering, pagination, row selection, and virtual scrolling.

```tsx
import { DataTable, type Column } from 'blockui';

interface Order {
  id: string;
  product: string;
  amount: number;
  status: 'pending' | 'shipped' | 'delivered';
  createdAt: string;
}

const columns: Column<Order>[] = [
  { key: 'id', label: 'Order ID', sortable: true, width: '120px' },
  { key: 'product', label: 'Product', sortable: true },
  {
    key: 'amount',
    label: 'Amount',
    sortable: true,
    render: (val) => `$${val.toLocaleString()}`,
  },
  {
    key: 'status',
    label: 'Status',
    filterable: true,
    render: (val) => {
      const map = { pending: 'Pending', shipped: 'Shipped', delivered: 'Delivered' };
      return map[val];
    },
  },
  { key: 'createdAt', label: 'Created At', sortable: true },
];

export function OrderTable({ data }: { data: Order[] }) {
  return (
    <DataTable
      columns={columns}
      data={data}
      rowSelection
      virtualScroll={{ itemHeight: 48, overscan: 5 }}
      pagination={{ pageSize: 20 }}
      onSort={(key, dir) => console.log(`Sort: ${key} ${dir}`)}
      onFilter={(key, value) => console.log(`Filter: ${key} = ${value}`)}
      onSelectionChange={(selected) => console.log('Selected:', selected)}
    />
  );
}
```

**Key capabilities**:
- `sortable`: Column-level sorting, single and multi-column support
- `filterable`: Column-level filtering with 15 built-in operators
- `virtualScroll`: Smooth rendering of 10,000+ rows
- `rowSelection`: Checkbox row selection with select-all / deselect-all
- `render`: Custom cell rendering

---

### 2. SchemaForm — JSON Schema-Driven Form Generator

Define forms via JSON Schema and get automatic UI generation with built-in validation.

```tsx
import { SchemaForm } from 'blockui';

const schema = {
  type: 'object',
  properties: {
    username: {
      type: 'string',
      title: 'Username',
      minLength: 3,
      maxLength: 20,
    },
    email: {
      type: 'string',
      title: 'Email',
      format: 'email',
    },
    role: {
      type: 'string',
      title: 'Role',
      enum: ['admin', 'editor', 'viewer'],
      enumNames: ['Admin', 'Editor', 'Viewer'],
    },
    notify: {
      type: 'boolean',
      title: 'Send notifications',
      default: true,
    },
  },
  required: ['username', 'email'],
};

export function UserForm() {
  const handleSubmit = (values: Record<string, unknown>) => {
    console.log('Form submitted:', values);
  };

  return (
    <SchemaForm
      schema={schema}
      layout="vertical"
      onSubmit={handleSubmit}
      conditionalFields={{
        notify: {
          true: [{
            key: 'notifyChannel',
            type: 'string',
            title: 'Notification channel',
            enum: ['email', 'sms', 'webhook'],
          }],
        },
      }}
    />
  );
}
```

**Key capabilities**:
- `layout`: Supports `horizontal`, `vertical`, and `inline` layouts
- `conditionalFields`: Show/hide fields dynamically based on other field values
- `validateOnChange`: Real-time validation with instant error feedback
- Full JSON Schema Draft 7 support

---

### 3. FilterBar — Composable Filter Condition Bar

Declaratively define filter conditions with 15 built-in operators.

```tsx
import { FilterBar } from 'blockui';

const filters = [
  {
    key: 'status',
    label: 'Status',
    type: 'select' as const,
    options: [
      { label: 'All', value: '' },
      { label: 'Active', value: 'active' },
      { label: 'Disabled', value: 'disabled' },
    ],
  },
  {
    key: 'amount',
    label: 'Amount',
    type: 'number' as const,
    operators: ['eq', 'ne', 'gt', 'lt', 'gte', 'lte', 'between'],
  },
  {
    key: 'createdAt',
    label: 'Created At',
    type: 'date' as const,
    operators: ['eq', 'between', 'before', 'after'],
  },
  {
    key: 'name',
    label: 'Name',
    type: 'text' as const,
    operators: ['contains', 'startsWith', 'endsWith', 'eq'],
  },
];

export function ProductFilterBar() {
  return (
    <FilterBar
      filters={filters}
      onFilterChange={(conditions) => {
        console.log('Filter conditions:', conditions);
      }}
      defaultValues={[{ key: 'status', operator: 'eq', value: 'active' }]}
    />
  );
}
```

**15 supported operators**:
`eq` · `ne` · `gt` · `lt` · `gte` · `lte` · `contains` · `notContains` · `startsWith` · `endsWith` · `between` · `in` · `notIn` · `before` · `after`

---

### 4. StatCard — Data Statistics Card

Display key metrics with trend indicators.

```tsx
import { StatCard } from 'blockui';

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Total Revenue"
        value="$1,234,567"
        trend={{ value: 12.5, direction: 'up' }}
        description="Up from last month"
      />
      <StatCard
        title="Active Users"
        value="8,432"
        trend={{ value: 3.2, direction: 'up' }}
        description="Daily average"
      />
      <StatCard
        title="Conversion Rate"
        value="24.8%"
        trend={{ value: 1.5, direction: 'down' }}
        description="Down from last week"
        trendColor="red"
      />
      <StatCard
        title="Open Tickets"
        value="156"
        trend={{ value: 0, direction: 'flat' }}
        description="Pending today"
      />
    </div>
  );
}
```

---

### 5. ChartPanel — Chart Container Panel

A unified wrapper for chart components with built-in loading, empty, and error states.

```tsx
import { ChartPanel } from 'blockui';

export function RevenueChart() {
  const { data, loading, error } = useRevenueData();

  return (
    <ChartPanel
      title="Revenue Trend"
      subtitle="Last 30 days"
      loading={loading}
      empty={!data?.length}
      error={error}
      onRetry={() => refetch()}
      actions={<button>Export</button>}
    >
      {/* Your chart component — ECharts, Recharts, Chart.js, etc. */}
      <MyLineChart data={data} />
    </ChartPanel>
  );
}
```

---

### 6. SidebarLayout — Collapsible Sidebar Navigation

An out-of-the-box sidebar + content area layout solution.

```tsx
import { SidebarLayout } from 'blockui';

const menuItems = [
  { key: 'dashboard', label: 'Dashboard', icon: '📊' },
  { key: 'users', label: 'Users', icon: '👥' },
  { key: 'orders', label: 'Orders', icon: '📦' },
  { key: 'settings', label: 'Settings', icon: '⚙️' },
];

export function AppLayout() {
  return (
    <SidebarLayout
      sidebar={{
        title: 'Admin Panel',
        items: menuItems,
        collapsible: true,
        defaultCollapsed: false,
        width: '240px',
        collapsedWidth: '64px',
      }}
      header={{
        title: 'User Management',
        actions: <UserAvatar />,
      }}
      activeKey="users"
      onMenuClick={(key) => console.log('Navigate:', key)}
    >
      <UserManagementPage />
    </SidebarLayout>
  );
}
```

---

### 7. CommandPalette — Spotlight Command Palette

A Spotlight-style global command palette with full keyboard navigation (⌘K / Ctrl+K).

```tsx
import { CommandPalette } from 'blockui';

const commands = [
  { id: 'nav-users', label: 'Go to Users', category: 'Navigation', shortcut: 'G U' },
  { id: 'nav-orders', label: 'Go to Orders', category: 'Navigation', shortcut: 'G O' },
  { id: 'create-user', label: 'Create User', category: 'Actions', shortcut: 'C' },
  { id: 'toggle-theme', label: 'Toggle Theme', category: 'Settings' },
  { id: 'export-data', label: 'Export Data', category: 'Actions', shortcut: 'E' },
];

export function App() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      <button onClick={() => setOpen(true)}>⌘K Command Palette</button>
      <CommandPalette
        open={open}
        onClose={() => setOpen(false)}
        commands={commands}
        onCommand={(cmd) => console.log('Execute:', cmd.id)}
        placeholder="Search commands..."
      />
    </>
  );
}
```

---

### 8. EmptyState — Empty State Placeholder

Gracefully display empty data states with customizable action buttons.

```tsx
import { EmptyState } from 'blockui';

export function EmptyProducts() {
  return (
    <EmptyState
      title="No products yet"
      description="Click the button below to add your first product"
      icon="📦"
      actions={[
        {
          label: 'Add Product',
          variant: 'primary',
          onClick: () => navigate('/products/new'),
        },
        {
          label: 'Import Products',
          variant: 'secondary',
          onClick: () => navigate('/products/import'),
        },
      ]}
    />
  );
}
```

---

### 9. ErrorBoundary — React Error Boundary

Catch JavaScript errors in the component tree and display a fallback UI.

```tsx
import { ErrorBoundary } from 'blockui';

export function SafeDashboard() {
  return (
    <ErrorBoundary
      fallback={({ error, resetErrorBoundary }) => (
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
          <h2 className="text-xl font-semibold text-red-600">Something went wrong</h2>
          <p className="text-gray-500">{error.message}</p>
          <button
            onClick={resetErrorBoundary}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Try again
          </button>
        </div>
      )}
      onError={(error, info) => {
        // Report to your error monitoring service
        trackError(error, info.componentStack);
      }}
    >
      <DashboardContent />
    </ErrorBoundary>
  );
}
```

---

### 10. ConfirmDialog — Confirmation Dialog

A confirmation dialog with `danger` and `warning` variants.

```tsx
import { ConfirmDialog } from 'blockui';

export function DangerZone() {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleDelete = async () => {
    await deleteAccount();
    setConfirmOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setConfirmOpen(true)}
        className="px-4 py-2 bg-red-500 text-white rounded-lg"
      >
        Delete Account
      </button>
      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        title="Confirm Deletion"
        message="This action cannot be undone. All data will be permanently deleted. Are you sure?"
        variant="danger"
        confirmText="Delete"
        cancelText="Cancel"
      />
    </>
  );
}
```

---

## 💡 Design Philosophy & Roadmap

### Design Philosophy

1. **Data-first**: Every component is designed around how to best display and manipulate data
2. **Progressive enhancement**: Zero-config basics, advanced features opt-in
3. **Type safety**: TypeScript is not an add-on — it is the starting point of every API
4. **Style-agnostic**: Theme interfaces exposed through CSS variables; no design system lock-in
5. **Composable**: Components work independently — no forced all-or-nothing adoption

### Roadmap

- [ ] **v1.1** — Column pinning and drag-to-reorder rows for DataTable
- [ ] **v1.2** — Async validation and file upload fields for SchemaForm
- [ ] **v1.3** — DatePicker and TimePicker components
- [ ] **v2.0** — Visual theme editor and Figma design sync
- [ ] **v2.1** — Vue 3 adapter layer

---

## 📦 Build & Deployment

### Local Development

```bash
# Clone the repository
git clone https://github.com/gitstq/BlockUI.git
cd BlockUI

# Install dependencies
pnpm install

# Start dev mode (watch for file changes)
pnpm dev

# Run tests
pnpm test

# Run tests with coverage report
pnpm test:coverage
```

### Build Output

```bash
# Build the library
pnpm build
```

Build output directory structure:

```
dist/
├── index.cjs          # CommonJS format
├── index.mjs          # ES Module format
├── index.d.ts         # TypeScript type declarations
└── components/        # Per-component entry points (tree-shaking)
    ├── DataTable/
    ├── SchemaForm/
    └── ...
```

### Publishing to npm

```bash
# Bump version
pnpm version patch  # or minor / major

# Publish
pnpm publish
```

---

## 🤝 Contributing

We welcome contributions of all kinds — bug reports, documentation improvements, and new components alike.

### How to Contribute

1. **Fork** this repository
2. Create a feature branch: `git checkout -b feature/my-new-feature`
3. Commit your changes: `git commit -m 'feat: add new feature'`
4. Push to the branch: `git push origin feature/my-new-feature`
5. Open a **Pull Request**

### Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code formatting (no logic changes)
- `refactor:` Refactoring
- `test:` Test-related changes
- `chore:` Build / tooling changes

### Development Requirements

- Node.js >= 18
- pnpm >= 8
- React >= 18

---

## 📄 License

[MIT](https://github.com/gitstq/BlockUI/blob/main/LICENSE) © BlockUI Contributors

---

<a id="lang-ja"></a>

# 🧱 BlockUI — 高密度データコンポーネントライブラリ

## 🎉 プロジェクト紹介

> **一言でいうと**：管理画面・社内ツールに特化した高密度データコンポーネントライブラリ。コピペで即利用、完全な型推論、ゼロランタイム依存。

データ集約型アプリケーションの開発において、開発者は常に次のような課題に直面しています：

- **重いコンポーネントライブラリ**：ランタイム依存が数百 KB に達し、初回ロードを遅くする
- **カスタマイズコストが高い**：テーマシステムが複雑で、色を変えるだけでも膨大なドキュメントを読まされる
- **型体験が悪い**：ジェネリック推論が不完全で、`any` が飛び交う
- **管理画面に不向き**：C 向けに設計されたコンポーネントはデータ密度が不足している

**BlockUI** は、まさにこれらの課題を解決するために生まれました。データ集約型シーン（管理画面、データ分析、社内ツール）に特化し、テーブル・フォーム・フィルター・チャート・レイアウトなどのコアニーズをカバーする 10 個の精緻なコンポーネントを提供します。すべてのコンポーネントは「**コピペで即利用**」の設計思想に従っています — 設定ファイル不要、Provider ラッパー不要、独自 DSL の学習不要です。

### 🏆 差別化ポイント

| 特性 | BlockUI | 他のライブラリ |
|------|---------|---------------|
| ランタイム依存 | **0**（React peer dep のみ） | 5〜20+ |
| テーマ方式 | **CSS 変数**、Tailwind ネイティブ | 独自 Provider / CSS-in-JS |
| 型推論 | **完全なジェネリック推論**、手動キャスト不要 | 部分対応、手動キャストが頻出 |
| バンドルサイズ | **Tree-shakeable ESM**、必要な分だけインポート | 全量インポートまたは分割不十分 |
| デザイン定位 | **データ集約型**管理画面・社内ツール | 汎用 / C 向け優先 |

---

## ✨ コア機能

- 🎨 **CSS カスタムプロパティテーマ**：CSS 変数によるライト/ダークモード切替、Tailwind とシームレスに統合
- 📦 **ゼロランタイム依存**：React を peer dependency とするのみ、サードパーティランタイムパッケージ不使用
- 🔧 **完全な TypeScript 型推論**：ジェネリック推論が API 設計全体を貫き、IDE の自動補完が一流の体験に
- ♿ **アクセシビリティ**：ARIA 属性、キーボードナビゲーション、フォーカス管理を内蔵、WAI-ARIA 準拠
- 🌍 **ダークモード内蔵**：CSS 変数ベースの dark mode、1 行で切替可能
- ⚡ **Tree-shakeable**：ESM + CJS デュアル出力、未使用コンポーネントはビルド時に除去
- 🧪 **テストカバレッジ**：Vitest による 20+ ユニットテスト、CI で全件パス
- 📐 **高密度デザイン**：データ集約型シーンに最適化、汎用ライブラリを凌駕する情報密度

---

## 🚀 クイックスタート

### インストール

```bash
# npm
npm install blockui

# pnpm（推奨）
pnpm add blockui

# yarn
yarn add blockui
```

### 前提条件

- React >= 18.0.0
- Tailwind CSS >= 4.0（ユーティリティクラス用。コンポーネント自体に強い依存はありません）

### 基本的な使い方

```tsx
import { DataTable } from 'blockui';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const columns = [
  { key: 'id' as const, label: 'ID', sortable: true },
  { key: 'name' as const, label: '名前', sortable: true },
  { key: 'email' as const, label: 'メール' },
  { key: 'role' as const, label: '権限', filterable: true },
];

const data: User[] = [
  { id: 1, name: '田中太郎', email: 'tanaka@example.com', role: '管理者' },
  { id: 2, name: '鈴木花子', email: 'suzuki@example.com', role: '編集者' },
];

export default function UserPage() {
  return (
    <DataTable
      columns={columns}
      data={data}
      pagination={{ pageSize: 10 }}
      onRowClick={(row) => console.log('選択行:', row)}
    />
  );
}
```

---

## 📖 詳細ガイド

### 1. DataTable — 高機能データテーブル

ソート、フィルター、ページネーション、行選択、仮想スクロールを備えたフル機能データテーブル。

```tsx
import { DataTable, type Column } from 'blockui';

interface Order {
  id: string;
  product: string;
  amount: number;
  status: 'pending' | 'shipped' | 'delivered';
  createdAt: string;
}

const columns: Column<Order>[] = [
  { key: 'id', label: '注文番号', sortable: true, width: '120px' },
  { key: 'product', label: '商品名', sortable: true },
  {
    key: 'amount',
    label: '金額',
    sortable: true,
    render: (val) => `¥${val.toLocaleString()}`,
  },
  {
    key: 'status',
    label: 'ステータス',
    filterable: true,
    render: (val) => {
      const map = { pending: '未発送', shipped: '配送中', delivered: '配達済み' };
      return map[val];
    },
  },
  { key: 'createdAt', label: '作成日時', sortable: true },
];

export function OrderTable({ data }: { data: Order[] }) {
  return (
    <DataTable
      columns={columns}
      data={data}
      rowSelection
      virtualScroll={{ itemHeight: 48, overscan: 5 }}
      pagination={{ pageSize: 20 }}
      onSort={(key, dir) => console.log(`ソート: ${key} ${dir}`)}
      onFilter={(key, value) => console.log(`フィルター: ${key} = ${value}`)}
      onSelectionChange={(selected) => console.log('選択済み:', selected)}
    />
  );
}
```

**主要機能**：
- `sortable`：カラムレベルのソート、単一および複数カラム対応
- `filterable`：カラムレベルのフィルター、15 種類の演算子内蔵
- `virtualScroll`：1 万行以上のデータでもスムーズにレンダリング
- `rowSelection`：チェックボックスによる行選択、全選択/解除対応
- `render`：カスタムセルレンダリング

---

### 2. SchemaForm — JSON Schema 駆動フォームジェネレーター

JSON Schema でフォーム構造を定義し、UI を自動生成・バリデーションを処理。

```tsx
import { SchemaForm } from 'blockui';

const schema = {
  type: 'object',
  properties: {
    username: {
      type: 'string',
      title: 'ユーザー名',
      minLength: 3,
      maxLength: 20,
    },
    email: {
      type: 'string',
      title: 'メールアドレス',
      format: 'email',
    },
    role: {
      type: 'string',
      title: '権限',
      enum: ['admin', 'editor', 'viewer'],
      enumNames: ['管理者', '編集者', '閲覧者'],
    },
    notify: {
      type: 'boolean',
      title: '通知を送信',
      default: true,
    },
  },
  required: ['username', 'email'],
};

export function UserForm() {
  const handleSubmit = (values: Record<string, unknown>) => {
    console.log('フォーム送信:', values);
  };

  return (
    <SchemaForm
      schema={schema}
      layout="vertical"
      onSubmit={handleSubmit}
      conditionalFields={{
        notify: {
          true: [{
            key: 'notifyChannel',
            type: 'string',
            title: '通知チャンネル',
            enum: ['email', 'sms', 'webhook'],
          }],
        },
      }}
    />
  );
}
```

**主要機能**：
- `layout`：`horizontal` / `vertical` / `inline` の 3 レイアウト対応
- `conditionalFields`：他フィールドの値に応じて動的に表示/非表示
- `validateOnChange`：リアルタイムバリデーション、即座にエラーメッセージを表示
- JSON Schema Draft 7 完全対応

---

### 3. FilterBar — コンポーザブルフィルターバー

宣言的なフィルター条件定義、15 種類の演算子をサポート。

```tsx
import { FilterBar } from 'blockui';

const filters = [
  {
    key: 'status',
    label: 'ステータス',
    type: 'select' as const,
    options: [
      { label: 'すべて', value: '' },
      { label: 'アクティブ', value: 'active' },
      { label: '無効', value: 'disabled' },
    ],
  },
  {
    key: 'amount',
    label: '金額',
    type: 'number' as const,
    operators: ['eq', 'ne', 'gt', 'lt', 'gte', 'lte', 'between'],
  },
  {
    key: 'createdAt',
    label: '作成日時',
    type: 'date' as const,
    operators: ['eq', 'between', 'before', 'after'],
  },
  {
    key: 'name',
    label: '名前',
    type: 'text' as const,
    operators: ['contains', 'startsWith', 'endsWith', 'eq'],
  },
];

export function ProductFilterBar() {
  return (
    <FilterBar
      filters={filters}
      onFilterChange={(conditions) => {
        console.log('フィルター条件:', conditions);
      }}
      defaultValues={[{ key: 'status', operator: 'eq', value: 'active' }]}
    />
  );
}
```

**サポートする 15 種類の演算子**：
`eq` · `ne` · `gt` · `lt` · `gte` · `lte` · `contains` · `notContains` · `startsWith` · `endsWith` · `between` · `in` · `notIn` · `before` · `after`

---

### 4. StatCard — 統計カード

トレンド指標付きのデータ表示カード。

```tsx
import { StatCard } from 'blockui';

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="総売上"
        value="¥12,345,670"
        trend={{ value: 12.5, direction: 'up' }}
        description="前月比増加"
      />
      <StatCard
        title="アクティブユーザー"
        value="8,432"
        trend={{ value: 3.2, direction: 'up' }}
        description="1 日平均"
      />
      <StatCard
        title="コンバージョン率"
        value="24.8%"
        trend={{ value: 1.5, direction: 'down' }}
        description="前週比減少"
        trendColor="red"
      />
      <StatCard
        title="対応中チケット"
        value="156"
        trend={{ value: 0, direction: 'flat' }}
        description="本日未処理"
      />
    </div>
  );
}
```

---

### 5. ChartPanel — チャートコンテナパネル

チャートコンポーネントのための統一ラッパー。ロード中・空・エラー状態を内蔵。

```tsx
import { ChartPanel } from 'blockui';

export function RevenueChart() {
  const { data, loading, error } = useRevenueData();

  return (
    <ChartPanel
      title="売上推移"
      subtitle="過去 30 日間"
      loading={loading}
      empty={!data?.length}
      error={error}
      onRetry={() => refetch()}
      actions={<button>エクスポート</button>}
    >
      {/* ECharts / Recharts / Chart.js などお好みのチャートライブラリ */}
      <MyLineChart data={data} />
    </ChartPanel>
  );
}
```

---

### 6. SidebarLayout — 折りたたみ可能サイドバーレイアウト

すぐに使えるサイドバー + コンテンツエリアのレイアウトソリューション。

```tsx
import { SidebarLayout } from 'blockui';

const menuItems = [
  { key: 'dashboard', label: 'ダッシュボード', icon: '📊' },
  { key: 'users', label: 'ユーザー管理', icon: '👥' },
  { key: 'orders', label: '注文管理', icon: '📦' },
  { key: 'settings', label: '設定', icon: '⚙️' },
];

export function AppLayout() {
  return (
    <SidebarLayout
      sidebar={{
        title: '管理画面',
        items: menuItems,
        collapsible: true,
        defaultCollapsed: false,
        width: '240px',
        collapsedWidth: '64px',
      }}
      header={{
        title: 'ユーザー管理',
        actions: <UserAvatar />,
      }}
      activeKey="users"
      onMenuClick={(key) => console.log('ナビゲーション:', key)}
    >
      <UserManagementPage />
    </SidebarLayout>
  );
}
```

---

### 7. CommandPalette — コマンドパレット

Spotlight スタイルのグローバルコマンドパレット。キーボードナビゲーション対応（⌘K / Ctrl+K）。

```tsx
import { CommandPalette } from 'blockui';

const commands = [
  { id: 'nav-users', label: 'ユーザー管理へ移動', category: 'ナビ', shortcut: 'G U' },
  { id: 'nav-orders', label: '注文管理へ移動', category: 'ナビ', shortcut: 'G O' },
  { id: 'create-user', label: 'ユーザー新規作成', category: '操作', shortcut: 'C' },
  { id: 'toggle-theme', label: 'テーマ切替', category: '設定' },
  { id: 'export-data', label: 'データエクスポート', category: '操作', shortcut: 'E' },
];

export function App() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      <button onClick={() => setOpen(true)}>⌘K コマンドパレット</button>
      <CommandPalette
        open={open}
        onClose={() => setOpen(false)}
        commands={commands}
        onCommand={(cmd) => console.log('実行:', cmd.id)}
        placeholder="コマンドを検索..."
      />
    </>
  );
}
```

---

### 8. EmptyState — 空状態プレースホルダー

空データ状態をエレガントに表示。カスタムアクションボタンをサポート。

```tsx
import { EmptyState } from 'blockui';

export function EmptyProducts() {
  return (
    <EmptyState
      title="商品がありません"
      description="下のボタンをクリックして最初の商品を追加しましょう"
      icon="📦"
      actions={[
        {
          label: '商品を追加',
          variant: 'primary',
          onClick: () => navigate('/products/new'),
        },
        {
          label: '商品をインポート',
          variant: 'secondary',
          onClick: () => navigate('/products/import'),
        },
      ]}
    />
  );
}
```

---

### 9. ErrorBoundary — React エラーバウンダリ

コンポーネントツリー内の JavaScript エラーをキャッチし、フォールバック UI を表示。

```tsx
import { ErrorBoundary } from 'blockui';

export function SafeDashboard() {
  return (
    <ErrorBoundary
      fallback={({ error, resetErrorBoundary }) => (
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
          <h2 className="text-xl font-semibold text-red-600">エラーが発生しました</h2>
          <p className="text-gray-500">{error.message}</p>
          <button
            onClick={resetErrorBoundary}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            再試行
          </button>
        </div>
      )}
      onError={(error, info) => {
        // エラーモニタリングサービスにレポート
        trackError(error, info.componentStack);
      }}
    >
      <DashboardContent />
    </ErrorBoundary>
  );
}
```

---

### 10. ConfirmDialog — 確認ダイアログ

`danger` / `warning` バリアントを備えた確認ダイアログ。

```tsx
import { ConfirmDialog } from 'blockui';

export function DangerZone() {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleDelete = async () => {
    await deleteAccount();
    setConfirmOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setConfirmOpen(true)}
        className="px-4 py-2 bg-red-500 text-white rounded-lg"
      >
        アカウント削除
      </button>
      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        title="削除の確認"
        message="この操作は取り消せません。すべてのデータが完全に削除されます。よろしいですか？"
        variant="danger"
        confirmText="削除する"
        cancelText="キャンセル"
      />
    </>
  );
}
```

---

## 💡 設計思想とロードマップ

### 設計思想

1. **データファースト**：すべてのコンポーネントは「データをどのように最適に表示・操作するか」を中心に設計
2. **プログレッシブエンハンスメント**：基本はゼロコンフィグ、高度な機能はオンデマンドで有効化
3. **型安全性**：TypeScript はオプションの追加機能ではなく、すべての API 設計の出発点
4. **スタイル非依存**：CSS 変数でテーマインターフェースを公開、特定のデザインシステムにロックインしない
5. **コンポーザビリティ**：コンポーネントは独立して動作、オールインワン導入を強制しない

### ロードマップ

- [ ] **v1.1** — DataTable にカラム固定・行ドラッグソートを追加
- [ ] **v1.2** — SchemaForm で非同期バリデーション・ファイルアップロードフィールドに対応
- [ ] **v1.3** — DatePicker・TimePicker コンポーネントを追加
- [ ] **v2.0** — ビジュアルテーマエディター・Figma デザイン同期
- [ ] **v2.1** — Vue 3 アダプターレイヤー

---

## 📦 ビルドとデプロイ

### ローカル開発

```bash
# リポジトリをクローン
git clone https://github.com/gitstq/BlockUI.git
cd BlockUI

# 依存関係をインストール
pnpm install

# 開発モード起動（ファイル変更を監視）
pnpm dev

# テストを実行
pnpm test

# カバレッジ付きでテストを実行
pnpm test:coverage
```

### ビルド成果物

```bash
# ライブラリをビルド
pnpm build
```

ビルド成果物のディレクトリ構造：

```
dist/
├── index.cjs          # CommonJS フォーマット
├── index.mjs          # ES Module フォーマット
├── index.d.ts         # TypeScript 型宣言
└── components/        # コンポーネント別エントリーポイント（tree-shaking 用）
    ├── DataTable/
    ├── SchemaForm/
    └── ...
```

### npm への公開

```bash
# バージョンを更新
pnpm version patch  # または minor / major

# 公開
pnpm publish
```

---

## 🤝 コントリビューション

あらゆる形式のコントリビューションを歓迎します！バグ報告、ドキュメント改善、新コンポーネントの提案などお気軽にどうぞ。

### コントリビューション手順

1. 本リポジトリを **Fork** する
2. フィーチャーブランチを作成：`git checkout -b feature/my-new-feature`
3. 変更をコミット：`git commit -m 'feat: add new feature'`
4. ブランチをプッシュ：`git push origin feature/my-new-feature`
5. **Pull Request** を作成する

### コミット規約

[Conventional Commits](https://www.conventionalcommits.org/) に準拠：

- `feat:` 新機能
- `fix:` バグ修正
- `docs:` ドキュメント変更
- `style:` コードフォーマット（ロジックへの影響なし）
- `refactor:` リファクタリング
- `test:` テスト関連
- `chore:` ビルド / ツールチェーン変更

### 開発環境要件

- Node.js >= 18
- pnpm >= 8
- React >= 18

---

## 📄 ライセンス

[MIT](https://github.com/gitstq/BlockUI/blob/main/LICENSE) © BlockUI Contributors
