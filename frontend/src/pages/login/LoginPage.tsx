import {Navigate, useLocation} from 'react-router-dom';

import {LoginForm, useAuth} from '../../features/auth';

interface LocationState {
    from?: {pathname: string; search?: string};
}

export default function LoginPage() {
    const {isAuthenticated} = useAuth();
    const location = useLocation();
    const from = (location.state as LocationState | null)?.from;
    const redirectTo = from ? `${from.pathname}${from.search ?? ''}` : '/';

    if (isAuthenticated) {
        return <Navigate to={redirectTo} replace/>;
    }

    return (
        <main className="login">
            <LoginForm redirectTo={redirectTo}/>
        </main>
    );
}
