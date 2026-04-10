import React, { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Crud from './components/Crud';
import About from './components/About';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Crud />} />
                <Route path="/about" element={<About />} />
            </Routes>
        </BrowserRouter>
    );
}
