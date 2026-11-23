import {Outlet} from 'react-router-dom';

import {PAGES} from '../../../config/routes';
import './AppNavigationBar.css';

import Sidebar from './Sidebar';
import MobileNavigation from './MobileNavigation';

export default function AppNavigationBar() {
    const navigationPages = PAGES.filter(
        ({showInNavigation}) => showInNavigation !== false,
    );

    return (
        <>
            <Sidebar pages={navigationPages}/>

            <main className="page-content">
                <Outlet/>
            </main>

            <MobileNavigation pages={navigationPages}/>
        </>
    );
}