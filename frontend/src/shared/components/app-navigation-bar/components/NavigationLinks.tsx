import {NavLink} from 'react-router-dom';

import type {PageConfig} from '../../../../config/pages';
import '../AppNavigationBar.css';

type NavigationLinksProps = {
    pages: PageConfig[];
    mobile?: boolean;
};

export default function NavigationLinks({pages, mobile = false,}: NavigationLinksProps) {
    return (
        <>
            {pages.map(({name, path}) => (
                <NavLink
                    key={path}
                    to={path}
                    end={path === '/'}
                    className={({isActive}) => {
                        const navigationLinkClasses = [
                            mobile
                                ? 'navigation-mobile-bar-link'
                                : 'navigation-sidebar-link',
                            isActive
                                ? 'navigation-link-active'
                                : 'navigation-link-inactive',
                        ];

                        return navigationLinkClasses.join(' ');
                    }}
                >
                    {mobile ? (
                        <span className="navigation-mobile-bar-link-label">
                            {name}
                        </span>
                    ) : (name)}
                </NavLink>
            ))}
        </>
    );
}