import {SettingsForm, useSettings} from '@/features/settings';

export default function SettingsPage() {
    const {
        values,
        isLoading,
        isSaving,
        message,
        updateField,
        saveSettings,
    } = useSettings();

    return (
        <>
            <h1>Paramètres</h1>

            <div className={"mt-4"}>
                <SettingsForm
                    values={values}
                    isLoading={isLoading}
                    isSaving={isSaving}
                    message={message}
                    onFieldChange={updateField}
                    onSave={saveSettings}
                />
            </div>
        </>
    );
}