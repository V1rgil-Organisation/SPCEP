import './CoordinateField.css';

type CoordinateFieldProps = {
    id: string;
    label: string;
    value: string;
    placeholder: string;
    min: number;
    max: number;
    onChange: (value: string) => void;
};

export default function CoordinateField({id, label, value, placeholder, min, max, onChange,}: CoordinateFieldProps) {
    return (
        <div className="coordinate-field">
            <label htmlFor={id} className="coordinate-field-label">
                {label}
            </label>

            <input
                id={id}
                name={id}
                type="number"
                step="any"
                min={min}
                max={max}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className="coordinate-field-input"
                placeholder={placeholder}
                required
            />
        </div>
    );
}