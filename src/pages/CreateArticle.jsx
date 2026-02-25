import { useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Save, Type, FileText, CheckCircle, Wand2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import './CreateArticle.css';

const CreateArticle = () => {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('Tech');
    const [tags, setTags] = useState('');
    const [summary, setSummary] = useState('');
    const [isAiLoading, setIsAiLoading] = useState(false);
    const navigate = useNavigate();

    const editor = useEditor({
        extensions: [
            StarterKit,
            Placeholder.configure({
                placeholder: 'Write your technical masterpiece here...',
            }),
        ],
        content: '',
    });

    const handleAiAssist = async (type) => {
        if (!editor.getText() && type !== 'title') {
            toast.error('Please write some content first!');
            return;
        }

        setIsAiLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/ai/improve', {
                content: type === 'title' ? title : editor.getHTML(),
                type
            });

            if (type === 'title') {
                setTitle(res.data.improvedContent);
                toast.success('Title improved!');
            } else {
                editor.commands.setContent(res.data.improvedContent);
                toast.success(`Content ${type}ed!`);
            }
        } catch (err) {
            toast.error('AI Assistant is resting right now.');
        }
        setIsAiLoading(false);
    };

    const generateSummary = async () => {
        if (!editor.getText()) return;
        setIsAiLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/ai/summarize', {
                content: editor.getText()
            });
            setSummary(res.data.summary);
            toast.success('Summary generated!');
        } catch (err) {
            toast.error('Failed to generate summary.');
        }
        setIsAiLoading(false);
    };

    const suggestTags = async () => {
        if (!editor.getText()) return;
        setIsAiLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/ai/suggest-tags', {
                content: editor.getText()
            });
            setTags(res.data.tags.join(', '));
            toast.success('Tags suggested!');
        } catch (err) {
            toast.error('Failed to suggest tags.');
        }
        setIsAiLoading(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title || !editor.getText()) {
            toast.error('Title and content are required!');
            return;
        }

        try {
            await axios.post('http://localhost:5000/api/articles', {
                title,
                content: editor.getHTML(),
                category,
                tags,
                summary
            });
            toast.success('Article published successfully!');
            navigate('/');
        } catch (err) {
            toast.error('Failed to publish article.');
        }
    };

    return (
        <div className="create-container container fade-in">
            <form onSubmit={handleSubmit} className="editor-form">
                <div className="editor-main">
                    <input
                        type="text"
                        className="title-input"
                        placeholder="Article Title..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <div className="ai-toolbar">
                        <span className="ai-label"><Sparkles size={16} /> AI Writing Assistant</span>
                        <div className="ai-buttons">
                            <button type="button" onClick={() => handleAiAssist('rewrite')} disabled={isAiLoading}><Wand2 size={14} /> Rewrite</button>
                            <button type="button" onClick={() => handleAiAssist('grammar')} disabled={isAiLoading}><CheckCircle size={14} /> Fix Grammar</button>
                            <button type="button" onClick={() => handleAiAssist('concise')} disabled={isAiLoading}><Type size={14} /> Make Concise</button>
                            <button type="button" onClick={() => handleAiAssist('title')} disabled={isAiLoading}><FileText size={14} /> Better Title</button>
                        </div>
                    </div>

                    <div className="rich-editor-wrapper">
                        <EditorContent editor={editor} />
                    </div>
                </div>

                <aside className="editor-sidebar">
                    <div className="sidebar-section">
                        <label>Category</label>
                        <select value={category} onChange={(e) => setCategory(e.target.value)}>
                            <option value="Tech">Tech</option>
                            <option value="AI">AI</option>
                            <option value="Backend">Backend</option>
                            <option value="Frontend">Frontend</option>
                            <option value="DevOps">DevOps</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="sidebar-section">
                        <label>Short Summary</label>
                        <textarea
                            placeholder="Auto-generated or write your own..."
                            value={summary}
                            onChange={(e) => setSummary(e.target.value)}
                            rows={4}
                        />
                        <button type="button" className="secondary-ai-btn" onClick={generateSummary} disabled={isAiLoading}>
                            <Wand2 size={14} /> Generate with AI
                        </button>
                    </div>

                    <div className="sidebar-section">
                        <label>Tags (comma separated)</label>
                        <input
                            type="text"
                            placeholder="e.g. react, nodejs, sql"
                            value={tags}
                            onChange={(e) => setTags(e.target.value)}
                        />
                        <button type="button" className="secondary-ai-btn" onClick={suggestTags} disabled={isAiLoading}>
                            <Sparkles size={14} /> Suggest Tags
                        </button>
                    </div>

                    <button type="submit" className="publish-btn">
                        <Save size={18} /> Publish Article
                    </button>
                </aside>
            </form>
        </div>
    );
};

export default CreateArticle;
