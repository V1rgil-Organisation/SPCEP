import {useState} from "react";
import InstallationDetails from "../features/installations/components/InstallationDetails";
import InstallationsList from "../features/installations/components/InstallationList";
import {useInstallations} from "../features/installations/hooks/useInstallation";

export default function InstallationsPage() {
    const {installations, loading, error} = useInstallations();
    const [selectedInstallationId, setSelectedInstallationId] = useState<number | null>(null);

    const selectedInstallation =
        installations.find((installation) => installation.id === selectedInstallationId)
        ?? installations[0]
        ?? null;

    return (
        <>
            <h1>Périphériques</h1>

            {loading && <p className="mt-6 text-white/70">Chargement des installations…</p>}
            {error && <p role="alert" className="mt-6 text-red-300">{error}</p>}

            {!loading && !error && (
                <>
                    <InstallationsList
                        installations={installations}
                        selectedInstallation={selectedInstallation}
                        onSelectInstallation={(installation) => setSelectedInstallationId(installation.id)}
                    />

                    {selectedInstallation && (
                        <InstallationDetails installationId={selectedInstallation.id}/>
                    )}
                </>
            )}
        </>
    );
}
