import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import HotelSearch from './pages/HotelSearch';
import HotelDetails from './pages/HotelDetails';
import MyBookings from './pages/MyBookings';
import AdminDashboard from './pages/AdminDashboard';
import AdminAnalytics from './pages/AdminAnalytics';
import Support from './pages/Support';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="hotels" element={<HotelSearch />} />
          <Route path="hotels/:id" element={<HotelDetails />} />
          <Route path="bookings" element={<MyBookings />} />
          <Route path="admin/dashboard" element={<AdminDashboard />} />
          <Route path="admin/analytics" element={<AdminAnalytics />} />
          <Route path="support" element={<Support />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
