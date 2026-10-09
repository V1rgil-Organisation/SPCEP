import NavigationLinks from './NavigationLinks';

import type {PageConfig} from '../../../../config/pages';

type MobileNavigationProps = {
    pages: PageConfig[];
};

export default function MobileNavigation({pages,}: MobileNavigationProps) {
    return (
        <nav
            className="navigation-mobile-bar">
            <NavigationLinks pages={pages} mobile={true}/>
        </nav>
    );
}