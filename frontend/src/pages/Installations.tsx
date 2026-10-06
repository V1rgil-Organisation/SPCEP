import { useState } from "react";

export default function Installations() {
    const installations = {
        "installation1": "4 panneaux et 1 batterie",
        "installation2": "6 panneaux et 2 batteries",
        "installation3": "2 panneaux et 2 batteries"
    };

    
    const [selectedInstallation, setSelectedInstallation] = useState(Object.keys(installations)[0]);

    return (
        <>
            <h1>Périphériques</h1>

            <div className="overflow-x-auto rounded-lg mt-6">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-white/10">
                            <th className="w-1/3 border-b border-white/10 px-6 py-4 uppercase text-white/70">Installation</th>
                            <th className="border-b border-white/10 px-6 py-4 uppercase text-white/70">Description</th>
                        </tr>
                    </thead>
                    <tbody>

                        {Object.entries(installations).map(([installation, description]) => {
                            const isSelected = installation === selectedInstallation;

                            return (
                                <tr key={installation}
                                    onClick={() => setSelectedInstallation(installation)}
                                    className={`cursor-pointer transition-colors ${isSelected ? "bg-white/20" : "bg-black/20 hover:bg-white/10"}`}>
                                    <td className="border border-white/10 px-6 py-4 text-white/80">{installation}</td>
                                    <td className="border border-white/10 px-6 py-4 text-white/80">{description}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </>
    )
}