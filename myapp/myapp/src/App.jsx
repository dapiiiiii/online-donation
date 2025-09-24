import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { DonationProvider } from './context/DonationContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import ProtectedRoute from './pages/reciverpages/ProtectedRoute';

import Header from './components/Header';
import Hero from './components/Home';
import Causes from './components/Causes';
import About from './components/About';
import Testimonials from './components/Testimonials';
import DonationOptions from './components/DonationOptions';
import Contact from './components/Contact';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import DonationModal from './components/DonationModal';
import Chatbot from './components/chatbot/Chatbot';

import ReciverDashboardPage from "./pages/reciverpages/ReciverDashboardPage";
import ReciverDonationsPage from "./pages/reciverpages/ReciverDonationsPage";
import ReciverSettingsPage from "./pages/reciverpages/ReciverSettingsPage";
import ReciverNavbar from "./pages/reciverpages/ReciverNavbar";
import ReciverCompletedPage from "./pages/reciverpages/ReciverCompletedPage";
import Createevent from "./pages/reciverpages/Createevent";
import NotificationHelpers from "./utils/NotificationHelpers";

import Login from './pages/Login'; 
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import InfoPage from './pages/InfoPage';
import ServicePage from './pages/ServicePage';
import DonateItems from './pages/DonateItems';
import Donatemoney from './pages/Donatemoney';
import DonationHistory from './pages/DonationHistory';
import Setting from './pages/Setting';
import ForgotPassword from './pages/ForgotPassword';
import DonateForm from './pages/DonateForm';
import CallBack from './pages/CallBack';
import DonationSuccess from './pages/DonationSuccess';

import AdminDashboard from './pages/adminpages/AdminDashboard';
import AdminUsers from './pages/adminpages/AdminUsers';
import AdminApprove from './pages/adminpages/AdminApprove';
import TrackPage from './pages/adminpages/TrackPage';
import MapView from './pages/adminpages/MapView';
import AdminProfileSetting from './pages/adminpages/AdminProfileSetting';
import AdminDonationTrend from './pages/adminpages/AdminDonationTrend';

import ReciverPage from './pages/ReciverPage';

import './styles.css';

function HomePage({ onDonate }) {
  return (
    <>
      <Header />
      <main>
        <Hero onDonate={onDonate} />
        <Causes onDonate={onDonate} />
        <About />
        <Testimonials />
        <DonationOptions onDonate={onDonate} />
        <Contact />
        <Newsletter />
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}

function App() {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="preloader">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <ThemeProvider>
      <DonationProvider>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage onDonate={() => setShowModal(true)} />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* USER ROUTES */}
            <Route path="/profile" element={<ProtectedRoute allowedRoles={['user']}><Profile /></ProtectedRoute>} />
            <Route path="/info" element={<ProtectedRoute allowedRoles={['user']}><InfoPage /></ProtectedRoute>} />
            <Route path="/servicepage" element={<ProtectedRoute allowedRoles={['user']}><ServicePage /></ProtectedRoute>} />
            <Route path="/donatemoney" element={<ProtectedRoute allowedRoles={['user']}><Donatemoney /></ProtectedRoute>} />
            <Route path="/donateitem" element={<ProtectedRoute allowedRoles={['user']}><DonateItems /></ProtectedRoute>} />
            <Route path="/donation-history" element={<ProtectedRoute allowedRoles={['user']}><DonationHistory /></ProtectedRoute>} />
            <Route path="/setting" element={<ProtectedRoute allowedRoles={['user']}><Setting /></ProtectedRoute>} />

            {/* RECEIVER ROUTES */}
            <Route path="/reciverdashboard" element={<ProtectedRoute allowedRoles={['receiver']}><ReciverDashboardPage /></ProtectedRoute>} />
            <Route path="/reciverdonations" element={<ProtectedRoute allowedRoles={['receiver']}><ReciverDonationsPage /></ProtectedRoute>} />
            <Route path="/reciversettings" element={<ProtectedRoute allowedRoles={['receiver']}><ReciverSettingsPage /></ProtectedRoute>} />
            <Route path="/recivernavbar" element={<ProtectedRoute allowedRoles={['receiver']}><ReciverNavbar /></ProtectedRoute>} />
            <Route path="/reciverhistory" element={<ProtectedRoute allowedRoles={['receiver']}><ReciverCompletedPage /></ProtectedRoute>} />
            <Route path="/Createevent" element={<ProtectedRoute allowedRoles={['receiver']}><Createevent /></ProtectedRoute>} />
            <Route path="/reciverpage" element={<ProtectedRoute allowedRoles={['receiver']}><ReciverPage /></ProtectedRoute>} />

            {/* ADMIN ROUTES */}
            <Route path="/admin-dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin-users" element={<ProtectedRoute allowedRoles={['admin']}><AdminUsers /></ProtectedRoute>} />
            <Route path="/admin-approve" element={<ProtectedRoute allowedRoles={['admin']}><AdminApprove /></ProtectedRoute>} />
            <Route path="/trackpage" element={<ProtectedRoute allowedRoles={['admin']}><TrackPage /></ProtectedRoute>} />
            <Route path="/mapview" element={<ProtectedRoute allowedRoles={['admin']}><MapView /></ProtectedRoute>} />
            <Route path="/adminprofilesetting" element={<ProtectedRoute allowedRoles={['admin']}><AdminProfileSetting /></ProtectedRoute>} />
            <Route path="/donationtrends" element={<ProtectedRoute allowedRoles={['admin']}><AdminDonationTrend /></ProtectedRoute>} />

            {/* COMMON ROUTES */}
            <Route path="/forgotpassword" element={<ForgotPassword />} />
            <Route path="/donateform" element={<DonateForm />} />
            <Route path="/callback" element={<CallBack />} />
            <Route path="/donation-success" element={<DonationSuccess />} />
            <Route path="/notificationHelpers" element={<NotificationHelpers />} />
          </Routes>
          <DonationModal show={showModal} onClose={() => setShowModal(false)} />
        </Router>
      </DonationProvider>
    </ThemeProvider>
  );
}

export default App;
