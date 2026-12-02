import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { TalleresPage } from './pages/TalleresPage';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TalleresPage />
  </StrictMode>,
);
