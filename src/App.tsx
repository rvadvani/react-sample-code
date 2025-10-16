import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import './App.css'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Footer from './components/Footer'
import Dashboard from './components/Dashboard';
import Devices from './components/Devices';
import Users from './components/Users';
import Permissions from './components/Permissions';
import Blocks from './components/Blocks';
import FunctionsList from './components/FunctionsList';
import PageNotFound from './components/PageNotFound';
import LoginPage from './components/Auth/LoginPage';

function App() {
    
    

    return (
        <BrowserRouter>


            {/* [ Pre-loader ] start */}
            <div className="loader-bg">
                <div className="loader-track">
                    <div className="loader-fill" />
                </div>
            </div>
            {/* [ Pre-loader ] End */}
            


            <Routes>
                <Route path="/" element={
                    <>
                        <Sidebar />
                        <Header />
                        <Dashboard />
                        <Footer />
                    </>} />
                <Route path="/devices" element={
                    <>
                        <Sidebar />
                        <Header />
                        <Devices />
                        <Footer />
                    </>} />
                <Route path="/users" element={
                    <>
                        <Sidebar />
                        <Header />
                        <Users />
                        <Footer />
                    </>
                    } />
                <Route path="/device/:id" element={
                    <>
                        <Sidebar />
                        <Header />
                        <Blocks />
                        <Footer />
                    </>} />
                <Route path="/device/:device_id/functions-list/:id" element={
                    <>
                        <Sidebar />
                        <Header />
                        <FunctionsList />
                        <Footer />
                    </>
                    } />
                <Route path="/permissions" element={
                    <>
                        <Sidebar />
                        <Header />
                        <Permissions />
                        <Footer />
                    </>} />
                <Route path='/login'
                element={<LoginPage />}
                />
                <Route path="/*" element={
                    <>
                        <Sidebar />
                        <Header />
                        <PageNotFound />
                        <Footer />
                    </>} />
            </Routes>


            
        </BrowserRouter>



    )
}

export default App
