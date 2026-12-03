// columns : [{ key, header, render(row) }]. Sur mobile, chaque ligne devient une fiche.
export function Table({ caption, columns, rows }) {
  return (
    <table className="table">
      <caption className="visually-hidden">{caption}</caption>
      <thead>
        <tr>
          {columns.map(({ key, header }) => (
            <th key={key} scope="col">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row._id}>
            {columns.map(({ key, header, render }) => (
              <td key={key} data-label={header}>
                {render ? render(row) : row[key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
