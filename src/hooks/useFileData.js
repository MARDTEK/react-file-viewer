import { useState, useEffect } from 'react';
import axios from 'axios';
import Papa from 'papaparse';

/**
 * Hook para obtener y gestionar datos de un archivo CSV desde una URL de Google Sheets.
 * @param {string} spreadsheetId - El ID de la hoja de cálculo de Google.
 * @returns {{ data: any, isLoading: boolean, error: string }} - El estado de la lógica de datos.
 */
export function useFileData(spreadsheetId) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!spreadsheetId) {
      setError('No se proporcionó un ID de hoja de cálculo.');
      setIsLoading(false);
      return;
    }

    // URL para exportar la hoja de cálculo como CSV
    const url = `https://docs.google.com/spreadsheets/d/e/${spreadsheetId}/pub?output=csv`;

    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await axios.get(url);
        // PapaParse convierte el texto CSV en un array de objetos
        const parsedData = Papa.parse(response.data, {
          header: true,
          skipEmptyLines: true,
        }).data;

        if (parsedData.length === 0) {
          setError('El archivo está vacío o el formato es incorrecto.');
        }

        setData(parsedData);
      } catch (err) {
        console.error("Error al obtener o parsear los datos:", err);
        setError('No se pudo cargar o procesar el archivo. Por favor, verifica el ID y la configuración de publicación.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [spreadsheetId]);

  return { data, isLoading, error };
}