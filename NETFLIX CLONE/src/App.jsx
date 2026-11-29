import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home/Home';
import Login from './pages/Login/Login';
import Player from './pages/Player/Player';

const Protected = ({ children }) =>
  sessionStorage.getItem('loggedIn') ? children : <Navigate to='/login' replace />;

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Protected><Home /></Protected>} />
        <Route path='/login' element={<Login />} />
        <Route path='/player' element={<Protected><Player /></Protected>} />
      </Routes>
    </div>
  );
};

export default App;