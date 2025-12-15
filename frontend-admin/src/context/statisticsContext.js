import { createContext, useContext } from "react";

export const StatisticsContext = createContext();
export const useStatistics = () => useContext(StatisticsContext);
