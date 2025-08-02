import { supabase } from '../../../utils/supabaseClient'

export default async function handler(req, res) {
  const { user_email, idea } = req.body;

  const { data, error } = await supabase
    .from('ideas')
    .insert([{ user_email, idea }]);

  if (error) {
    res.status(500).json({ error: error.message });
  } else {
    res.status(200).json({ message: 'Idea guardada correctamente', data });
  }
}