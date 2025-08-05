import Navbar from './Navbar';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';
import '../App.css';

const Layout = () => {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;
