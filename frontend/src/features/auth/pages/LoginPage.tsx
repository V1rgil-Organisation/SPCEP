import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ApiError } from '../../../api/apiClient.ts';
import { useAuth } from '../useAuth.ts';
import './LoginPage.css';

interface LocationState {
    from?: { pathname: string; search?: string };
}

function getErrorMessage(error: unknown): string {
    if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
        return "Nom d'utilisateur ou mot de passe incorrect.";
    }
    if (error instanceof TypeError) {
        return 'Impossible de joindre le serveur.';
    }
    return error instanceof Error ? error.message : 'Une erreur est survenue.';
}

export default function LoginPage() {
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const from = (location.state as LocationState | null)?.from;
    const redirectTo = from ? `${from.pathname}${from.search ?? ''}` : '/';
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (isAuthenticated) {
        return <Navigate to={redirectTo} replace />;
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError(null);
        setIsSubmitting(true);

        try {
            await login({ name: name.trim(), password });
            navigate(redirectTo, { replace: true });
        } catch (err) {
            setError(getErrorMessage(err));
            setPassword('');
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <main className="login">
            <form className="login__form" onSubmit={handleSubmit}>
                <h1>Connexion</h1>
                <label htmlFor="name">Nom d&apos;utilisateur</label>
                <input id="name" value={name} onChange={(event) => setName(event.target.value)} autoComplete="username" autoFocus required />
                <label htmlFor="password">Mot de passe</label>
                <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
                {error && <p role="alert" className="login__error">{error}</p>}
                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Connexion…' : 'Se connecter'}
                </button>
            </form>
        </main>
    );
}
