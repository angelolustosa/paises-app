// src/services/api.js
import axios from "axios";

export const getCountries = async () => {
  const response = await axios.get("https://restcountries.com/v3.1/all?fields=name,capital,currencies,flags,region,cca3");
  console.log('getCountries', response.data);
  
  return response.data;
};