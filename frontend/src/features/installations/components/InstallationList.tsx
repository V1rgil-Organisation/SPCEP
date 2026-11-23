import type { Installation } from "../types/installation.types.ts";
import "./InstallationList.css";

interface InstallationsListProps {
    installations: Installation[];
    selectedInstallation: Installation | null;
    onSelectInstallation: (installation: Installation) => void;
}

export default function InstallationsList({
    installations,
    selectedInstallation,
    onSelectInstallation,
}: InstallationsListProps) {
    if (installations.length === 0) {
        return (
            <p className="installations-list-empty">
                Aucune installation disponible.
            </p>
        );
    }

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
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}