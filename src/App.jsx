import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ButtonPage from './pages/ButtonPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout title="My React App" />}>
          <Route path="/" element={<Home />} />
          <Route path="/button" element={<ButtonPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
