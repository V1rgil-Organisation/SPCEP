import { useState } from "react";
import type { Installation, NewInstallation } from "../types/installation.types.ts";
import "./InstallationList.css";
import InstallationFormFields from "./InstallationFormField.tsx";
import Button from "@/shared/components/button/Button.tsx";

interface InstallationsListProps {
    installations: Installation[];
    selectedInstallation: Installation | null;
    onSelectInstallation: (installation: Installation) => void;
    isAddingInstallation: boolean;
    onAddInstallation: (installation: NewInstallation) => Promise<void>;
    onCancelCreation: () => void;
    onDeleteInstallation: (installationId: number) => Promise<void>;
    onSaveInstallation: (installation: Installation) => Promise<void>;
}

export default function InstallationsList({
    installations,
    selectedInstallation,
    onSelectInstallation,
    isAddingInstallation,
    onAddInstallation,
    onCancelCreation,
    onDeleteInstallation,
    onSaveInstallation
}: InstallationsListProps) {
    const [editingInstallationId, setEditingInstallationId] = useState<number | null>(null);

    function getInstallationData(form: HTMLFormElement) {
        const formData = new FormData(form);

        return {
            name: (formData.get("name") as string).trim(),
            description: (formData.get("description") as string).trim() || null,
        };
    }


    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const newInstallation = getInstallationData(event.currentTarget);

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
                        const isSelected = installation.id === selectedInstallation?.id;
                        const isEditing = installation.id === editingInstallationId;

                        if (isEditing) {
                            const formId = `editInstallationForm-${installation.id}`;

                            return (
                                <tr
                                    key={installation.id}
                                    className="installations-list-row installations-list-row-new"
                                >
                                    <InstallationFormFields
                                        name={installation.name}
                                        description={installation.description ?? ""}
                                        formId={formId}
                                    />

                                    <td className="installations-list-cell">
                                        <div className="installations-list-actions">
                                            <form
                                                id={formId}
                                                onSubmit={async (event) => {
                                                    event.preventDefault();

                                                    const formData = getInstallationData(event.currentTarget);

                                                    if (!formData.name) return;

                                                    await onSaveInstallation({
                                                        ...installation,
                                                        ...formData,
                                                    });
                                                    setEditingInstallationId(null);
                                                }}
                                            />

                                            <div className="device-row-quantity-actions">
                                                <button
                                                    type="submit"
                                                    form={formId}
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
                                                    onClick={() => setEditingInstallationId(null)}
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 24 24" aria-hidden="true">
                                                        <path d="M0 0h24v24H0z" fill="none" />
                                                        <path fill="none" stroke="currentColor" strokeLinecap="square" strokeWidth="2" d="M5.75 7H14a6 6 0 0 1 0 12H6.5M8 10.5 4.5 7 8 3.5" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            );
                        }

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
                                    <div className="installations-list-actions">
                                        <button
                                            className={`device-row-action device-row-edit-action ${installation.userId === null ? "invisible pointer-events-none" : ""}`}
                                            title="Modifier l'installation"
                                            aria-label={`Modifier l'installation ${installation.name}`}
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                setEditingInstallationId(installation.id);
                                            }}
                                        >
                                            <svg
                                                viewBox="0 0 20 20"
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="20"
                                                height="20"
                                                fill="currentColor">
                                                <path
                                                    d="M14.846 1.403l3.752 3.753.625-.626A2.653 2.653 0 0015.471.778l-.625.625zm2.029 5.472l-3.752-3.753L1.218 15.028 0 19.998l4.97-1.217L16.875 6.875z" />
                                            </svg>
                                        </button>

                                        <Button
                                            variant="delete"
                                            invisible={installation.userId === null}
                                            onClick={() => {
                                                if (window.confirm("Voulez-vous vraiment supprimer cette installation ?")) {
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
                            <InstallationFormFields
                                name=""
                                description={null}
                                formId="newInstallationForm"
                            />

                            <td className="installations-list-cell">
                                <form
                                    id="newInstallationForm"
                                    onSubmit={handleSubmit}
                                />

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