import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App'; //ここに'./App'があるか確認！
import './style.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

/*ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
*/
