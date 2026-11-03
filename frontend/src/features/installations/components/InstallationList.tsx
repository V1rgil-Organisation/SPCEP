import type { Installation } from "../types/installation.types.ts";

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
            <p className="mt-6 text-white/70">
                Aucune installation disponible.
            </p>
        );
    }

    return (
        <div className="overflow-x-auto rounded-lg mt-6">
            <table className="w-full border-collapse">
                <thead>
                <tr className="bg-white/10">
                    <th className="w-1/3 border-b border-white/10 px-6 py-4 uppercase text-white/70 text-left">
                        Installation
                    </th>

                    <th className="border-b border-white/10 px-6 py-4 uppercase text-white/70 text-left">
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
                            className={`cursor-pointer transition-colors ${
                                isSelected
                                    ? "bg-white/20"
                                    : "bg-black/20 hover:bg-white/10"
                            }`}
                        >
                            <td className="border border-white/10 px-6 py-4 text-white/80">
                                {installation.name}
                            </td>

                            <td className="border border-white/10 px-6 py-4 text-white/80">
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