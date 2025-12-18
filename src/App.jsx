import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import HRACalculatorPage from './pages/HRA';
import TaxCalculatorOld from './pages/TaxCalculatorOld'; // To be created
import TaxCalculatorNew from './pages/TaxCalculatorNew'; // To be created
import FAQ from './pages/FAQ';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ContactUs from './pages/ContactUs';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/hra-calculator" element={<HRACalculatorPage />} />
          <Route path="/tax-old-regime" element={<TaxCalculatorOld />} />
          <Route path="/tax-new-regime" element={<TaxCalculatorNew />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/contact-us" element={<ContactUs />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
