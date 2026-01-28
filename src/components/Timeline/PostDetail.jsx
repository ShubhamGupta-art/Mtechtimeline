import React from 'react';
import { X, Calendar, Star, BookOpen, UserCheck, Tag } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { postService } from '../../services/postService';

const PostDetail = ({ post, onClose }) => {
    if (!post) return null;

    const {
        authorName,
        authorRoll,
        subjectName,
        professorName,
        eventName,
        content,
        imageIds,
        createdAt
    } = post;

    return (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div 
                className="bg-card w-full max-w-2xl rounded-3xl border border-card-border shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                {/* Header Actions */}
                <div className="p-4 border-b border-card-border flex justify-between items-center bg-card sticky top-0 z-10">
                    <h3 className="text-sm font-semibold text-neutral-400 uppercase tracking-widest">Update Details</h3>
                    <button 
                        onClick={onClose}
                        className="p-2 hover:bg-neutral-800 rounded-full text-neutral-400 transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="overflow-y-auto p-6 space-y-6 scrollbar-hide">
                    {/* Author Info */}
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center">
                            <Star size={24} fill="currentColor" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold flex items-center gap-2">
                                {authorName}
                                <span className="text-sm font-normal text-neutral-400 bg-neutral-800 px-2 py-0.5 rounded-full">
                                    #{authorRoll}
                                </span>
                            </h2>
                            <p className="text-xs text-neutral-500 flex items-center gap-1.5 mt-0.5">
                                <Calendar size={12} />
                                {formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
                            </p>
                        </div>
                    </div>

                    {/* Metadata Badges */}
                    <div className="flex flex-wrap gap-2">
                        {subjectName && (
                            <span className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-sm text-neutral-300">
                                <BookOpen size={14} className="text-blue-400" />
                                {subjectName}
                            </span>
                        )}
                        {professorName && (
                            <span className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-sm text-neutral-300">
                                <UserCheck size={14} className="text-green-400" />
                                {professorName}
                            </span>
                        )}
                        {eventName && (
                            <span className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-sm text-indigo-300">
                                <Tag size={14} />
                                {eventName}
                            </span>
                        )}
                    </div>

                    {/* Main Content */}
                    <div className="text-neutral-200 leading-relaxed whitespace-pre-wrap text-base">
                        {content}
                    </div>

                    {/* Images */}
                    {imageIds && imageIds.length > 0 && (
                        <div className="space-y-4">
                            {imageIds.map((id) => (
                                <img
                                    key={id}
                                    src={postService.getFilePreview(id)}
                                    alt="Post attachment"
                                    className="w-full h-auto rounded-2xl border border-neutral-800"
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
            
            {/* Click outside to close backdrop */}
            <div className="absolute inset-0 -z-10" onClick={onClose} />
        </div>
    );
};

export default PostDetail;
