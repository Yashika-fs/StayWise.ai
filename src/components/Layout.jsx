import { Outlet, Link } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="bg-surface text-on-surface font-body-md selection:bg-action-gold selection:text-white min-h-screen flex flex-col">
      <nav className="bg-surface dark:bg-surface shadow-sm fixed top-0 w-full z-50">
        <div className="flex justify-between items-center px-margin-desktop w-full max-w-container-max mx-auto h-20">
          <div className="flex items-center gap-12">
            <Link to="/" className="font-display-lg text-display-lg text-staywise-blue dark:text-inverse-primary">StayWise.ai</Link>
            <div className="hidden md:flex gap-8 items-center">
              <Link className="text-staywise-blue font-bold border-b-2 border-action-gold pb-1 font-body-md text-body-md" to="/hotels">Hotels</Link>
              <Link className="text-on-surface-variant dark:text-outline-variant hover:text-action-gold transition-colors duration-200 font-body-md text-body-md" to="/bookings">My Bookings</Link>
              <Link className="text-on-surface-variant dark:text-outline-variant hover:text-action-gold transition-colors duration-200 font-body-md text-body-md" to="/admin/dashboard">Dashboard</Link>
              <Link className="text-on-surface-variant dark:text-outline-variant hover:text-action-gold transition-colors duration-200 font-body-md text-body-md" to="/admin/analytics">Analytics</Link>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-4">
              <button className="material-symbols-outlined text-on-surface-variant hover:text-action-gold transition-colors">notifications</button>
              <button className="material-symbols-outlined text-on-surface-variant hover:text-action-gold transition-colors">account_circle</button>
            </div>
            <div className="flex gap-3">
              <Link to="/support" className="text-staywise-blue font-label-md text-label-md px-4 py-2 hover:text-action-gold transition-colors">Support</Link>
              <Link to="/login" className="bg-staywise-blue text-white px-6 py-2 rounded-lg font-label-md text-label-md hover:opacity-90 transition-opacity">Sign In</Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-20 flex-grow">
        <Outlet />
      </main>

      <footer className="bg-primary dark:bg-surface-container-lowest mt-auto">
        <div className="w-full py-12 px-margin-desktop flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto">
          <div className="flex flex-col items-center md:items-start gap-4">
            <span className="font-headline-md text-headline-md text-action-gold">StayWise.ai</span>
            <p className="font-label-sm text-label-sm text-on-primary/70 dark:text-on-surface-variant">© 2024 StayWise.ai - Intelligent Hospitality</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 mt-8 md:mt-0">
            <a className="text-on-primary/70 dark:text-on-surface-variant font-label-sm text-label-sm hover:text-white dark:hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a className="text-on-primary/70 dark:text-on-surface-variant font-label-sm text-label-sm hover:text-white dark:hover:text-primary transition-colors" href="#">Terms of Service</a>
            <a className="text-on-primary/70 dark:text-on-surface-variant font-label-sm text-label-sm hover:text-white dark:hover:text-primary transition-colors" href="#">AI Ethics</a>
            <a className="text-on-primary/70 dark:text-on-surface-variant font-label-sm text-label-sm hover:text-white dark:hover:text-primary transition-colors" href="#">Partner with Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
