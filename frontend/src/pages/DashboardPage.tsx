import {useState, useEffect} from 'react'
import {ListStatsGrid} from '../shared/components/ListStatsGrid.tsx'
import BarChart from "../shared/components/BarChart.jsx"

const bearer_token = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbiIsImlhdCI6MTc5MzYzMzE3NiwiZXhwIjoxNzkzNjM2Nzc2fQ.UutYI8SVhfmyBQe1EqviKTjUoLF0ZKVkjilGEicFodU';
const API = "http://127.0.0.1:8080";

function DashboardPage() {
    const [menus, setMenus] = useState([
        {title: "Scenarios", list: ["Option A", "Option B", "Option C"], selected: null},
        {title: "Charge sur le serveur", list: ["Faible", "Moyenne", "Forte"], selected: null},
        {title: "Installation", list: [], selected: null}
    ]);

    // Valeurs actuellement sélectionnées sur le graphique
    const [current, setCurrent] = useState({
        solar: 0,
        server: 0,
        battery: 0
    });

    const stats = [
        {title: "Production solaire", value: current.solar, unit: "W"},
        {title: "Consommation serveur", value: current.server, unit: "W"},
        {title: "Batterie", value: current.battery, unit: "%", "progress": true},
        {title: "Bilan énergétique", value: current.solar - current.server, unit: "W", direction: (current.solar-current.server) > 0 ? "up" : (current.solar-current.server) < 0 ? "down" : null},
        {title: "Temps restant", value: "14h 30", unit: ""},
    ];

    // Charge les installations
    useEffect(() => {
        const loadInstallations = async () => {
            //const response = await fetch(`${API}/api/installations`, {headers: {"Authorization": `Bearer ${bearer_token}`}});
            const installations:any = [
                {
                    "id": 3,
                    "name": "Nom de l'Installation",
                    "description": "Installation par defaut"
                }
            ]; // await response.json();
            console.log(installations);

            setMenus(menus => menus.map(menu =>
                menu.title=="Installation" ? {...menu, list: installations} : menu
            ));
        };
        loadInstallations();
    }, []);

    const selectItem = (menuIndex, item) => {
        const newMenus = [...menus];
        newMenus[menuIndex].selected = item;
        setMenus(newMenus);
    };

    return (<>
        <h1 className="mb-4">Tableau de bord</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 mb-4">
            {menus.map((menu, menuIndex) => (
                <details key={menu.title} className="relative group">
                    <summary className="cursor-pointer bg-white/5 p-4 rounded-xl list-none flex items-center justify-between">
                        {menu.title}
                        <span className="group-open:rotate-180">▼</span>
                    </summary>
                    <ul className="cursor-pointer lg:absolute p-3 w-full bg-white rounded-xl">
                        {menu.list.map((item) => (<li
                            key={item}
                            className={`text-black p-2 hover:underline ${menu.selected == item ? "font-bold bg-black/20 rounded-xl" : ""}`}
                            onClick={() => selectItem(menuIndex, item)}
                        >{item.name || item}</li>))}
                    </ul>
                </details>))}
        </div>

        <ListStatsGrid stats={stats}/>

        <div className="mt-4 bg-white/5 rounded-xl p-4">
            <BarChart onChange={setCurrent}/>
        </div>

    </>);
}

export default DashboardPage
  