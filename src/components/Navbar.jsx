import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PenTool, Home, User, LogOut, LogIn, UserPlus } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" className="logo">
                    <span className="logo-text">BrainShare</span>
                </Link>
                <div className="nav-links">
                    <Link to="/" className="nav-link"><Home size={18} /> Home</Link>
                    {user ? (
                        <>
                            <Link to="/create-article" className="nav-link"><PenTool size={18} /> New Article</Link>
                            <Link to="/dashboard" className="nav-link"><User size={18} /> My Articles</Link>
                            <button onClick={handleLogout} className="logout-btn"><LogOut size={18} /> Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="login-link"><LogIn size={18} /> Login</Link>
                            <Link to="/signup" className="signup-btn"><UserPlus size={18} /> Sign Up</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
