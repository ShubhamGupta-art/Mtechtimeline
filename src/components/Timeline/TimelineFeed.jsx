import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { useAuth } from '../../context/AuthContext';
import { postService } from '../../services/postService';
import TimelineCard from './TimelineCard';
import MonthSelector from './MonthSelector';
import CreatePost from './CreatePost';
import PostDetail from './PostDetail';
import { GraduationCap, LogOut, Loader2, Info } from 'lucide-react';

const TimelineFeed = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedMonth, setSelectedMonth] = useState(format(new Date(), 'yyyy-MM'));
    const [selectedPost, setSelectedPost] = useState(null);
    const { logout, user } = useAuth();

    useEffect(() => {
        fetchPosts();
    }, [selectedMonth]);

    const fetchPosts = async () => {
        setLoading(true);
        try {
            const data = await postService.getPostsByMonth(selectedMonth);
            setPosts(data);
        } catch (error) {
            console.error('Error fetching posts');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background text-foreground pb-24">
            {/* Header */}
            <header className="sticky top-0 bg-background/80 backdrop-blur-md border-b border-card-border z-40">
                <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <GraduationCap className="text-accent" size={24} />
                        <h1 className="text-lg font-bold">Class Timeline</h1>
                    </div>
                    <button 
                        onClick={logout}
                        className="p-2 hover:bg-neutral-800 rounded-full text-neutral-400 transition-colors"
                    >
                        <LogOut size={20} />
                    </button>
                </div>
            </header>

            <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
                {/* Welcome & Month Selector */}
                <div className="space-y-4">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Academic Board</h2>
                        <p className="text-neutral-500 text-sm">Synchronizing class updates</p>
                    </div>
                    
                    <MonthSelector 
                        selectedMonth={selectedMonth} 
                        onMonthChange={setSelectedMonth} 
                    />
                </div>

                {/* Posts Feed */}
                <div className="space-y-4">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 text-neutral-500">
                            <Loader2 className="animate-spin mb-4" size={32} />
                            <p className="text-sm">Fetching timeline...</p>
                        </div>
                    ) : posts.length > 0 ? (
                        posts.map(post => (
                            <TimelineCard 
                                key={post.$id} 
                                post={post} 
                                onClick={setSelectedPost}
                            />
                        ))
                    ) : (
                        <div className="text-center py-20 px-6 rounded-3xl bg-neutral-900/50 border border-dashed border-neutral-800">
                            <Info className="mx-auto text-neutral-600 mb-4" size={40} />
                            <h3 className="text-neutral-300 font-semibold">No updates yet</h3>
                            <p className="text-neutral-500 text-sm mt-1">Updates for {format(new Date(selectedMonth), 'MMMM yyyy')} will appear here.</p>
                        </div>
                    )}
                </div>
            </main>

            {/* Modals */}
            <CreatePost onPostCreated={fetchPosts} />
            {selectedPost && (
                <PostDetail 
                    post={selectedPost} 
                    onClose={() => setSelectedPost(null)} 
                />
            )}
        </div>
    );
};

export default TimelineFeed;
