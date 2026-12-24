import { SectionHead } from "@/components/brand/headline";
import { TextLink } from "@/components/brand/text-link";
import { what } from "@/config/home-content";
import "./what.css";

/** The definition on one side, a real table that sets three kinds of CRM side by side on the other. */
export function What() {
  const { caption, columns, rows } = what.table;
  return (
    <section className="bg-surface section" aria-labelledby="what-title">
      <div className="container-site">
        <SectionHead id="what-title" text={what.title} />
        <div className="what">
          <div className="what-text">
            <p>{what.lead}</p>
            <p>{what.text}</p>
            <ul>
              {what.links.map(({ label, href }) => (
                <li key={href}>
                  <TextLink href={href}>{label}</TextLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Roles are spelled out because the phone layout changes how the table is displayed */}
          <table role="table" className="fit-table">
            <caption>{caption}</caption>
            <thead role="rowgroup">
              <tr role="row">
                <td role="cell" />
                {columns.map((column) => (
                  <th key={column} role="columnheader" scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup">
              {rows.map(({ label, cells }) => (
                <tr key={label} role="row">
                  <th role="rowheader" scope="row">
                    {label}
                  </th>
                  {cells.map((cell) => (
                    <td key={cell} role="cell" data-label={label}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
