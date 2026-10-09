import { Outlet } from 'react-router-dom';

import { PAGES } from '../../../config/pages';
import './AppNavigationBar.css';

import Sidebar from './components/Sidebar';
import MobileNavigation from './components/MobileNavigation';

export default function AppNavigationBar() {
    const navigationPages = PAGES.filter(
        ({ showInNavigation }) => showInNavigation !== false,
    );

    return (
        <>
            <Sidebar pages={navigationPages} />

            <main className="page-content">
                <Outlet />
            </main>

            <MobileNavigation pages={navigationPages} />
        </>
    );
}