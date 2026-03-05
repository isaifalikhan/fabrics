import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Innovation from './pages/Innovation';
import Impact from './pages/Impact';
import Fabrics from './pages/Fabrics';
import About from './pages/About';
import Blogs from './pages/Blogs';
import VR from './pages/VR';
import Services from './pages/Services';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fabrics" element={<Fabrics />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/innovation" element={<Innovation />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/about" element={<About />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/vr" element={<VR />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </Layout>
    </Router>
  );
}
