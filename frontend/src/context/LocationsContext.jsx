import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import api from "../api.js";

const LocationsContext = createContext(null);

export const LocationsProvider = ({ children }) => {
  const [locations, setLocations] = useState([]);

  const refresh = useCallback(async () => {
    const { data } = await api.get("/locations");
    setLocations(data);
  }, []);

  const addLocation = useCallback(async (payload) => {
    const { data } = await api.post("/locations", payload);
    setLocations((prev) => [data, ...prev]);
  }, []);

  const addBulkLocations = useCallback(async (file) => {
    const form = new FormData();
    form.append("file", file);
    const { data } = await api.post("/locations/bulk-upload", form, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    setLocations((prev) => [...data.locations, ...prev]);
  }, []);

  const value = useMemo(
    () => ({ locations, refresh, addLocation, addBulkLocations, setLocations }),
    [locations, refresh, addLocation, addBulkLocations]
  );

  return <LocationsContext.Provider value={value}>{children}</LocationsContext.Provider>;
};

export const useLocations = () => useContext(LocationsContext);
