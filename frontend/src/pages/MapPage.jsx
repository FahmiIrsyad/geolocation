import React, { useEffect, useMemo, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import { useLocations } from "../context/LocationsContext.jsx";

const markerIcon = new L.Icon({
  iconUrl: new URL("leaflet/dist/images/marker-icon.png", import.meta.url).toString(),
  iconRetinaUrl: new URL("leaflet/dist/images/marker-icon-2x.png", import.meta.url).toString(),
  shadowUrl: new URL("leaflet/dist/images/marker-shadow.png", import.meta.url).toString(),
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

const MapPage = () => {
  const { locations, refresh, addLocation } = useLocations();
  const [form, setForm] = useState({ name: "", latitude: "", longitude: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    refresh().catch(() => {});
  }, [refresh]);

  const mapCenter = useMemo(() => {
    if (locations.length > 0) {
      const { latitude, longitude } = locations[0];
      return [latitude, longitude];
    }
    return [3.139, 101.6869];
  }, [locations]);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await addLocation(form);
      setForm({ name: "", latitude: "", longitude: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add location");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-display">Interactive Map</h2>
          <p className="text-ink/60">
            Drop a pin and build your personal location map in real time.
          </p>
        </div>
        <div className="pill bg-ink text-sand px-4 py-2 text-sm">
          {locations.length} saved locations
        </div>
      </div>

      <div className="grid xl:grid-cols-[320px_1fr] gap-6">
        <form
          onSubmit={handleSubmit}
          className="card-glow rounded-2xl p-5 space-y-4 animate-rise"
        >
          <div>
            <label className="text-sm font-medium" htmlFor="name">
              Location name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              className="mt-1 w-full rounded-xl border border-ink/20 bg-white/70 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-ember/60"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium" htmlFor="latitude">
              Latitude
            </label>
            <input
              id="latitude"
              name="latitude"
              type="number"
              step="any"
              value={form.latitude}
              onChange={handleChange}
              className="mt-1 w-full rounded-xl border border-ink/20 bg-white/70 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-ember/60"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium" htmlFor="longitude">
              Longitude
            </label>
            <input
              id="longitude"
              name="longitude"
              type="number"
              step="any"
              value={form.longitude}
              onChange={handleChange}
              className="mt-1 w-full rounded-xl border border-ink/20 bg-white/70 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-ember/60"
              required
            />
          </div>
          {error && <p className="text-sm text-ember">{error}</p>}
          <button
            type="submit"
            className="w-full rounded-xl bg-ink text-sand py-2 font-semibold hover:bg-ink/90 transition"
            disabled={submitting}
          >
            {submitting ? "Adding..." : "Add location"}
          </button>
        </form>

        <div className="card-glow rounded-2xl p-2 h-[520px] animate-rise">
          <MapContainer center={mapCenter} zoom={12} className="h-full w-full rounded-xl">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {locations.map((location) => (
              <Marker
                key={location.id}
                position={[location.latitude, location.longitude]}
                icon={markerIcon}
              >
                <Popup>{location.name}</Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
};

export default MapPage;
