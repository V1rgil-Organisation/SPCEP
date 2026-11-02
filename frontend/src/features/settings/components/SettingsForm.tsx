import CoordinateField from './CoordinateField';

import type {
    SettingsFormValues,
} from '../types/settings.types';

import type {
    FeedbackMessageData
} from "../../../shared/components/feedback-message";

import './SettingsForm.css';
import {FeedbackMessage} from "../../../shared/components/feedback-message";

type SettingsFormProps = {
    values: SettingsFormValues;
    isLoading: boolean;
    isSaving: boolean;
    message: FeedbackMessageData | null;
    onFieldChange: (field: keyof SettingsFormValues, value: string) => void;
    onSave: () => Promise<void>;
};

export default function SettingsForm({
                                         values,
                                         isLoading,
                                         isSaving,
                                         message,
                                         onFieldChange,
                                         onSave,
                                     }: SettingsFormProps) {
    async function handleSubmit(
        event: React.SubmitEvent<HTMLFormElement>,
    ) {
        event.preventDefault();
        await onSave();
    }

    return (
        <form className="settings-form" onSubmit={handleSubmit}>
            <section className="settings-form-section">
                <div className="settings-form-fields">
                    <CoordinateField
                        id="latitude"
                        label="Latitude"
                        value={values.latitude}
                        placeholder="44.791635"
                        min={-90}
                        max={90}
                        onChange={(value) => onFieldChange('latitude', value)}
                    />

                    <CoordinateField
                        id="longitude"
                        label="Longitude"
                        value={values.longitude}
                        placeholder="-0.611536"
                        min={-180}
                        max={180}
                        onChange={(value) => onFieldChange('longitude', value)}
                    />
                </div>
            </section>

            <div className="settings-form-actions">
                <button type="submit" className="settings-form-submit" disabled={isSaving || isLoading}>
                    Enregistrer les paramètres
                </button>
            </div>

            {message && (<FeedbackMessage message={message}/>)}


        </form>
    );
}