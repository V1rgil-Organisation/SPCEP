function Settings() {
    const handleSubmit = (event) => {
        event.preventDefault();

        const formData = new FormData(event.target);

        const settings = {
            latitude: formData.get("latitude"),
            longitude: formData.get("longitude"),
        };

        console.log(settings)
    };

    return (
        <>
            <h1 className="mb-4">Settings</h1>

            <form onSubmit={handleSubmit}>
                <div className="bg-white/5 p-4 rounded-xl mb-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">

                        <div className="bg-white/5 p-4 rounded-xl">
                            <label htmlFor="latitude" className="block text-sm opacity-60 mb-2">
                                Latitude
                            </label>

                            <input
                                id="latitude"
                                name="latitude"
                                type="number"
                                step="any"
                                className="w-full bg-white/10 p-2 rounded-xl text-lg font-semibold outline-none focus:ring-2 focus:ring-white/30"
                                placeholder="44.791635"
                                required
                            />
                        </div>

                        <div className="bg-white/5 p-4 rounded-xl">
                            <label htmlFor="longitude" className="block text-sm opacity-60 mb-2">
                                Longitude
                            </label>

                            <input
                                id="longitude"
                                name="longitude"
                                type="number"
                                step="any"
                                className="w-full bg-white/10 p-2 rounded-xl text-lg font-semibold outline-none focus:ring-2 focus:ring-white/30"
                                placeholder="-0.611536"
                                required
                            />
                        </div>

                    </div>
                </div>

                <button
                    type="submit"
                    className="bg-green-600 hover:bg-green-500 text-white font-semibold p-4 rounded-xl transition"
                >
                    Valider
                </button>
            </form>
        </>
    );
}

export default Settings;