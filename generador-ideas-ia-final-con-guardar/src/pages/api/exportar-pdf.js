import { jsPDF } from 'jspdf';

export default async function handler(req, res) {
  const { idea } = req.body;

  const doc = new jsPDF();
  doc.setFontSize(12);
  const lines = doc.splitTextToSize(idea, 180);
  doc.text(lines, 10, 10);

  const pdfBase64 = doc.output('datauristring');
  res.status(200).json({ pdf: pdfBase64 });
}