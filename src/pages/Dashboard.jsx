import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Edit, Trash2, Eye, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import './Dashboard.css';

const Dashboard = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        fetchMyArticles();
    }, []);

    const fetchMyArticles = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/articles/my/dashboard');
            setArticles(res.data);
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this article?')) return;
        try {
            await axios.delete(`http://localhost:5000/api/articles/${id}`);
            setArticles(articles.filter(a => a.id !== id));
            toast.success('Article removed.');
        } catch (err) {
            toast.error('Failed to delete.');
        }
    };

    return (
        <div className="dashboard-container container fade-in">
            <header className="dashboard-header">
                <div>
                    <h1>User Dashboard</h1>
                    <p>Manage your shared knowledge and insights.</p>
                </div>
                <Link to="/create-article" className="create-btn">
                    <Plus size={20} /> New Article
                </Link>
            </header>

            <div className="stats-grid">
                <div className="stat-card">
                    <h3>Personal Library</h3>
                    <div className="stat-value">{articles.length}</div>
                    <p>Articles Published</p>
                </div>
            </div>

            <div className="my-articles-list">
                <h2>Your Published Work</h2>
                {loading ? (
                    <p>Loading your profile...</p>
                ) : articles.length > 0 ? (
                    <table className="articles-table">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {articles.map(article => (
                                <tr key={article.id}>
                                    <td className="table-title">{article.title}</td>
                                    <td><span className="table-category">{article.category}</span></td>
                                    <td>{new Date(article.createdAt).toLocaleDateString()}</td>
                                    <td className="table-actions">
                                        <Link to={`/article/${article.id}`} title="View"><Eye size={18} /></Link>
                                        <button className="delete-btn" onClick={() => handleDelete(article.id)} title="Delete"><Trash2 size={18} /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <div className="empty-state">
                        <p>You haven't written any articles yet.</p>
                        <Link to="/create-article">Start Writing</Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
