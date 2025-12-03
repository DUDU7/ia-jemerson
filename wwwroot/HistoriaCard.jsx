
import React from "react";

const HistoriaCard = () => {
  const styles = {
    page: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundImage: `url("data:image/svg+xml;base64,CjxzdmcgeG1sbnM9J2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJyB3aWR0aD0nMTIwMCcgaGVpZ2h0PSc4MDAnIHZpZXdCb3g9JzAgMCAxMjAwIDgwMCc+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9J2cnIHgxPScwJyB4Mj0nMSc+CiAgICAgIDxzdG9wIG9mZnNldD0nMCcgc3RvcC1jb2xvcj0nI2Y4ZmJmZicvPgogICAgICA8c3RvcCBvZmZzZXQ9JzEnIHN0b3AtY29sb3I9JyNlYWY4ZmYnLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPScxMDAlJyBoZWlnaHQ9JzEwMCUnIGZpbGw9J3VybCgjZyknLz4KICA8ZyBvcGFjaXR5PScwLjA2JyBmaWxsPScjMDBhZWVmJz4KICAgIDxjaXJjbGUgY3g9JzEwMCcgY3k9JzEyMCcgcj0nNjAnLz4KICAgIDxjaXJjbGUgY3g9JzQwMCcgY3k9JzgwJyByPSc0MCcvPgogICAgPGNpcmNsZSBjeD0nOTAwJyBjeT0nMTQwJyByPSc4MCcvPgogICAgPHJlY3QgeD0nMjAwJyB5PSczMDAnIHdpZHRoPScxNjAnIGhlaWdodD0nMTYwJyByeD0nMTInLz4KICAgIDxyZWN0IHg9Jzc2MCcgeT0nMzYwJyB3aWR0aD0nMjIwJyBoZWlnaHQ9JzEyMCcgcng9JzgnLz4KICAgIDxwYXRoIGQ9J00xMTAwIDYwMCBoLTQwIHYtNDAgaC00MCB2NDAgaC00MCB2NDAgaDQwIHY0MCBoNDAgdi00MCBoNDB6Jy8+CiAgPC9nPgogIDxnIG9wYWNpdHk9JzAuMDM1JyBmaWxsPScjMDA3N2NjJz4KICAgIDxyZWN0IHg9JzUwJyB5PSc2MDAnIHdpZHRoPScxMicgaGVpZ2h0PSc2MCcgcng9JzMnLz4KICAgIDxyZWN0IHg9JzIwJyB5PSc2MzAnIHdpZHRoPSc2MCcgaGVpZ2h0PScxMicgcng9JzMnLz4KICAgIDxyZWN0IHg9JzEwNTAnIHk9JzUwJyB3aWR0aD0nMTInIGhlaWdodD0nNjAnIHJ4PSczJy8+CiAgICA8cmVjdCB4PScxMDIwJyB5PSc4MCcgd2lkdGg9JzYwJyBoZWlnaHQ9JzEyJyByeD0nMycvPgogIDwvZz4KPC9zdmc+Cg==")`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      animation: 'bg-zoom 25s linear infinite',
      fontFamily: "'Poppins', 'Segoe UI', Roboto, sans-serif",
      padding: '40px'
    },
    overlay: {
      width: '100%',
      maxWidth: '1100px',
      background: 'linear-gradient(180deg, rgba(255,255,255,0.88), rgba(250,255,255,0.96))',
      borderRadius: '18px',
      boxShadow: '0 10px 30px rgba(2,24,60,0.12)',
      padding: '36px',
      display: 'flex',
      gap: '28px',
      alignItems: 'center'
    },
    left: {
      flex: '1 1 420px',
      minWidth: '320px'
    },
    right: {
      flex: '1 1 420px',
      minWidth: '320px'
    },
    title: {
      margin: '0 0 12px 0',
      fontSize: '30px',
      lineHeight: '1.05',
      color: '#00324a',
      fontWeight: 700
    },
    subtitle: {
      margin: '0 0 18px 0',
      fontSize: '15px',
      color: '#465566'
    },
    paragraph: {
      margin: 0,
      fontSize: '15px',
      color: '#32414f',
      lineHeight: 1.6
    },
    card: {
      background: '#ffffff',
      borderRadius: '12px',
      padding: '18px',
      boxShadow: '0 6px 20px rgba(10,40,80,0.06)',
      marginBottom: '14px'
    },
    button: {
      display: 'inline-block',
      padding: '12px 22px',
      borderRadius: '999px',
      background: '#00AEEF',
      color: '#fff',
      fontWeight: 600,
      border: 'none',
      cursor: 'pointer',
      boxShadow: '0 8px 20px rgba(0,174,239,0.18)',
      transition: 'transform 220ms ease, box-shadow 220ms ease'
    },
    smallNote: {
      marginTop: '8px',
      fontSize: '13px',
      color: '#6b7a86'
    }
  };

  return (
    <div style={styles.page}>
      <style>{`
        @keyframes bg-zoom {
          0% { transform: scale(1) translateY(0px); }
          50% { transform: scale(1.03) translateY(-6px); }
          100% { transform: scale(1) translateY(0px); }
        }

        @keyframes card-entry {
          0% { opacity: 0; transform: translateY(16px) scale(0.995); }
          60% { opacity: 1; transform: translateY(0) scale(1); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes pulse-glow {
          0% { box-shadow: 0 6px 18px rgba(0,174,239,0.12); transform: translateY(0); }
          60% { box-shadow: 0 16px 36px rgba(0,174,239,0.18); transform: translateY(-3px); }
          100% { box-shadow: 0 6px 18px rgba(0,174,239,0.12); transform: translateY(0); }
        }

        .card-anim { animation: card-entry 650ms cubic-bezier(.2,.9,.2,1) both; }
        .btn-glow:hover { transform: translateY(-3px); animation: pulse-glow 900ms ease; }
        .btn-glow:active { transform: translateY(-1px); }

        @media (max-width: 880px) {
          .overlay-flex { flex-direction: column; padding: 22px; gap: 18px; }
          .hide-on-mobile { display: none; }
        }
      `}</style>

      <div style={styles.overlay} className="overlay-flex card-anim">
        <div style={styles.left}>
          <h2 style={styles.title}>Diagnóstico Rápido — Resultados Possíveis</h2>
          <p style={styles.subtitle}>Com base nas informações fornecidas, aqui estão algumas possibilidades.</p>

          <div style={styles.card}>
            <h3 style={{margin:'0 0 6px 0', fontSize:'16px', color:'#022c3b', fontWeight:700}}>Possibilidade: Dengue</h3>
            <p style={styles.paragraph}>Sintomas comuns: febre alta, dores no corpo, manchas na pele. Este resultado é probabilístico e deve ser confirmado por um profissional de saúde.</p>
            <div style={{marginTop:12}}>
              <button className="btn-glow" style={styles.button}>Ver Detalhes</button>
            </div>
          </div>

          <div style={styles.card}>
            <h3 style={{margin:'0 0 6px 0', fontSize:'16px', color:'#022c3b', fontWeight:700}}>Possibilidade: Conjuntivite</h3>
            <p style={styles.paragraph}>Sintomas comuns: olhos vermelhos, coceira e secreção. Recomenda-se consultar um profissional caso os sintomas persistam.</p>
          </div>

          <p style={styles.smallNote}>Observação: Este diagnóstico é indicativo. Procure avaliação clínica especializada para confirmação.</p>
        </div>

        <div style={styles.right} className="hide-on-mobile">
          <div style={{...styles.card, textAlign:'center'}}>
            <h3 style={{margin:'0 0 8px 0', color:'#022c3b'}}>Resumo de Confiança</h3>
            <p style={{margin:0, fontSize:48, color:'#00AEEF', fontWeight:800}}>78%</p>
            <p style={{marginTop:8, color:'#516877'}}>Nível estimado com base nas entradas.</p>
          </div>

          <div style={{...styles.card, marginTop:14}}>
            <h4 style={{margin:'0 0 6px 0', fontSize:14, color:'#022c3b'}}>Ações Recomendadas</h4>
            <ul style={{margin:'0', paddingLeft:18, color:'#475b67'}}>
              <li>Consultar um médico</li>
              <li>Recolher amostras se necessário</li>
              <li>Hidratação e repouso</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoriaCard;
