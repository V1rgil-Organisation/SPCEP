import {useState} from "react";
import {InstallationDetails, InstallationList, useInstallations} from "../features/installations";

export default function InstallationsPage() {
    const {installations, loading, error} = useInstallations();
    const [selectedInstallationId, setSelectedInstallationId] = useState<number | null>(null);

    const selectedInstallation =
        installations.find((installation) => installation.id === selectedInstallationId)
        ?? installations[0]
        ?? null;

    return (
        <>
            <h1>Installations</h1>

            {loading && <p className="mt-6 text-white/70">Chargement des installations…</p>}
            {error && <p role="alert" className="mt-6 text-red-300">{error}</p>}

            {!loading && !error && (
                <>
                    <InstallationList
                        installations={installations}
                        selectedInstallation={selectedInstallation}
                        onSelectInstallation={(installation) => setSelectedInstallationId(installation.id)}
                    />

                    {selectedInstallation && (
                        <InstallationDetails
                            installationId={selectedInstallation.id}
                            editable={selectedInstallation.userId !== null}
                        />
                    )}
                </>
            )}
        </>
    );
}
