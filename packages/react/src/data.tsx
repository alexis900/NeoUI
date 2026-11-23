import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { classes } from './utils.js';

export type SortDirection = 'asc' | 'desc';

export type TableColumn<T> = {
  key: string;
  header: ReactNode;
  render?: (row: T) => ReactNode;
  sortable?: boolean;
  align?: 'start' | 'center' | 'end';
  width?: string;
};

export type TableProps<T> = {
  rows: T[];
  columns: TableColumn<T>[];
  getRowId: (row: T) => string;
  caption?: ReactNode;
  sort?: { key: string; direction: SortDirection };
  onSortChange?: (sort: { key: string; direction: SortDirection }) => void;
  selectable?: boolean;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  selectAllLabel?: string;
  empty?: ReactNode;
  loading?: boolean;
  loadingLabel?: string;
  className?: string;
};

export function Table<T>({
  rows,
  columns,
  getRowId,
  caption,
  sort,
  onSortChange,
  selectable = false,
  selectedIds = [],
  onSelectionChange,
  selectAllLabel = 'Select all rows',
  empty,
  loading = false,
  loadingLabel = 'Loading',
  className,
}: TableProps<T>) {
  const selected = new Set(selectedIds);
  const allSelected = rows.length > 0 && rows.every((row) => selected.has(getRowId(row)));
  const someSelected = rows.some((row) => selected.has(getRowId(row)));

  function toggleAll() {
    onSelectionChange?.(allSelected ? [] : rows.map(getRowId));
  }

  function toggleRow(id: string) {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    onSelectionChange?.(Array.from(next));
  }

  function toggleSort(key: string) {
    if (!onSortChange) return;
    const direction: SortDirection = sort?.key === key && sort.direction === 'asc' ? 'desc' : 'asc';
    onSortChange({ key, direction });
  }

  return (
    <div className={classes('neo-table-wrap', className)}>
      <table className="neo-table" aria-busy={loading || undefined}>
        {caption ? <caption className="neo-table__caption">{caption}</caption> : null}
        <thead>
          <tr>
            {selectable ? (
              <th className="neo-table__select" scope="col">
                <input
                  type="checkbox"
                  aria-label={selectAllLabel}
                  checked={allSelected}
                  ref={(element) => {
                    if (element) element.indeterminate = someSelected && !allSelected;
                  }}
                  onChange={toggleAll}
                />
              </th>
            ) : null}
            {columns.map((column) => {
              const active = sort !== undefined && sort.key === column.key;
              const ariaSort = active && sort ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none';
              return (
                <th
                  key={column.key}
                  scope="col"
                  className={classes('neo-table__head', column.align && `neo-table__cell--${column.align}`)}
                  style={column.width ? { width: column.width } : undefined}
                  aria-sort={column.sortable ? ariaSort : undefined}
                >
                  {column.sortable ? (
                    <button type="button" className="neo-table__sort" onClick={() => toggleSort(column.key)}>
                      {column.header}
                      <span className="neo-table__sort-icon" aria-hidden="true">
                        {active && sort ? (sort.direction === 'asc' ? '↑' : '↓') : '↕'}
                      </span>
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td className="neo-table__state" colSpan={columns.length + (selectable ? 1 : 0)}>
                <span role="status">{loadingLabel}</span>
              </td>
            </tr>
          ) : rows.length === 0 ? (
            <tr>
              <td className="neo-table__state" colSpan={columns.length + (selectable ? 1 : 0)}>
                {empty}
              </td>
            </tr>
          ) : (
            rows.map((row) => {
              const id = getRowId(row);
              const isSelected = selected.has(id);
              return (
                <tr
                  key={id}
                  data-selected={isSelected || undefined}
                  aria-selected={selectable ? isSelected : undefined}
                >
                  {selectable ? (
                    <td className="neo-table__select">
                      <input
                        type="checkbox"
                        aria-label={`Select row ${id}`}
                        checked={isSelected}
                        onChange={() => toggleRow(id)}
                      />
                    </td>
                  ) : null}
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={classes('neo-table__cell', column.align && `neo-table__cell--${column.align}`)}
                    >
                      {column.render
                        ? column.render(row)
                        : String((row as unknown as Record<string, unknown>)[column.key] ?? '')}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export function DataTable({
  toolbar,
  children,
  loading,
  loadingLabel,
  error,
  empty,
  pagination,
  className,
}: {
  toolbar?: ReactNode;
  children: ReactNode;
  loading?: boolean;
  loadingLabel?: string;
  error?: ReactNode;
  empty?: ReactNode;
  pagination?: ReactNode;
  className?: string;
}) {
  return (
    <section className={classes('neo-data-table', className)} aria-busy={loading || undefined}>
      {toolbar ? <div className="neo-data-table__toolbar">{toolbar}</div> : null}
      {error ? (
        <div className="neo-data-table__state neo-data-table__state--error" role="alert">
          {error}
        </div>
      ) : loading ? (
        <div className="neo-data-table__state" role="status">
          {loadingLabel}
        </div>
      ) : empty ? (
        <div className="neo-data-table__state">{empty}</div>
      ) : (
        children
      )}
      {pagination ? <div className="neo-data-table__footer">{pagination}</div> : null}
    </section>
  );
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  previousLabel,
  nextLabel,
  pageLabel,
  className,
}: {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  previousLabel: string;
  nextLabel: string;
  pageLabel: (page: number, pageCount: number) => string;
  className?: string;
}) {
  const current = Math.min(Math.max(1, page), Math.max(1, pageCount));
  return (
    <nav className={classes('neo-pagination', className)} aria-label={pageLabel(current, pageCount)}>
      <button
        type="button"
        className="neo-pagination__button"
        onClick={() => onPageChange(current - 1)}
        disabled={current <= 1}
      >
        {previousLabel}
      </button>
      <span className="neo-pagination__status" aria-current="page">
        {pageLabel(current, pageCount)}
      </span>
      <button
        type="button"
        className="neo-pagination__button"
        onClick={() => onPageChange(current + 1)}
        disabled={current >= pageCount}
      >
        {nextLabel}
      </button>
    </nav>
  );
}

export function Badge({
  tone = 'neutral',
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement> & {
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';
}) {
  return (
    <span {...props} className={classes('neo-badge', `neo-badge--${tone}`, className)}>
      {children}
    </span>
  );
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={classes('neo-tag', className)}>{children}</span>;
}

export function Avatar({ name, src, size = 'md' }: { name: string; src?: string; size?: 'sm' | 'md' | 'lg' }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
  return (
    <span className={classes('neo-avatar', `neo-avatar--${size}`)} aria-hidden="true" title={name}>
      {src ? <img src={src} alt="" /> : initials}
    </span>
  );
}

export function DescriptionList({
  items,
  className,
}: {
  items: Array<{ term: ReactNode; description: ReactNode }>;
  className?: string;
}) {
  return (
    <dl className={classes('neo-description-list', className)}>
      {items.map((item, index) => (
        <div className="neo-description-list__row" key={index}>
          <dt>{item.term}</dt>
          <dd>{item.description}</dd>
        </div>
      ))}
    </dl>
  );
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: {
  title: ReactNode;
  description: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  const generated = useId();
  const titleId = `neo-empty-${generated}`;
  return (
    <section className={classes('neo-empty-state', className)} aria-labelledby={titleId}>
      <h2 id={titleId}>{title}</h2>
      <p>{description}</p>
      {action}
    </section>
  );
}
