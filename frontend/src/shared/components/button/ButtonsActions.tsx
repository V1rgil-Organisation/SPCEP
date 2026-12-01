import "./ButtonsActions.css";

interface ButtonsActionsProps {
    formId: string;
    onCancel: () => void;
    disabled?: boolean;
    error?: string | null;
    saveLabel?: string;
}

export default function ButtonsActions({
    formId,
    onCancel,
    disabled = false,
    error,
    saveLabel,
}: ButtonsActionsProps) {
    return (
        <div className="actions">
            <button
                type="submit"
                form={formId}
                className="icon save-action"
                title="Enregistrer"
                aria-label={saveLabel}
                disabled={disabled}
            >
                <svg xmlns="http://www.w3.org/2000/svg"
                    width="1.5em"
                    height="1.5em"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <path d="M0 0h24v24H0z" fill="none" />
                    <path
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="m4 12 6 6L20 6" />
                </svg>
            </button>

            <button
                type="button"
                className="icon cancel-action"
                title="Annuler"
                aria-label="Annuler la modification"
                onClick={onCancel}
                disabled={disabled}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1.5em"
                    height="1.5em"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <path d="M0 0h24v24H0z" fill="none" />
                    <path
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="square"
                        strokeWidth="2"
                        d="M5.75 7H14a6 6 0 0 1 0 12H6.5M8 10.5 4.5 7 8 3.5"
                    />
                </svg>
            </button>

            {error && <span role="alert">{error}</span>}
        </div>
    );


}