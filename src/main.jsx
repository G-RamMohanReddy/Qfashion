import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import InterviewCatalog from './components/InterviewCatalog.jsx';
// This branch is an isolated, non-transactional concept preview. Do not promote it to production.
createRoot(document.getElementById('root')).render(<StrictMode><InterviewCatalog /></StrictMode>);
