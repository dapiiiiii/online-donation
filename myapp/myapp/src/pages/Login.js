// src/pages/Login.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import bgImage from './login.jpg';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setIsLoading(true);
    setMessage('');
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      await routeUser(user.email, user.uid);
    } catch (error) {
      console.error('❌ Login Error:', error);
      setMessage('Login Failed: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setMessage('');
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const userRef = doc(db, 'users', user.email);
      const userDoc = await getDoc(userRef);

      if (!userDoc.exists()) {
        await setDoc(userRef, {
          email: user.email,
          name: user.displayName || '',
          role: 'user',
          createdAt: new Date().toISOString(),
        });
      }

      await routeUser(user.email, user.uid);
    } catch (error) {
      console.error('❌ Google Login Error:', error);
      setMessage('Google Login Failed: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const routeUser = async (email, uid) => {
    localStorage.setItem('userUID', uid);
    localStorage.setItem('userEmail', email);

    const userRef = doc(db, 'users', email);
    const userDoc = await getDoc(userRef);

    if (userDoc.exists()) {
      const role = userDoc.data().role;
      if (role === 'admin') {
        setMessage('Welcome Admin! Redirecting...');
        setTimeout(() => navigate('/admin-dashboard'), 1500);
      } else if (role === 'receiver') {
        setMessage('Welcome Receiver! Redirecting...');
        setTimeout(() => navigate('/reciverdashboard'), 1500);
      } else {
        setMessage('Login Successful! Redirecting...');
        setTimeout(() => navigate('/profile'), 1500);
      }
    } else {
      setMessage('❌ User data not found. Please contact support.');
    }
  };

  useEffect(() => {
    const styleSheet = document.createElement('style');
    styleSheet.innerHTML = loginStyles;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  const backgroundStyle = {
    backgroundImage: `url(${bgImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  return (
    <div className="login-container" style={backgroundStyle}>
      <div className="login-overlay">
        <div className="login-card">
          <div className="login-header">
            <h2>Welcome Back</h2>
            <p>Sign in to continue to your account</p>
          </div>

          <div className="login-form">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              className="login-button"
              onClick={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? <span className="spinner"></span> : 'Sign In'}
            </button>

            <button
              className="google-button"
              onClick={handleGoogleLogin}
              disabled={isLoading}
            >
              {isLoading ? <span className="spinner"></span> : 'Sign In with Google'}
            </button>

            <div className="login-footer">
              <a href="/signup" className="signup-link">
                Don't have an account? <span>Sign up</span>
              </a>
              <a href="/forgotpassword" className="forgot-password">
                Forgot password?
              </a>
            </div>
          </div>

          {message && (
            <div className={`message ${message.includes('❌') ? 'error' : 'success'}`}>
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;

// Style injected into <head> from useEffect
const loginStyles = `
.login-overlay {
  background-color: rgba(0, 0, 0, 0.5);
  padding: 40px;
  border-radius: 16px;
  width: 100%;
  max-width: 480px;
}

.login-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  transition: all 0.3s ease;
}

.login-header {
  padding: 32px 32px 24px;
  text-align: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.login-header h2 {
  margin: 0;
  font-size: 28px;
  font-weight: 600;
}

.login-header p {
  margin: 8px 0 0;
  opacity: 0.9;
  font-size: 14px;
}

.login-form {
  padding: 32px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #4a5568;
  font-size: 14px;
}

.form-group input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.3s;
}

.form-group input:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.2);
  outline: none;
}

.login-button, .google-button {
  width: 100%;
  padding: 14px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  margin-top: 10px;
  cursor: pointer;
  transition: all 0.3s;
}

.login-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
}

.login-button:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.login-button:disabled, .google-button:disabled {
  background: #a0aec0;
  cursor: not-allowed;
}

.google-button {
  background-color: #fff;
  color: #444;
  border: 1px solid #ccc;
}

.google-button:hover {
  background-color: #f1f1f1;
  transform: translateY(-1px);
}

.spinner {
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 1s ease-in-out infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.login-footer {
  display: flex;
  justify-content: space-between;
  margin-top: 24px;
  font-size: 14px;
}

.signup-link {
  color: #718096;
  text-decoration: none;
}

.signup-link span {
  color: #667eea;
  font-weight: 600;
}

.forgot-password {
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
}

.message {
  padding: 12px 24px;
  margin: 0 32px 32px;
  border-radius: 8px;
  font-size: 14px;
  text-align: center;
}

.message.success {
  background-color: #f0fff4;
  color: #38a169;
  border: 1px solid #c6f6d5;
}

.message.error {
  background-color: #fff5f5;
  color: #e53e3e;
  border: 1px solid #fed7d7;
}
`;
