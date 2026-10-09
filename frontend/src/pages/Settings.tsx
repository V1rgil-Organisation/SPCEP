import { useEffect, useState } from "react";

function Settings() {
    const [latitude, setLatitude] = useState("");
    const [longitude, setLongitude] = useState("");

    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const loadSettings = async () => {
            try {
                const response = await fetch("http://localhost:8080/api/parameter");

                if (!response.ok) {
                    throw new Error("Error while loading parameters");
                }

                const data = await response.json();

                setLatitude(data.latitude ?? "");
                setLongitude(data.longitude ?? "");
            } catch (error) {
                setMessage(error.message);
            }
        };

        loadSettings();
    }, []);

    const handleSubmit = async (event) => {
        event.preventDefault();

        setSaving(true);
        setMessage("");

        try {
            const response = await fetch("http://localhost:8080/api/parameter", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    latitude: Number(latitude),
                    longitude: Number(longitude),
                }),
            });

            if (!response.ok) {
                throw new Error("Error while saving parameters");
            }

            setMessage("Paramètres sauvegardés.");
        } catch (error) {
            setMessage(error.message);
        } finally {
            setSaving(false);
        }
    };

    return (
        <>
            <h1 className="mb-4">Settings</h1>

            <form onSubmit={handleSubmit}>
                <div className="bg-white/5 p-4 rounded-xl mb-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">

                        <div className="bg-white/5 p-4 rounded-xl">
                            <label
                                htmlFor="latitude"
                                className="block text-sm opacity-60 mb-2"
                            >
                                Latitude
                            </label>

                            <input
                                id="latitude"
                                name="latitude"
                                type="number"
                                step="any"
                                value={latitude}
                                onChange={(e) => setLatitude(e.target.value)}
                                className="w-full bg-white/10 p-2 rounded-xl text-lg font-semibold outline-none focus:ring-2 focus:ring-white/30"
                                placeholder="44.791635"
                                required
                            />
                        </div>

                        <div className="bg-white/5 p-4 rounded-xl">
                            <label
                                htmlFor="longitude"
                                className="block text-sm opacity-60 mb-2"
                            >
                                Longitude
                            </label>

                            <input
                                id="longitude"
                                name="longitude"
                                type="number"
                                step="any"
                                value={longitude}
                                onChange={(e) => setLongitude(e.target.value)}
                                className="w-full bg-white/10 p-2 rounded-xl text-lg font-semibold outline-none focus:ring-2 focus:ring-white/30"
                                placeholder="-0.611536"
                                required
                            />
                        </div>

                    </div>
                </div>

                <button
                    type="submit"
                    disabled={saving}
                    className="bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white font-semibold p-4 rounded-xl transition"
                >
                    Valider
                </button>
            </form>

            {message && (
                <div className="mb-4">
                    {message}
                </div>
            )}
        </>
    );
}

export default Settings;