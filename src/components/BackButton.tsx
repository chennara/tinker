import { useNavigate } from 'react-router-dom';

export function BackButton() {
  const navigate = useNavigate();
  return <button className="back-link" type="button" onClick={() => navigate(-1)}>← Back</button>;
}
