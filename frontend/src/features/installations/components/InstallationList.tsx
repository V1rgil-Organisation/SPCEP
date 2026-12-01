import type { Installation, NewInstallation } from "../types/installation.types.ts";
import "./InstallationList.css";
import Button from "@/shared/components/button/Button.tsx";

interface InstallationsListProps {
    installations: Installation[];
    selectedInstallation: Installation | null;
    onSelectInstallation: (installation: Installation) => void;
    isAddingInstallation: boolean;
    onAddInstallation: (installation: NewInstallation) => Promise<void>;
    onCancelCreation: () => void;
    onDeleteInstallation: (installationId: number) => Promise<void>;
}

export default function InstallationsList({
    installations,
    selectedInstallation,
    onSelectInstallation,
    isAddingInstallation,
    onAddInstallation,
    onCancelCreation,
    onDeleteInstallation
}: InstallationsListProps) {
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const newInstallation: NewInstallation = {
            name: (formData.get("name") as string).trim(),
            description: (formData.get("description") as string).trim() || null,
        };

        if (!newInstallation.name) {
            return;
        }

        await onAddInstallation(newInstallation);
    };

    return (
        <div className="installations-list">
            <table className="installations-list-table">
                <thead>
                    <tr className="installations-list-header">
                        <th className="installations-list-name-header">
                            Installation
                        </th>

                        <th className="installations-list-header-cell">
                            Description
                        </th>

                        <th className="installations-list-header-cell">
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {installations.map((installation) => {
                        const isSelected =
                            installation.id === selectedInstallation?.id;

                        return (
                            <tr
                                key={installation.id}
                                onClick={() => onSelectInstallation(installation)}
                                aria-selected={isSelected}
                                className={`installations-list-row ${isSelected ? "is-selected" : ""}`}
                            >
                                <td className="installations-list-cell">
                                    {installation.name}
                                </td>

                                <td className="installations-list-cell">
                                    {installation.description ?? "Aucune description"}
                                </td>

                                <td className="installations-list-cell">
                                    <div className="flex justify-end">
                                        <Button
                                            variant="delete"
                                            invisible={installation.userId === null}
                                            onClick={() => {
                                                if (window.confirm("Voulez-vous vraiment supprimer ce scénario ?")) {
                                                    onDeleteInstallation(installation.id);
                                                }
                                            }}
                                        >
                                            Supprimer
                                        </Button>
                                    </div>
                                </td>

                            </tr>
                        );
                    })}

                    {isAddingInstallation && (
                        <tr className="installations-list-row installations-list-row-new">
                            <td className="installations-list-cell">
                                <form
                                    id="newInstallationForm"
                                    onSubmit={handleSubmit}
                                >
                                    <input
                                        type="text"
                                        name="name"
                                        className="installations-list-input"
                                        placeholder="Nom de l'installation"
                                        required
                                        autoFocus
                                    />
                                </form>
                            </td>

                            <td className="installations-list-cell">
                                <input
                                    type="text"
                                    name="description"
                                    className="installations-list-input"
                                    form="newInstallationForm"
                                    placeholder="Description"
                                />
                            </td>

                            <td className="installations-list-cell">
                                <div className="device-row-quantity-actions">

                                    <button
                                        type="submit"
                                        form="newInstallationForm"
                                        className="device-row-quantity-icon device-row-save-action"
                                        title="Enregistrer"
                                        aria-label="Enregistrer l'installation"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="M0 0h24v24H0z" fill="none" />
                                            <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m4 12 6 6L20 6" />
                                        </svg>
                                    </button>
                                    <button
                                        type="button"
                                        className="device-row-quantity-icon device-row-cancel-action"
                                        title="Annuler"
                                        aria-label="Annuler la modification"
                                        onClick={onCancelCreation}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="M0 0h24v24H0z" fill="none" />
                                            <path fill="none" stroke="currentColor" strokeLinecap="square" strokeWidth="2" d="M5.75 7H14a6 6 0 0 1 0 12H6.5M8 10.5 4.5 7 8 3.5" />
                                        </svg>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    )}

                    {installations.length === 0 && !isAddingInstallation && (
                        <tr>
                            <td colSpan={2}>
                                Aucune installation disponible.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}