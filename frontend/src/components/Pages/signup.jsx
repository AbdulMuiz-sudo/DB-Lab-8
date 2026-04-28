import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SignUp({ apiBase }) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [industry, setIndustry] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');
    setIsSaving(true);

    try {
      const response = await fetch(`${apiBase}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, industry })
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not sign up.');
      }

      setSuccess('Organization registered. Continue to sign in.');
      setTimeout(() => navigate('/signin'), 900);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="panel auth-panel">
      <h2>Create Organization</h2>
      <p>Register your organization to track emissions on localhost.</p>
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
          {isSaving ? 'Creating Organization...' : 'Sign Up'}
        </button>
      </form>
      {error && <p className="form-message error">{error}</p>}
      {success && <p className="form-message success">{success}</p>}
    </section>
  );
}

export default SignUp;
