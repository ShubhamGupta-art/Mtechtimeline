import React from 'react';
import { Star, Calendar, User, BookOpen, UserCheck, Tag } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { postService } from '../../services/postService';

const TimelineCard = ({ post, onClick }) => {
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
        <div 
            onClick={() => onClick(post)}
            className="bg-card border border-card-border rounded-2xl p-5 shadow-sm space-y-4 hover:border-neutral-700 transition-colors cursor-pointer active:scale-[0.99] transform"
        >
            {/* Header: Author & Date */}
            <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                    <div className="p-2 rounded-full bg-accent/10 text-accent">
                        <Star size={16} fill="currentColor" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-sm flex items-center gap-2">
                            {authorName}
                            <span className="text-neutral-500 font-normal text-xs bg-neutral-800 px-2 py-0.5 rounded-full">
                                #{authorRoll}
                            </span>
                        </h3>
                        <p className="text-[10px] text-neutral-500 uppercase tracking-wider">Contributor</p>
                    </div>
                </div>
                <div className="text-xs text-neutral-500 flex items-center gap-1">
                    <Calendar size={12} />
                    {formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
                </div>
            </div>

            {/* Metadata Badges */}
            <div className="flex flex-wrap gap-2">
                {subjectName && (
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-neutral-300">
                        <BookOpen size={12} className="text-blue-400" />
                        {subjectName}
                    </div>
                )}
                {professorName && (
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-neutral-300">
                        <UserCheck size={12} className="text-green-400" />
                        {professorName}
                    </div>
                )}
                {eventName && (
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300">
                        <Tag size={12} />
                        {eventName}
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="text-neutral-200 text-sm leading-relaxed whitespace-pre-wrap">
                {content}
            </div>

            {/* Images */}
            {imageIds && imageIds.length > 0 && (
                <div className="rounded-xl overflow-hidden border border-neutral-800 bg-neutral-900">
                    {imageIds.map((id) => (
                        <img
                            key={id}
                            src={postService.getFilePreview(id)}
                            alt="Post attachment"
                            className="w-full h-auto object-cover max-h-96"
                            loading="lazy"
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default TimelineCard;
