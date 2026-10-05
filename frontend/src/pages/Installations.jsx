import { useState } from "react";

export default function InstallationPage() {
    let installations = new Map(
        [
            ["installation1", "4 panneaux et 1 batterie"],
            ["installation2", "6 panneaux et 2 batteries"]
        ]
    );

    const [selectedInstallation, setSelectedInstallation] = useState(installations.keys().next().value);

    return (
        <>
            <h1>Périphériques</h1>

            <div>
                <table className="w-full border-separate border-spacing-0">
                    <thead>
                        <tr>
                            <th className="w-1/3 rounded-tl-md border border-gray-500 bg-gray-100 px-4 py-3 font-normal text-gray-600">Installation</th>
                            <th className="rounded-tr-md border border-gray-500 bg-gray-100 px-4 py-3 font-normal text-gray-600">Description</th>
                        </tr>
                    </thead>
                    <tbody>

                        {Array.from(installations.entries()).map(([installation, description]) => {
                            const isSelected = installation === selectedInstallation;

                            return (
                                <tr key={installation}
                                    onClick={() => setSelectedInstallation(installation)}
                                    className={`cursor-pointer transition-colors ${isSelected ? "bg-gray-300" : "bg-gray-100 hover:bg-gray-200"}`}>
                                    <td className="border border-gray-500 px-4 py-3">{installation}</td>
                                    <td className="border border-gray-500 px-4 py-3">{description}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </>
    )
}