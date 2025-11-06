"use client";

import {useState, useEffect, useContext, createContext, useCallback} from "react";
import axios from "axios";
const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const [leads, setLeads] = useState([]);
  const [prices, setPrices] = useState([]);
  const [formResponse, setFormResponse] = useState(null);

  const API_URL = "https://maimo-prog3-2025-examen-cursada-bac.vercel.app";

  const getAllLeads = useCallback(async () => {
    try {
    } catch (error) {
      console.log(error);
    }
  }, []);

  const getAllPrices = useCallback(async () => {
    try {
    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    getAllLeads();
    getAllPrices();
  }, []);

  const addLead = async (userValues) => {
    try {
      if (response.status !== 201) {
        setFormResponse(false);
      } else {
        await getAllLeads();
        setFormResponse(true);
      }

      return true;
    } catch (error) {
      console.log("error", error);
      return false;
    }
  };

  const leadsQty = () => leads.length;

  return (
    <AppContext.Provider
      value={{
        leads,
        prices,
        addLead,
        getAllLeads,
        leadsQty,
        getAllPrices,
        formResponse,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within a AppContextProvider");
  }
  return context;
};

export default AppContext;
