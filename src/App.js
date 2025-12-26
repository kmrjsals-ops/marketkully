import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './css/App.css';
import Header from './layout/Header';
import Main from './layout/Main';
import Footer from'./layout/Footer';
import Login from'./component/Login';
import Map from'./component/Map';
import NotFound from './component/NotFound';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
      <Routes>
        <Route path='kmrjsals-ops/kdt20250814.git' element={<Main />}/>
        <Route path='login' element={<Login />}/>
        <Route path='map' element={<Map />}/>
        <Route path='*' element={<NotFound />}/>
      </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
