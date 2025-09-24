// src/components/ProtectedRoute.jsx
import React, { useEffect, useState } from 'react';
import { auth } from '../../firebase';
import { getDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase';
import { useNavigate } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles, children }) => {
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkUserRole = async () => {
      const user = auth.currentUser;

      if (!user) {
        navigate('/login');
        return;
      }

      try {
        // ✅ Use user's email as document ID (your structure)
        const userEmail = user.email;
        const userDocRef = doc(db, 'users', userEmail);
        const userDocSnap = await getDoc(userDocRef);

        if (userDocSnap.exists()) {
          const userData = userDocSnap.data();
          const userRole = userData.role;

          if (allowedRoles.includes(userRole)) {
            setAuthorized(true);
          } else {
            navigate('/unauthorized'); // or show a message
          }
        } else {
          console.warn("User document not found in Firestore.");
          navigate('/unauthorized');
        }
      } catch (error) {
        console.error("Error checking user role:", error);
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    checkUserRole();
  }, [allowedRoles, navigate]);

  if (loading) return <div>Loading...</div>;
  return authorized ? children : null;
};

export default ProtectedRoute;
