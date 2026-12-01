interface InstallationFormFieldsProps {
    name: string;
    description: string | null;
    formId: string;
}

export default function InstallationFormFields({
    name,
    description,
    formId,
}: InstallationFormFieldsProps) {
    return (
        <>
            <td className="installations-list-cell">
                <input
                    type="text"
                    name="name"
                    className="installations-list-input"
                    defaultValue={name}
                    placeholder="Nom de l'installation"
                    form={formId}
                    required />
            </td>

            <td className="installations-list-cell">
                <input
                    type="text"
                    name="description"
                    className="installations-list-input"
                    defaultValue={description ?? ""}
                    placeholder="Description"
                    form={formId}
                />
            </td>
        </>
    );


}