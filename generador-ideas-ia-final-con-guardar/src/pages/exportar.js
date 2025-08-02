export default function Exportar() {
  return (
    <div className="container">
      <h1>Exportar Idea</h1>
      <p>Este módulo puede conectarse a Notion, Google Docs o PDF con herramientas como:</p>
      <ul>
        <li><strong>Zapier</strong>: Envía ideas por email o a Notion</li>
        <li><strong>Make.com</strong>: Exporta automáticamente a Google Docs</li>
        <li><strong>Notion API</strong>: Guarda ideas en tu base de datos Notion</li>
        <li><strong>PDF-lib</strong>: Para generar PDF directo (requiere programación)</li>
      </ul>
      <p>Puedes integrar estas soluciones sin código desde Zapier/Make usando Webhooks.</p>
    </div>
  )
}