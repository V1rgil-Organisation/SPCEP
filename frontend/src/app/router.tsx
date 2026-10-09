import {BrowserRouter, Routes, Route} from 'react-router-dom';

import {PAGES} from '../config/pages';
import {AppNavigationBar} from "../shared/components/app-navigation-bar";

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<AppNavigationBar/>}>
                    {PAGES.map(({path, component: Component}) => (
                        <Route
                            key={path}
                            path={path}
                            element={<Component/>}
                        />
                    ))}
                </Route>
            </Routes>
        </BrowserRouter>
    );
}