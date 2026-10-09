import NavigationLinks from './NavigationLinks';

import type {PageConfig} from '../../../../config/pages';
import '../AppNavigationBar.css';

type SidebarProps = {
    pages: PageConfig[];
};

export default function Sidebar({pages}: SidebarProps) {
    return (
        <aside className="navigation-sidebar">
            <h4 className="navigation-sidebar-title">SPCEP</h4>

            <nav className="navigation-sidebar-links">
                <NavigationLinks pages={pages}/>
            </nav>
        </aside>
    );
}