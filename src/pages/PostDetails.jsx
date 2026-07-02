import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';

export default function PostDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const post = location.state;

  if (!post) {
    return (
      <div className="card text-center py-12">
        <i className="bi bi-exclamation-circle text-4xl text-gray-400"></i>
        <p className="text-gray-500 mt-2">No post selected</p>
        <button onClick={() => navigate('/')} className="btn-primary mt-4">
          Back to Dashboard
        </button>
      </div>
    );
  }

  const [id, title, content, image] = post;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="w-10 h-10 bg-white border border-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <i className="bi bi-arrow-left text-gray-600"></i>
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Post Details</h1>
            <p className="text-sm text-gray-500">Full view of your post</p>
          </div>
        </div>
      </div>

      {/* Post Content */}
      <div className="card overflow-hidden">
        {/* Image */}
        {image && (
          <div className="relative h-72 -mx-6 -mt-6 mb-6 overflow-hidden bg-gray-100">
            <img
              src={image}
              alt={title || 'Post image'}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.parentElement.innerHTML = `
                  <div class="flex items-center justify-center h-full bg-gray-100">
                    <i class="bi bi-image text-6xl text-gray-300"></i>
                  </div>`;
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
        )}

        {/* Content */}
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800 capitalize">
                {title || 'Untitled'}
              </h2>
              <div className="flex items-center gap-3 mt-2">
                <span className="badge badge-success">ID: {id || 'N/A'}</span>
                <span className="text-sm text-gray-400">
                  <i className="bi bi-calendar3 mr-1"></i>
                  {new Date().toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
            </div>
            <Link
              to={`/post-update/${id}`}
              state={post}
              className="btn-primary text-sm flex items-center gap-1"
            >
              <i className="bi bi-pencil-square"></i>
              Edit Post
            </Link>
          </div>

          <div className="border-t border-gray-100 pt-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Content
            </h3>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {content || 'No content available'}
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="border-t border-gray-100 pt-4 flex items-center gap-3">
            <Link to="/" className="btn-secondary text-sm">
              <i className="bi bi-arrow-left mr-1"></i>
              Back to Dashboard
            </Link>
            <Link
              to={`/post-update/${id}`}
              state={post}
              className="btn-secondary text-sm"
            >
              <i className="bi bi-pencil-square mr-1"></i>
              Edit
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}