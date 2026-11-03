import {BrowserRouter, Route, Routes} from 'react-router-dom';

import {PAGES} from '../config/pages';
import {AppNavigationBar} from "../shared/components/app-navigation-bar";
import ProtectedRoute from '../features/auth/components/ProtectedRoute';
import LoginPage from '../features/auth/pages/LoginPage.tsx';

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<LoginPage/>}/>
                <Route element={<ProtectedRoute/>}>
                        <Route element={<AppNavigationBar/>}>
                            {PAGES.map(({path, component: Component}) => (
                                <Route key={path} path={path} element={<Component/>}/>
                            ))}
                        </Route>
                </Route>
                <Route path="*" element={<LoginPage/>}/>
            </Routes>
        </BrowserRouter>
    );
}