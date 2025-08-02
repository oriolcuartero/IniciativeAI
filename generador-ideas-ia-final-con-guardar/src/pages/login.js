import { useEffect, useState } from 'react';
import { supabase } from '../utils/supabaseClient';

export default function Login() {
  const [email, setEmail] = useState('');
  const [session, setSession] = useState(null);

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
    };
    getSession();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    await supabase.auth.signInWithOtp({ email });
    alert('Revisa tu correo para confirmar el acceso');
  };

  if (session) {
    return <p>Ya estás autenticado</p>;
  }

  return (
    <div className="container">
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <label>Email</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <button type="submit">Entrar</button>
      </form>
    </div>
  );
}