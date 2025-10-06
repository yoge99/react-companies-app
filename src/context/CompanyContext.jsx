import { createContext, useState, useEffect } from "react";
import { getCompanies } from "../services/companyApi";

export const CompanyContext = createContext();

export const CompanyProvider = ({ children }) => {
  const [companies, setCompanies] = useState([]);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getCompanies(filters);
        setCompanies(data);
      } catch (error) {
        console.error("Error fetching companies:", error);
      }
    };
    fetchData();
  }, [filters]);

  return (
    <CompanyContext.Provider value={{ companies, setFilters }}>
      {children}
    </CompanyContext.Provider>
  );
};
