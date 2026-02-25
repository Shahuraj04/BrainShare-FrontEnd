import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { User, Calendar, Tag, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ArticleDetail.css';

const ArticleDetail = () => {
    const { id } = useParams();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchArticle = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/articles/${id}`);
                setArticle(res.data);
            } catch (err) {
                console.error(err);
            }
            setLoading(false);
        };
        fetchArticle();
    }, [id]);

    if (loading) return <div className="loading-screen">Loading insights...</div>;
    if (!article) return <div className="error-screen">Article not found.</div>;

    return (
        <div className="article-detail-container container fade-in">
            <Link to="/" className="back-link"><ChevronLeft size={16} /> Back to Discover</Link>

            <header className="article-header">
                <span className="article-category">{article.category}</span>
                <h1>{article.title}</h1>

                <div className="article-meta">
                    <div className="meta-item"><User size={18} /> {article.author?.username}</div>
                    <div className="meta-item"><Calendar size={18} /> {new Date(article.createdAt).toLocaleDateString()}</div>
                </div>

                <div className="article-tags">
                    {article.tags?.map(tag => (
                        <span key={tag} className="tag-pill"><Tag size={14} /> {tag}</span>
                    ))}
                </div>
            </header>

            <div className="article-content" dangerouslySetInnerHTML={{ __html: article.content }} />

            <footer className="article-footer">
                <div className="author-card">
                    <div className="author-avatar">{article.author?.username[0].toUpperCase()}</div>
                    <div className="author-info">
                        <h3>{article.author?.username}</h3>
                        <p>Passionate writer on {article.category} and technology.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default ArticleDetail;
