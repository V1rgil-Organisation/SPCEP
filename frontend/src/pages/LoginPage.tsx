import {useEffect} from 'react';
import {Link, Navigate, useLocation, useNavigate} from 'react-router-dom';

import {ROUTES} from '../config/routes';
import {LoginForm, useAuth} from '../features/auth';

interface LocationState {
    from?: {pathname: string; search?: string};
}

export default function LoginPage() {
    const {isAuthenticated} = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const from = (location.state as LocationState | null)?.from;
    const redirectTo = from ? `${from.pathname}${from.search ?? ''}` : '/';

    useEffect(() => {
        function handleShortcut(event: KeyboardEvent) {
            const target = event.target;
            const isEditing = target instanceof HTMLElement
                && (target.isContentEditable || target.closest('input, textarea, select, [contenteditable="true"]'));

            if (event.key.toLowerCase() === 'p' && !event.altKey && !event.ctrlKey && !event.metaKey && !event.repeat && !isEditing) {
                navigate(ROUTES.PRESENTATION);
            }
        }

        window.addEventListener('keydown', handleShortcut);
        return () => window.removeEventListener('keydown', handleShortcut);
    }, [navigate]);

    if (isAuthenticated) {
        return <Navigate to={redirectTo} replace/>;
    }

    return (
        <main className="login">
            <LoginForm redirectTo={redirectTo}/>
            <Link className="login__presentation-link" to={ROUTES.PRESENTATION}>
                Mode présentation <kbd>P</kbd>
            </Link>
        </main>
    );
}
