import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { updatePost } from '../redux/postsSlice';
import { toast } from 'react-toastify';

export default function PostUpdate() {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const post = location.state;

  const [title, setTitle] = useState(post?.[1] || '');
  const [content, setContent] = useState(post?.[2] || '');

  if (!post) {
    return (
      <div className="card text-center py-12">
        <i className="bi bi-exclamation-circle text-4xl text-gray-400"></i>
        <p className="text-gray-500 mt-2">No post selected for editing</p>
        <button onClick={() => navigate('/')} className="btn-primary mt-4">
          Back to Dashboard
        </button>
      </div>
    );
  }

  const handleUpdatePost = async (e) => {
    e.preventDefault();
    try {
      const updatedData = {
        id: post[0],
        title: title.trim(),
        content: content.trim(),
        Photo: post[3],
      };
      await dispatch(updatePost(updatedData)).unwrap();
      toast.success('Post updated successfully!');
      navigate('/', { state: { refresh: true } });
    } catch (err) {
      toast.error(err.message || 'Failed to update post');
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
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
            <h1 className="text-2xl font-bold text-gray-800">Update Post</h1>
            <p className="text-sm text-gray-500">Edit your post content</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleUpdatePost} className="card space-y-6">
        {/* Current Image Preview */}
        {post[3] && (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Current Image
            </label>
            <div className="relative h-40 rounded-xl overflow-hidden bg-gray-100">
              <img
                src={post[3]}
                alt="Current"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.parentElement.innerHTML = `
                    <div class="flex items-center justify-center h-full bg-gray-100">
                      <i class="bi bi-image text-4xl text-gray-300"></i>
                    </div>`;
                }}
              />
              <div className="absolute top-2 right-2">
                <span className="badge badge-success">Image preserved</span>
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              <i className="bi bi-info-circle mr-1"></i>
              Image will be kept unchanged. To change it, delete and recreate the post.
            </p>
          </div>
        )}

        {/* Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-1.5">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input-field"
            placeholder="Enter post title..."
          />
        </div>

        {/* Content */}
        <div>
          <label htmlFor="content" className="block text-sm font-semibold text-gray-700 mb-1.5">
            Content <span className="text-red-500">*</span>
          </label>
          <textarea
            id="content"
            name="content"
            rows={8}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="input-field resize-y min-h-[150px]"
            placeholder="Write your post content..."
          />
          <p className="text-xs text-gray-400 mt-1">
            {content.length} characters
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-gray-100">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="btn-secondary"
          >
            <i className="bi bi-x-lg mr-1"></i>
            Cancel
          </button>
          <button
            type="submit"
            className="btn-primary"
          >
            <i className="bi bi-check-lg mr-1"></i>
            Update Post
          </button>
        </div>
      </form>
    </div>
  );
}