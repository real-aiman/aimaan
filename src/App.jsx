import TableMain from './components/TableMain';
import './index.css';

export default function App() {
  return (
    <div className="table-container">
      <h1 className="main-title">Tables</h1>
      <p className="sub-title">Mineral content of common cheeses, DV% per 100 g</p>
      <TableMain />
    </div>
  );
}