import { useEffect, useState } from "react";
import type { Installation } from "../types/installation.types";
import { getInstallations } from "../services/installationService";

export function useInstallations() {
    const [installations, setInstallations] = useState<Installation[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadInstallations() {
            try {
                const data = await getInstallations();
                setInstallations(data);
            } catch (err) {
                console.error("Erreur lors du chargement des installations :", err);

                setError("Impossible de récupérer les installations.");
            } finally {
                setLoading(false);
            }
        }

        loadInstallations();
    }, []);

    return {
        installations,
        loading,
        error,
    };
}