import {lazy, Suspense} from 'react';
import {BrowserRouter, Route, Routes} from 'react-router-dom';

import {ROUTES} from '../config/routes';
import {AppNavigationBar} from './layout/app-navigation-bar';
import {ProtectedRoute} from '../features/auth';

const DashboardPage = lazy(() => import('../pages/DashboardPage.tsx'));
const InstallationsPage = lazy(() => import('../pages/InstallationsPage.tsx'));
const LoginPage = lazy(() => import('../pages/LoginPage.tsx'));
const PresentationPage = lazy(() => import('../pages/PresentationPage.tsx'));
const ScenariosPage = lazy(() => import('../pages/ScenariosPage.tsx'));

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Suspense fallback={<p>Chargement…</p>}>
                <Routes>
                    <Route path={ROUTES.LOGIN} element={<LoginPage/>}/>
                    <Route path={ROUTES.PRESENTATION} element={<PresentationPage/>}/>
                    <Route element={<ProtectedRoute/>}>
                        <Route element={<AppNavigationBar/>}>
                            <Route path={ROUTES.DASHBOARD} element={<DashboardPage/>}/>
                            <Route path={ROUTES.INSTALLATIONS} element={<InstallationsPage/>}/>
                            <Route path={ROUTES.SCENARIOS} element={<ScenariosPage/>}/>
                        </Route>
                    </Route>
                    <Route path="*" element={<LoginPage/>}/>
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}
