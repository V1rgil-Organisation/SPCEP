import { useInstallations } from "../features/installations/hooks/useInstallation.ts";
import InstallationsList from "../features/installations/components/InstallationList.tsx";

export default function InstallationsDevPage() {
    const { installations } = useInstallations();

    return (
        <main>
            <h1>Installation dev. page</h1>
            <InstallationsList
                installations={installations}
                selectedInstallation={null}
                onSelectInstallation={() => {}}
            />
        </main>
    );
}