import {useState, type FormEvent} from "react";
import type {Battery, BatteryType, Panel, PanelType} from "../types/device.types";
import {setDeviceQuantity} from "../services/device.service";
import "./DeviceRow.css";

type DeviceRowProps = {
    installationId: number;
    editable: boolean;
    onDevicesChanged: () => void;
    panels: Panel[];
    batteries: Battery[];
    device: PanelType | BatteryType;
    isPanel: boolean;
    visibility: boolean;
};

export default function DeviceRow({
                                      installationId,
                                      editable,
                                      onDevicesChanged,
                                      panels,
                                      batteries,
                                      device,
                                      isPanel,
                                      visibility
                                  }: DeviceRowProps) {
    const [editing, setEditing] = useState(false);
    const [newQuantity, setNewQuantity] = useState(0);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const features = "power" in device ? featuresPanel(device) : featuresBattery(device);
    const quantity = quantityDevice(installationId, panels, batteries, device, isPanel);
    const quantityFormId = `quantity-form-${isPanel ? "panel" : "battery"}-${device.id}`;

    if (!visibility && quantity === 0) return null;

    const type = isPanel ? "Panneau" : "Batterie";

    function startEditing() {
        if (!editable) return;
        setNewQuantity(quantity);
        setError(null);
        setEditing(true);
    }

    async function saveQuantity(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!Number.isInteger(newQuantity) || newQuantity < 0) {
            setError("La quantité doit être un entier positif ou nul.");
            return;
        }

        setSaving(true);
        setError(null);
        try {
            await setDeviceQuantity(installationId, device.id, newQuantity, isPanel);
            setEditing(false);
        } catch (saveError) {
            console.error("Impossible de modifier la quantité du périphérique.", saveError);
            setError("Impossible de modifier la quantité du périphérique.");
        } finally {
            setSaving(false);
            onDevicesChanged();
        }
    }

    return (
        <tr className="device-row">
            <td className="device-row-cell">{type}</td>
            <td className="device-row-cell">{device.name}</td>
            <td className="device-row-cell">{features}</td>
            <td className="device-row-cell device-row-quantity-cell">
                {editing && editable ? (
                    <form id={quantityFormId} className="device-row-quantity-form" onSubmit={saveQuantity}>
                        <input
                            type="number"
                            min="0"
                            step="1"
                            aria-label={`Quantité de ${device.name}`}
                            value={newQuantity}
                            onChange={(event) => setNewQuantity(Number(event.target.value))}
                            disabled={saving}
                            autoFocus
                        />
                    </form>
                ) : (
                    `x${quantity}`
                )}
            </td>
            <td className="device-row-cell device-row-actions-cell">
                {editing && editable ? (
                    <div className="device-row-quantity-actions">
                        <button
                            type="submit"
                            form={quantityFormId}
                            className="device-row-quantity-icon device-row-save-action"
                            title="Enregistrer"
                            aria-label="Enregistrer la quantité"
                            disabled={saving}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M0 0h24v24H0z" fill="none"/>
                                <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m4 12 6 6L20 6"/>
                            </svg>
                        </button>
                        <button
                            type="button"
                            className="device-row-quantity-icon device-row-cancel-action"
                            title="Annuler"
                            aria-label="Annuler la modification"
                            disabled={saving}
                            onClick={() => {
                                setEditing(false);
                                setError(null);
                            }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M0 0h24v24H0z" fill="none"/>
                                <path fill="none" stroke="currentColor" strokeLinecap="square" strokeWidth="2" d="M5.75 7H14a6 6 0 0 1 0 12H6.5M8 10.5 4.5 7 8 3.5"/>
                            </svg>
                        </button>
                        {error && <span role="alert">{error}</span>}
                    </div>
                ) : (
                    <button
                        className="device-row-action device-row-edit-action"
                        title={editable ? "Modifier la quantité" : "Cette installation ne vous appartient pas"}
                        aria-label={`Modifier la quantité de ${device.name}`}
                        disabled={!editable || saving}
                        onClick={startEditing}
                    >
                        <svg
                            viewBox="0 0 20 20"
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            fill="currentColor">
                            <path
                                d="M14.846 1.403l3.752 3.753.625-.626A2.653 2.653 0 0015.471.778l-.625.625zm2.029 5.472l-3.752-3.753L1.218 15.028 0 19.998l4.97-1.217L16.875 6.875z"/>
                        </svg>
                    </button>
                )}
            </td>
        </tr>
    );
}

function featuresPanel(panelType: PanelType) {
    return `${panelType.power} Wc • ${panelType.temperatureCoefficient * 100} %/°C • ${panelType.area} m²`;
}

function featuresBattery(batteryType: BatteryType) {
    return `${batteryType.capacity} Wh • ${batteryType.maxPowerInput} W • ${batteryType.efficiency * 100}%`;
}

function quantityDevice(
    installationId: number,
    panels: Panel[],
    batteries: Battery[],
    device: PanelType | BatteryType,
    isPanel: boolean
) {
    if (isPanel) {
        return panels.filter((panel) => panel.installationId === installationId && panel.typeId === device.id).length;
    }

    return batteries.filter((battery) => battery.installationId === installationId && battery.typeId === device.id).length;
}
