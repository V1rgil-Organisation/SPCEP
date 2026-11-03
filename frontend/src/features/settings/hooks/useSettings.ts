    import {useCallback, useEffect, useState} from 'react';
    import {getSettings, saveSettings as saveSettingsRequest} from '../services/settingsService';
    import type {SettingsFormValues, SettingsParameters,} from '../types/settings.types';
    import {type FeedbackMessageData, FeedbackMessageType} from '../../../shared/components/feedback-message'

    const INITIAL_VALUES: SettingsFormValues = {
        latitude: '',
        longitude: '',
    };

    function getErrorMessage(error: unknown): string {
        if (error instanceof Error) {
            return error.message;
        }

        return 'Une erreur inattendue est survenue.';
    }

    export default function useSettings() {
        const [values, setValues] = useState<SettingsFormValues>(INITIAL_VALUES);
        const [isLoading, setIsLoading] = useState(true);
        const [isSaving, setIsSaving] = useState(false);
        const [message, setMessage] = useState<FeedbackMessageData | null>(null);

        useEffect(() => {
            let isMounted = true;

            async function loadSettings() {
                try {
                    const settings = await getSettings();

                    if (!isMounted) {
                        return;
                    }

                    setValues({
                        latitude: settings.latitude == null
                            ? ''
                            : String(settings.latitude),
                        longitude: settings.longitude == null
                            ? ''
                            : String(settings.longitude),
                    });
                } catch (error: unknown) {
                    if (!isMounted) {
                        return;
                    }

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

            void loadSettings();

            return () => {
                isMounted = false;
            };
        }, []);

        const updateField = useCallback(
            (field: keyof SettingsFormValues, value: string) => {
                setValues((currentValues) => ({
                    ...currentValues,
                    [field]: value,
                }));

                setMessage(null);
            },
            [],
        );

        const saveSettings = useCallback(async () => {
            const latitude = Number(values.latitude);
            const longitude = Number(values.longitude);

            const settings: SettingsParameters = {
                latitude,
                longitude,
            };

            setIsSaving(true);
            setMessage(null);

            try {
                await saveSettingsRequest(settings);

                setMessage({
                    text: 'Paramètres sauvegardés.',
                    type: FeedbackMessageType.SUCCESS,
                });
            } catch (error: unknown) {
                setMessage({
                    text: getErrorMessage(error),
                    type: FeedbackMessageType.ERROR,
                });
            } finally {
                setIsSaving(false);
            }
        }, [values]);

        return {
            values,
            isLoading,
            isSaving,
            message,
            updateField,
            saveSettings,
        };
    }