// src/pages/SignUp.jsx
import React, { useState } from 'react';
import { auth, db } from '../firebase';
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import './Signup.css';

const SignUp = () => {
  const [form, setForm] = useState({
    firstname: '',
    lastname: '',
    age: '',
    address: '',
    phone: '',
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    let filteredValue = value;

    switch(id) {
      case 'firstname':
      case 'lastname':
        // Allow only letters, spaces, hyphens and apostrophes
        filteredValue = value.replace(/[^a-zA-Z\s'-]/g, '');
        break;
      case 'age':
        // Allow only numbers (0-9) and limit to 3 digits
        filteredValue = value.replace(/\D/g, '').substring(0, 3);
        break;
      case 'phone':
        // Remove all non-digit characters
        const digits = value.replace(/\D/g, '').substring(0, 12);
    
       
        break;
      case 'email':
        // Allow email format but remove spaces
        filteredValue = value.replace(/\s/g, '');
        break;
      case 'password':
        // Remove leading/trailing spaces
        filteredValue = value.trim();
        break;
      default:
        // No special handling for address
        break;
    }

    setForm(prev => ({
      ...prev,
      [id]: filteredValue
    }));
  };

  const handleSignUp = async () => {
    // Clean phone number before saving (remove formatting)
    const cleanPhone = form.phone.replace(/\D/g, '');
    const userData = {
      ...form,
      phone: cleanPhone
    };

    const { firstname, lastname, age, address, email, password } = userData;
    
    // Basic validation before submission
    if (!firstname || !lastname || !age || !address || !email || !password) {
      setMessage('❌ Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await sendEmailVerification(user);
      setMessage('📩 Verification email sent. Please verify your email to complete registration.');

      const checkInterval = setInterval(async () => {
        await user.reload();
        if (user.emailVerified) {
          clearInterval(checkInterval);

          await setDoc(doc(db, 'users', email), {
            email,
            firstname,
            lastname,
            age,
            address,
            phone: cleanPhone,
            role: 'user',
            createdAt: new Date().toISOString()
          });
          
          setMessage('✅ Email Verified. Account Created!');
          setTimeout(() => {
            window.location.href = '/login';
          }, 1500);
        }
      }, 3000);
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        setMessage('⚠️ Email Address Already Exists!');
      } else if (error.code === 'auth/weak-password') {
        setMessage('⚠️ Password should be at least 6 characters');
      } else {
        setMessage(`❌ Failed to create account: ${error.message}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setIsLoading(true);
    setMessage('');
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const userRef = doc(db, 'users', user.email);
      const userDoc = await getDoc(userRef);

      if (!userDoc.exists()) {
        const userData = {
          email: user.email,
          firstname: user.displayName?.split(' ')[0] || '',
          lastname: user.displayName?.split(' ')[1] || '',
          age: '',
          address: '',
          phone: '',
          role: 'user',
          createdAt: new Date().toISOString()
        };
        await setDoc(userRef, userData);
      }

      setMessage('✅ Account created using Google!');
      setTimeout(() => {
        window.location.href = '/login';
      }, 1500);
    } catch (error) {
      setMessage(`❌ Google Sign Up Failed: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <div className="signup-header">
          <h2>Create Your Account</h2>
          <p>Join us today and start your journey</p>
        </div>
        
        <div className="signup-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstname">First Name</label>
              <input 
                id="firstname" 
                placeholder="Enter first name" 
                value={form.firstname}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="lastname">Last Name</label>
              <input 
                id="lastname" 
                placeholder="Enter last name" 
                value={form.lastname}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="age">Age</label>
              <input 
                id="age"
                placeholder="Enter age" 
                value={form.age}
                onChange={handleChange}
                maxLength={3}
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input 
                id="phone" 
                placeholder="(123) 456-7890" 
                value={form.phone}
                onChange={handleChange}
                maxLength={14}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="address">Address</label>
            <input 
              id="address" 
              placeholder="Enter your address" 
              value={form.address}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              placeholder="Enter your email" 
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              placeholder="Enter your password (min 6 characters)" 
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <button className="signup-button" onClick={handleSignUp} disabled={isLoading}>
            {isLoading ? <span className="spinner"></span> : 'Create Account'}
          </button>

          <button className="google-button" onClick={handleGoogleSignUp} disabled={isLoading}>
            {isLoading ? <span className="spinner"></span> : 'Sign Up with Google'}
          </button>

          <div className="signup-footer">
            <p>Already have an account? <a href="/login">Sign in</a></p>
          </div>
        </div>

        {message && (
          <div className={`message ${message.includes('❌') || message.includes('⚠️') ? 'error' : 'success'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default SignUp;