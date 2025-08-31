
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * Genera un documento PDF a partir de una tabla de datos.
 * @param {string} title - Título del documento PDF.
 * @param {Array<Object>} data - Los datos a incluir en el PDF.
 */
export const generatePdf = (title, data) => {
  if (!data || data.length === 0) {
    console.error("No hay datos para generar el PDF.");
    return;
  }
  
  const doc = new jsPDF();
  let yPosition = 20;

  doc.text(title, 10, yPosition);

  // Extraer las cabeceras de la primera fila de datos
  const tableColumn = Object.keys(data[0]);
  // Mapear los datos para obtener los valores de las filas
  const tableRows = data.map(item => Object.values(item));

  // autoTable es el método proporcionado por el plugin jspdf-autotable
  autoTable(doc, {
    startY: yPosition + 10,
    head: [tableColumn],
    body: tableRows,
    theme: 'striped',
  });

  doc.save(`${title.replace(/ /g, '_')}.pdf`);
};