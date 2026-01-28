import React, { useState } from 'react';
import { Plus, X, Image as ImageIcon, Loader2, Send } from 'lucide-react';
import { postService } from '../../services/postService';
import { useAuth } from '../../context/AuthContext';

const CreatePost = ({ onPostCreated }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const { user } = useAuth();
    
    const [formData, setFormData] = useState({
        subjectName: '',
        professorName: '',
        eventName: '',
        content: ''
    });

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const authorRoll = user.email.match(/\d+/)?.[0]?.slice(-2) || '00';
            const postData = {
                ...formData,
                authorName: user.name || 'Student',
                authorRoll
            };
            
            await postService.createPost(postData, image);
            setFormData({ subjectName: '', professorName: '', eventName: '', content: '' });
            setImage(null);
            setImagePreview(null);
            setIsOpen(false);
            onPostCreated();
        } catch (error) {
            alert('Error creating post');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-accent hover:bg-accent-hover text-white rounded-full shadow-2xl flex items-center gap-3 px-8 py-4 hover:scale-105 transition-all z-50 group"
            >
                <Plus size={28} className="group-hover:rotate-90 transition-transform" />
                <span className="font-bold text-lg tracking-wide">New Update</span>
            </button>
        );
    }

    return (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 z-[60]">
            <div className="bg-card border-t sm:border border-card-border w-full max-w-lg rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold italic tracking-tight">Create Update</h2>
                    <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-neutral-800 rounded-full">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <input
                            type="text"
                            placeholder="Subject (Optional)"
                            className="bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-sm focus:border-accent outline-none"
                            value={formData.subjectName}
                            onChange={(e) => setFormData({...formData, subjectName: e.target.value})}
                        />
                        <input
                            type="text"
                            placeholder="Professor (Optional)"
                            className="bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-sm focus:border-accent outline-none"
                            value={formData.professorName}
                            onChange={(e) => setFormData({...formData, professorName: e.target.value})}
                        />
                    </div>
                    <input
                        type="text"
                        placeholder="Event (Optional)"
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-sm focus:border-accent outline-none"
                        value={formData.eventName}
                        onChange={(e) => setFormData({...formData, eventName: e.target.value})}
                    />
                    <textarea
                        placeholder="Share update contents..."
                        required
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:border-accent outline-none min-h-[120px] resize-none"
                        value={formData.content}
                        onChange={(e) => setFormData({...formData, content: e.target.value})}
                    ></textarea>

                    <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2 cursor-pointer text-neutral-400 hover:text-white transition-colors">
                            <ImageIcon size={20} />
                            <span className="text-xs">Photo</span>
                            <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                        </label>
                        {imagePreview && (
                            <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-neutral-700">
                                <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
                                <button 
                                    type="button"
                                    onClick={() => {setImage(null); setImagePreview(null);}}
                                    className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                                >
                                    <X size={12} />
                                </button>
                            </div>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 bg-accent hover:bg-accent-hover text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : <><Send size={18} /> Publish to Timeline</>}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreatePost;
