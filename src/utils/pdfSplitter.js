import { PDFDocument } from 'pdf-lib';
import JSZip from 'jszip';

export async function splitPdfBytes(file) {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const originalPdf = await PDFDocument.load(arrayBuffer);
    
    const pagesCount = originalPdf.getPageCount();
    const zip = new JSZip();
    
    const originalName = file.name.replace('.pdf', '');

    for (let i = 0; i < pagesCount; i++) {
      // Create a new empty document
      const newPdf = await PDFDocument.create();
      // Copy the specific page from the original document
      const [copiedPage] = await newPdf.copyPages(originalPdf, [i]);
      // Add the page to the new document
      newPdf.addPage(copiedPage);
      
      // Serialize the new document to bytes
      const pdfBytes = await newPdf.save();
      
      // Add it to the zip
      // We use page index + 1 for user-friendly 1-based page numbers
      const pageFileName = `${originalName}-pagina-${i + 1}.pdf`;
      zip.file(pageFileName, pdfBytes);
    }
    
    // Generate the blob from the Zip
    const zipBlob = await zip.generateAsync({ type: 'blob' });
    
    return {
      success: true,
      pagesCount,
      zipBlob
    };
  } catch (error) {
    console.error("Error splitting PDF:", error);
    return {
      success: false,
      error: error.message
    };
  }
}

export function downloadFile(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
