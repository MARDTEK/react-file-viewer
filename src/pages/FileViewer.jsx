import React, { useState } from 'react';
import { useFileData } from '../hooks/useFileData';
import { Button } from '../components/Button';
import { generatePdf } from '../utils/pdfGenerator';
import '../styles/FileViewer.css';

const SPREADSHEET_ID = '2PACX-1vRNHfN7oNILw-psDw3LLkDJ2od6qowJbHsdY7zCtNu9yE5ScWe55ZYx8j96gJS6SRx1VUAWVQ0dosax';

export const FileViewer = () => {
  const { data, isLoading, error } = useFileData(SPREADSHEET_ID);
  const [selectedComuna, setSelectedComuna] = useState('');

  const comunas = data ? [...new Set(data.map(item => item.Comuna))] : [];

  const handleComunaChange = (event) => {
    setSelectedComuna(event.target.value);
  };

  const filteredData = data
    ? data.filter(item =>
      !selectedComuna || item.Comuna === selectedComuna
    )
    : [];

  const handleGeneratePdf = () => {
    if (filteredData.length > 0) {
      generatePdf('Datos del Archivo', filteredData);
    } else {
      alert("No hay datos para generar el PDF. Por favor, ajusta tu filtro.");
    }
  };

  if (isLoading) {
    return <div className="loading-message">Cargando datos...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="file-viewer-container">
      <h1>Visor de Archivos</h1>

      <div className="filters-container">
        <select
          value={selectedComuna}
          onChange={handleComunaChange}
          className="comuna-filter"
        >
          <option value="">Todas las Comunas</option>
          {comunas.map((comuna, index) => (
            <option key={index} value={comuna}>
              {comuna}
            </option>
          ))}
        </select>
        <Button onClick={handleGeneratePdf}>
          Generar PDF
        </Button>
      </div>

      {filteredData.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                {Object.keys(filteredData[0]).map(key => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => (
                <tr key={index}>
                  {Object.values(item).map((value, idx) => (
                    <td key={idx}>{String(value)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="no-data-message">
          {data ? 'No se encontraron datos para la comuna seleccionada.' : 'No se encontraron datos o el archivo está vacío.'}
        </div>
      )}
    </div>
  );
};