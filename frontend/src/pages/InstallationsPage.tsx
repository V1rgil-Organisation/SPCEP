import { useState } from "react";
import { InstallationDetails, InstallationList, useInstallations } from "../features/installations";
import Button from "@/shared/components/button/Button";
import FeedbackMessage from "@/shared/components/feedback-message/FeedbackMessage";

export default function InstallationsPage() {
    const {
        installations,
        selectedInstallation,
        isLoading,
        isSaving,
        message,
        addInstallation,
        setSelectedInstallation,
        deleteInstallation
    } = useInstallations();

    const [isAddingInstallation, setIsAddingInstallation] = useState(false);

    return (
        <>
            <h1>Installations</h1>

            <div className="flex items-center justify-end mb-4">
                <Button onClick={() => {
                    setSelectedInstallation(null);
                    setIsAddingInstallation(true)
                }}>
                    + Nouvelle installation
                </Button>
            </div>

            {isLoading && <p className="mt-6 text-white/70">Chargement des installations…</p>}
            {message && <FeedbackMessage message={message} />}

            {!isLoading && (
                <>
                    <InstallationList
                        installations={installations}
                        selectedInstallation={selectedInstallation}
                        onSelectInstallation={(installation) => setSelectedInstallation(installation)}
                        isAddingInstallation={isAddingInstallation}
                        onAddInstallation={async (period) => {
                            try {
                                await addInstallation(period);
                                setIsAddingInstallation(false);
                            } catch { }
                        }}
                        onCancelCreation={() => setIsAddingInstallation(false)}
                        onDeleteInstallation={deleteInstallation}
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
