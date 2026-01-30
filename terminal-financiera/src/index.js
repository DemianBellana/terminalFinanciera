import React from 'react';
import ReactDOM from 'react-dom/client';
import "./index.css";

import App from "./component/index/App.jsx";
import Titulo from "./component/index/Titulo.jsx";
import WTCrossExplain from './component/index/ExplicacionWabe.jsx';
import TickerFijo from './component/index/tikner.jsx';
import DolarBlueTerminal from './component/index/DolarBlueTerminal.jsx';





const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <TickerFijo />
    <Titulo />
    <App /> 
    <WTCrossExplain />
    <DolarBlueTerminal />
   
    
  </React.StrictMode>
);
