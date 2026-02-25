import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, Calendar, User, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    const [articles, setArticles] = useState([]);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [loading, setLoading] = useState(true);

    const categories = ['All', 'Tech', 'AI', 'Backend', 'Frontend', 'DevOps', 'Other'];

    useEffect(() => {
        fetchArticles();
    }, [category]);

    const fetchArticles = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`http://localhost:5000/api/articles?search=${search}&category=${category}`);
            setArticles(res.data);
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchArticles();
    };

    return (
        <div className="home-container container fade-in">
            <header className="home-header">
                <h1>Discover Knowledge</h1>
                <p>Explore articles from the developer community enhanced by AI.</p>

                <form className="search-bar" onSubmit={handleSearch}>
                    <div className="search-input-wrapper">
                        <Search className="search-icon" size={20} />
                        <input
                            type="text"
                            placeholder="Search by title, tags, or content..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button type="submit">Search</button>
                </form>

                <div className="category-filters">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-btn ${category === cat ? 'active' : ''}`}
                            onClick={() => setCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </header>

            <div className="articles-grid">
                {loading ? (
                    <div className="loading">Loading insightful articles...</div>
                ) : articles.length > 0 ? (
                    articles.map(article => (
                        <Link to={`/article/${article.id}`} key={article.id} className="article-card">
                            <div className="card-category">{article.category}</div>
                            <h2 className="card-title">{article.title}</h2>
                            <p className="card-summary">{article.summary || article.content.substring(0, 150) + '...'}</p>

                            <div className="card-meta">
                                <div className="meta-item"><User size={14} /> {article.author?.username}</div>
                                <div className="meta-item"><Calendar size={14} /> {new Date(article.createdAt).toLocaleDateString()}</div>
                            </div>

                            <div className="card-tags">
                                {article.tags?.slice(0, 3).map(tag => (
                                    <span key={tag} className="tag-pill"><Tag size={12} /> {tag}</span>
                                ))}
                            </div>
                        </Link>
                    ))
                ) : (
                    <div className="no-results">No articles found matching your criteria.</div>
                )}
            </div>
        </div>
    );
};

export default Home;
