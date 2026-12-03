import React, { useContext, useEffect, useState } from 'react';
import Header from './Header';
import { useData } from '../Context';
import { Analytics } from "@vercel/analytics/react"
import Footer from './Footer';
import ChatIcon from './Chat';

const Layout = ({children}) => {
    const {data, setData} = useData();

    useEffect(() => {
        const setSessionData = async() => {
            await fetch('/get-session', {credentials: "include"}).then(res => res.ok ? res.json() : null).then(data => {
                if (!data?.user) return;
                const user = typeof data.user === "string" ? JSON.parse(data.user) : data.user;
                if (user) {
                    setData((prevData) =>({ ...prevData, ...user, isLoggedIn: true }));
                }
            }).catch(err => {
                console.log("Error fetching session data:", err);
                setData((prevData) => ({ ...prevData, isLoggedIn: false }));
            });
        }

        setSessionData();
    }, [])

    return (
        <>
            <div className="layout">
                <Header name={data?.sessionData?.userName} setDataContent={setData} isLoggedIn={data.isLoggedIn}/> 
                <main className="main-content">
                    {children}
                </main>
                <ChatIcon />
                <Footer/>
                <Analytics />
            </div>
        </>
    );
}

export default Layout;