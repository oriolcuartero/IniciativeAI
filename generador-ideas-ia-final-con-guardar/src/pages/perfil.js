import { useEffect, useState } from 'react';
import { supabase } from '../utils/supabaseClient';

export default function Perfil() {
  const [ideas, setIdeas] = useState([]);
  const [email, setEmail] = useState(null);

  useEffect(() => {
    const fetchUserAndIdeas = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      const user = session?.user;
      if (user) {
        setEmail(user.email);
        const { data, error } = await supabase
          .from('ideas')
          .select('*')
          .eq('user_email', user.email)
          .order('created_at', { ascending: false });
        if (!error) setIdeas(data);
      }
    };

    fetchUserAndIdeas();
  }, []);

  return (
    <div className="container">
      <h1>Ideas guardadas</h1>
      {email ? <p>Usuario: {email}</p> : <p>No has iniciado sesión.</p>}
      {ideas.length === 0 ? (
        <p>No hay ideas aún.</p>
      ) : (
        <ul>
          {ideas.map((idea) => (
            <li key={idea.id} style={{ marginBottom: '20px' }}>
              <strong>{new Date(idea.created_at).toLocaleString()}</strong>
              <pre style={{ whiteSpace: 'pre-wrap' }}>{idea.idea}</pre>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}