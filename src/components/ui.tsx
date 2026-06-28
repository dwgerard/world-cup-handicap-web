import type { ReactNode } from "react";

export function Card({
  children,
  borderless,
}: {
  children: ReactNode;
  borderless?: boolean;
}) {
  return <div className={`card${borderless ? " borderless" : ""}`}>{children}</div>;
}

export function CardHeader({ children }: { children: ReactNode }) {
  return <div className="card-header">{children}</div>;
}

export function CardBody({
  children,
  flush,
}: {
  children: ReactNode;
  flush?: boolean;
}) {
  return <div className={`card-body${flush ? " flush" : ""}`}>{children}</div>;
}

export function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="stat">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
    </div>
  );
}

export function Callout({
  tone,
  children,
}: {
  tone: "success" | "warning";
  children: ReactNode;
}) {
  return <div className={`callout ${tone}`}>{children}</div>;
}

export function Table({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
