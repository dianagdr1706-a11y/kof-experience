import { Wave, Bubbles } from './Effects.jsx'
import { TEAM } from '../chapters/team.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0 }}>
        <Wave flip />
      </div>
      <Bubbles count={18} seed={77} />
      <div style={{ position: 'relative' }}>
        <img src="./media/logo-coca-cola-femsa.png" alt="Coca-Cola FEMSA" style={{ width: 180, margin: '0 auto 18px', borderRadius: 8 }} />
        <p style={{ fontWeight: 800, fontSize: '1.1rem', margin: 0 }}>Análisis y diseño estratégico de Coca-Cola FEMSA</p>
        <p style={{ margin: '4px 0 18px' }}>
          IPN · UPIICSA · Administración Estratégica · {TEAM.group} · Docente: {TEAM.teacher}
        </p>
        <a className="btn white" href="./docs/Proyecto_Final_Administracion_Estrategica_KOF.docx" download>
          Descargar el documento completo
        </a>
        <p style={{ marginTop: 26 }}>
          <small>Proyecto académico, no afiliado a The Coca-Cola Company ni a Coca-Cola FEMSA. Logotipos e imágenes tomados del documento del proyecto con fines exclusivamente educativos.</small>
        </p>
      </div>
    </footer>
  )
}
