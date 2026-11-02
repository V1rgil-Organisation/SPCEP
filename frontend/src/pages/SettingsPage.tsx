import SettingsForm from '../features/settings/components/SettingsForm';
import useSettings from '../features/settings/hooks/useSettings';

import './SettingsPage.css';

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
            <h1 className="settings-page-title">Paramètres</h1>

            <SettingsForm
                values={values}
                isLoading={isLoading}
                isSaving={isSaving}
                message={message}
                onFieldChange={updateField}
                onSave={saveSettings}
            />
        </>
    );
}