import { useCallback, useEffect, useState } from 'react';
import {
    getInstallations,
    addInstallation as addInstallationRequest,
    deleteInstallation as deleteInstallationRequest,
    saveInstallation as saveInstallationRequest,
} from '../services/installation.service';
import type { NewInstallation, Installation, } from '../types/installation.types';
import { type FeedbackMessageData, FeedbackMessageType, } from '../../../shared/components/feedback-message';

function getErrorMessage(error: unknown): string {
    if (error instanceof Error) { return error.message; }

    return 'Une erreur inattendue est survenue.';
}

export function useInstallations() {
    const [installations, setInstallations] = useState<Installation[]>([]);
    const [selectedInstallation, setSelectedInstallation] = useState<Installation | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState<FeedbackMessageData | null>(null);

    const fetchInstallations = useCallback(async () => {
        try {
            const installations = await getInstallations();

            setInstallations(installations);

            return installations;
        } catch (error: unknown) {
            setMessage({
                text: getErrorMessage(error),
                type: FeedbackMessageType.ERROR,
            });

            throw error;
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        let isMounted = true;

        async function loadInstallations() {
            try {
                const installations = await getInstallations();

                if (!isMounted) return;

                setInstallations(installations);

                if (installations.length > 0) {
                    setSelectedInstallation(installations[0]);
                }
            } catch (error: unknown) {
                if (!isMounted) return;

                setMessage({
                    text: getErrorMessage(error),
                    type: FeedbackMessageType.ERROR,
                });
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        void loadInstallations();

        return () => {
            isMounted = false;
        };
    }, []);

    const addInstallation = useCallback(async (installation: NewInstallation) => {
        setIsSaving(true);
        setMessage(null);

        try {
            const createdInstallation = await addInstallationRequest(installation);

            const updatedInstallations = await fetchInstallations();

            const newSelectedInstallation = updatedInstallations.find(
                installation => installation.id === createdInstallation.id
            );

            if (newSelectedInstallation) {
                setSelectedInstallation(newSelectedInstallation);
            }

            setMessage({
                text: 'Installation ajoutée avec succès.',
                type: FeedbackMessageType.SUCCESS,
            });
        } catch (error: unknown) {
            setMessage({
                text: getErrorMessage(error),
                type: FeedbackMessageType.ERROR,
            });

            throw error;
        } finally {
            setIsSaving(false);
        }
    }, [fetchInstallations]);

    const deleteInstallation = useCallback(async (installationId: number) => {
        setMessage(null);

        try {
            await deleteInstallationRequest(installationId);
            const updatedInstallations = await getInstallations();
            setInstallations(updatedInstallations);

            if (selectedInstallation?.id === installationId) {
                setSelectedInstallation(updatedInstallations[0] ?? null);
            }
        } catch (error) {
            setMessage({
                text: getErrorMessage(error),
                type: FeedbackMessageType.ERROR,
            });
        }
    }, [selectedInstallation]);

    const saveInstallation = useCallback(async (installation: Installation) => {
        setIsSaving(true);
        setMessage(null);

        try {
            await saveInstallationRequest(installation);

            const updatedInstallations = await getInstallations();
            setInstallations(updatedInstallations);

            const updatedInstallation = updatedInstallations.find(
                updated => updated.id === installation.id
            );


            if (updatedInstallation) {
                setSelectedInstallation(updatedInstallation);
            }

            setMessage({
                text: 'Installation sauvegardée avec succès.',
                type: FeedbackMessageType.SUCCESS,
            });

        } catch (error: unknown) {
            setMessage({
                text: getErrorMessage(error),
                type: FeedbackMessageType.ERROR,
            });

            throw error;
        } finally {
            setIsSaving(false);
        }
    }, []);


    return {
        installations,
        selectedInstallation,
        isLoading,
        isSaving,
        message,
        fetchInstallations,
        addInstallation,
        setSelectedInstallation,
        deleteInstallation,
        saveInstallation
    };
}