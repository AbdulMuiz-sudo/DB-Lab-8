import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ onSignIn, apiBase }) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [industry, setIndustry] = useState('');
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setIsSaving(true);

    try {
      const response = await fetch(`${apiBase}/auth/signin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, industry })
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not sign in.');
      }

      onSignIn(data.organization);
      navigate('/');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="panel auth-panel">
      <h2>Organization Sign In</h2>
      <p>Sign in to review your emissions dashboard.</p>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          Organization Name
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </label>
        <label>
          Industry Type
          <input
            type="text"
            value={industry}
            onChange={(event) => setIndustry(event.target.value)}
            required
          />
        </label>
        <button type="submit" disabled={isSaving}>
          {isSaving ? 'Authenticating...' : 'Sign In'}
        </button>
      </form>
      {error && <p className="form-message error">{error}</p>}
    </section>
  );
}

export default Login;
