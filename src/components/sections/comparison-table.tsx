import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";

export interface ComparisonRow {
  feature: string;
  values: string[];
}

export function ComparisonTable({
  caption,
  columns,
  rows,
  highlightColumn,
}: {
  caption: string;
  columns: string[];
  rows: ComparisonRow[];
  /** Index into `columns` to visually emphasize (e.g. the product being taught). */
  highlightColumn?: number;
}) {
  return (
    <Table>
      <caption className="px-4 py-3 text-left text-xs text-ink-faint">{caption}</caption>
      <THead>
        <TR className="hover:bg-surface-2">
          <TH className="min-w-40">Feature</TH>
          {columns.map((col, i) => (
            <TH
              key={col}
              className={i === highlightColumn ? "bg-brass-soft text-brass-strong" : undefined}
            >
              {col}
            </TH>
          ))}
        </TR>
      </THead>
      <TBody>
        {rows.map((row) => (
          <TR key={row.feature}>
            <TH scope="row" className="whitespace-normal py-3 font-medium normal-case tracking-normal text-ink">
              {row.feature}
            </TH>
            {row.values.map((value, i) => (
              <TD
                key={i}
                className={
                  "whitespace-normal text-sm text-ink-muted" +
                  (i === highlightColumn ? " bg-brass-soft/50" : "")
                }
              >
                {value}
              </TD>
            ))}
          </TR>
        ))}
      </TBody>
    </Table>
  );
}
