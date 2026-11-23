import NavigationLinks from './NavigationLinks';
import {useNavigate} from 'react-router-dom';

import type {PageConfig} from '../../../config/routes';
import {useAuth} from '../../../features/auth';
import './AppNavigationBar.css';
import ThemeToggle from '../../../features/theme/components/ThemeToggle';

type SidebarProps = {
    pages: PageConfig[];
};

export default function Sidebar({pages}: SidebarProps) {
    const {user, logout} = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate('/login', {replace: true});
    }

    return (
        <aside className="navigation-sidebar">
            <div className="navigation-sidebar-brand">
                <h4 className="navigation-sidebar-title">☼ SPCEP</h4>
            </div>

            <nav className="navigation-sidebar-links">
                <NavigationLinks pages={pages}/>
            </nav>

            <div className="navigation-sidebar-theme-toggle">
                <ThemeToggle/>
            </div>
            <div className="navigation-sidebar-account">
                <span>{user?.name}</span>
                <button type="button" onClick={handleLogout}>
                    Déconnexion
                </button>
            </div>
        </aside>
    );
}