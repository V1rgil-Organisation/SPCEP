import { ListStatsGrid } from '../components/ListStatsGrid'

function Dashboard() {
  const stats = [
    {title: "Production solaire", value: 15, unit: "W"},
    {title: "Consommation serveur", value: 116, unit: "W"},
    {title: "Batterie", value: 25, unit: "%", "progress": true},
    {title: "Bilan énergétique", value: -104, unit: "W", direction: "down"},
    {title: "Temps restant", value: "14h 30", unit: ""},
  ];

  return (<>
    <h1 className="mb-4">Tableau de bord</h1>
    <ListStatsGrid stats={stats} />
  </>);
}

export default Dashboard
