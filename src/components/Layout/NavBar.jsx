import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { Button } from '../ui/Button';

const NavBar = () => {
  const { theme, toggleTheme } = useAppContext();
  const location = useLocation();

  // Одоо байгаа хуудсыг шалгах функц
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="nav-container" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        width: '100%', 
        maxWidth: '1200px', 
        margin: '0 auto' 
      }}>
        {/* Лого эсвэл Апп-ын нэр */}
        <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>
          Mini TaskHub
        </div>

        {/* Чиглүүлэгч цэсүүд */}
        <div className="nav-links" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <Link 
            to="/tasks" 
            className="nav-link" 
            style={{ fontWeight: isActive('/tasks') ? '800' : '400', borderBottom: isActive('/tasks') ? '2px solid white' : 'none' }}
          >
            Tasks
          </Link>
          <Link 
            to="/notes" 
            className="nav-link" 
            style={{ fontWeight: isActive('/notes') ? '800' : '400', borderBottom: isActive('/notes') ? '2px solid white' : 'none' }}
          >
            Notes
          </Link>
          <Link 
            to="/about" 
            className="nav-link" 
            style={{ fontWeight: isActive('/about') ? '800' : '400', borderBottom: isActive('/about') ? '2px solid white' : 'none' }}
          >
            About
          </Link>

          {/* Theme солих товчлуур */}
          <Button 
            onClick={toggleTheme} 
            variant="secondary" 
            style={{ marginLeft: '1rem', padding: '0.4rem 0.8rem', fontSize: '0.9rem' }}
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;