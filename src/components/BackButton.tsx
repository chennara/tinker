import { useNavigate } from 'react-router-dom';

export function BackButton() {
  const navigate = useNavigate();

  function goBack() {
    // BrowserRouter starts its history index at zero on a direct visit,
    // even when an external page exists earlier in the browser's history.
    const index: unknown = window.history.state?.idx;
    if (typeof index === 'number' && index > 0) navigate(-1);
    else navigate('/', { replace: true });
  }

  return <button className="back-link" type="button" onClick={goBack}>← Back</button>;
}
