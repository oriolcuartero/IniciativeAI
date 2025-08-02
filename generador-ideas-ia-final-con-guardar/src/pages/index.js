import { useState, useEffect } from 'react';
import { supabase } from '../utils/supabaseClient';
import '../styles/global.css';

export default function Home() {
  const [formData, setFormData] = useState({
    habilidades: '',
    presupuesto: '',
    tiempo: '',
    localizacion: '',
    objetivo: ''
  });
  const [resultado, setResultado] = useState('');
  const [loading, setLoading] = useState(false);
  const [userEmail, setUserEmail] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUserEmail(session.user.email);
      }
    };
    getSession();
  }, []);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch('/api/generar-idea', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    setResultado(data.idea);
    setSaved(false);
    setLoading(false);
  };

  const handleGuardar = async () => {
    const res = await fetch('/api/guardar-idea', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_email: userEmail, idea: resultado }),
    });
    const data = await res.json();
    if (data.message) setSaved(true);
  };

  return (
    <div className="container">
      <h1>Generador de Ideas de Negocio con IA</h1>
      <form onSubmit={handleSubmit}>
        {['habilidades', 'presupuesto', 'tiempo', 'localizacion', 'objetivo'].map(campo => (
          <div key={campo}>
            <label>{campo}</label>
            <input name={campo} value={formData[campo]} onChange={handleChange} required />
          </div>
        ))}
        <button type="submit">Generar Idea</button>
      </form>
      {loading && <p>Generando idea...</p>}
      {resultado && (
        <>
          <h2>Resultado:</h2>
          <pre>{resultado}</pre>
          {userEmail && (
            <button onClick={handleGuardar} disabled={saved} style={{ marginTop: '10px' }}>
              {saved ? 'Guardado ✔' : 'Guardar esta idea'}
            </button>
          )}
          {!userEmail && <p style={{ color: 'gray' }}>Inicia sesión para guardar la idea.</p>}
        </>
      )}
    </div>
  );
}