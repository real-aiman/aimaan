export default function TableHeader() {
  const headers = ['Cl', 'Ca', 'Fe', 'Mg', 'P', 'K', 'Na', 'Zn', 'Cu', 'Mn', 'Se'];
  return (
    <thead>
      <tr>
        <th></th> {/* Empty corner cell */}
        {headers.map((h, i) => <th key={i}>{h}</th>)}
      </tr>
    </thead>
  );
}