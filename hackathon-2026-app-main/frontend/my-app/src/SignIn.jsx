import React, { useState } from 'react';
import './SignIn.css';
import { signIn, signUp, getOrders, setOrder } from '../server/example.js'; 
import { useNavigate } from 'react-router-dom';
// 1. ייבוא הרכיב של גוגל
import { GoogleLogin } from '@react-oauth/google';

export default function SignIn() {
    const [isRegisterMode, setIsRegisterMode] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const navigate = useNavigate();

    const handleToggleMode = (e) => {
        e.preventDefault();
        setIsRegisterMode((prev) => !prev);
    };

    // 2. פונקציה שמטפלת בהתחברות מוצלחת עם גוגל
    const handleGoogleSuccess = (credentialResponse) => {
        console.log("Google Login Success:", credentialResponse);
        // כאן בהמשך נשלח את ה-token לשרת שלך כדי לשמור אותו ב-MongoDB
        localStorage.setItem('username', 'Google User'); 
        navigate('/main');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!username || !password) {
            alert("שגיאה: חובה למלא שם משתמש וסיסמה!");
            return;
        }

        if (isRegisterMode) {
            if (!phone) {
                alert("שגיאה: בהרשמה חובה להזין מספר טלפון");
                return;
            }
            const response = await signUp(username, password, phone);
            if (response == 200){
                localStorage.setItem('username', username);
                navigate('/main');
            } else {
                alert("שגיאה בהרשמה או שרת כבוי");
            }
        } else {
            const response1 = await signIn(username, password);
            if (response1 == 200){
                localStorage.setItem('username', username);
                navigate('/main');
            } else {
                alert("הנתונים שגויים או שרת כבוי");
            }
        }
    };

    return (
        <>
            <div className="background-overlay"></div>
            <div className="login-wrapper">
                <div className="login-container">
                    <h2 id="form-title">{isRegisterMode ? "יצירת חשבון" : "ברוכים הבאים"}</h2>
                    <p id="form-subtitle">אנא הזינו פרטים כדי להמשיך</p>

                    <form id="auth-form" onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label htmlFor="username">שם משתמש</label>
                            <input 
                                type="text" 
                                id="username" 
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required 
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="password">סיסמה</label>
                            <input 
                                type="password" 
                                id="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required 
                            />
                        </div>

                        <div id="phone-group" className={`input-group ${isRegisterMode ? '' : 'hidden'}`}>
                            <label htmlFor="phone">מספר טלפון</label>
                            <input 
                                type="tel" 
                                id="phone" 
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required={isRegisterMode}
                            />
                        </div>

                        <button type="submit" id="submit-btn" className="btn-submit">
                            {isRegisterMode ? "הרשם" : "התחבר"}
                        </button>
                    </form>

                    {/* 3. הוספת כפתור גוגל מתחת לטופס */}
                    <div className="social-login" style={{ marginTop: '20px', display: 'flex', justifyContent: 'center' }}>
                        <GoogleLogin 
                            onSuccess={handleGoogleSuccess}
                            onError={() => alert("התחברות עם גוגל נכשלה")}
                            text="continue_with"
                            shape="pill"
                        />
                    </div>

                    <div className="toggle-container">
                        <p id="toggle-text">
                            {isRegisterMode ? "כבר יש לך חשבון? " : "אין לך חשבון? "}
                            <a href="#" onClick={handleToggleMode} className="toggle-link">
                                {isRegisterMode ? "להתחברות לחץ כאן" : "להרשמה לחץ כאן"}
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}