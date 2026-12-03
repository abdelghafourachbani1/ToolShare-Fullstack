// items : [[libellé, valeur]]. Les valeurs vides ne sont pas affichées.
export function DefinitionList({ items }) {
  return (
    <dl className="definition-list">
      {items
        .filter(([, value]) => value)
        .map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
    </dl>
  )
}
