import {useState} from 'react'
import {ListStatsGrid} from '../shared/components/ListStatsGrid.tsx'

function DashboardPage() {
    const [menus, setMenus] = useState([
        {title: "Scenarios", list: ["Option A", "Option B", "Option C"], selected: null},
        {title: "Charge sur le serveur", list: ["Faible", "Moyenne", "Forte"], selected: null},
        {title: "Installation", list: ["Maison", "Bureau", "Serveur"], selected: null}
    ]);

    const stats = [
        {title: "Production solaire", value: 15, unit: "W"},
        {title: "Consommation serveur", value: 116, unit: "W"},
        {title: "Batterie", value: 25, unit: "%", "progress": true},
        {title: "Bilan énergétique", value: -104, unit: "W", direction: "down"},
        {title: "Temps restant", value: "14h 30", unit: ""},
    ];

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
                    <summary
                        className="cursor-pointer bg-white/5 p-4 rounded-xl list-none flex items-center justify-between">
                        {menu.title}
                        <span className="group-open:rotate-180">▼</span>
                    </summary>
                    <ul className="cursor-pointer lg:absolute p-3 w-full bg-white rounded-xl">
                        {menu.list.map((item) => (<li
                            key={item}
                            className={`text-black p-2 hover:underline ${menu.selected == item ? "font-bold bg-black/20 rounded-xl" : ""}`}
                            onClick={() => selectItem(menuIndex, item)}
                        >{item}</li>))}
                    </ul>
                </details>))}
        </div>
        <ListStatsGrid stats={stats}/>
    </>);
}

export default DashboardPage
  