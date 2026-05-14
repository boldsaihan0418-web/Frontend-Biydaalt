import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Tasks } from './pages/Tasks';
import Notes from './pages/Notes'; 
import About from './pages/About';
import NotFound from './pages/NotFound';
import NavBar from './components/Layout/NavBar';

export default function App() {
  return (
    // 1. AppProvider хамгийн гадна талд байх ёстой
    <AppProvider>
      <BrowserRouter>
        {/* 2. NavBar нь Provider дотор байгаа тул useAppContext ажиллана */}
        <NavBar /> 
        <main className="container mx-auto">
          <Routes>
            <Route path="/" element={<Navigate to="/tasks" />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AppProvider>
  );
}