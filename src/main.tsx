import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import ControlCenter from './ControlCenter';
import './styles.css';
const Page = window.location.pathname.startsWith('/control') ? ControlCenter : App;
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><Page /></React.StrictMode>);
