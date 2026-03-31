export default function TableRow({ name, data }) {
  return (
    <tr>
      <td className="cheese-name">{name}</td>
      {data.map((val, i) => <td key={i}>{val}</td>)}
    </tr>
  );
}