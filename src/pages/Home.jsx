import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts, deletePost } from '../redux/postsSlice';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function Home() {
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'
  const [deleteModal, setDeleteModal] = useState(null);
  const [stats, setStats] = useState({ total: 0, withImages: 0, withContent: 0 });
  const { posts, isLoading, isError } = useSelector(state => state.posts);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  useEffect(() => {
    if (posts && posts.length > 0) {
      setStats({
        total: posts.length,
        withImages: posts.filter(p => p[3] && p[3] !== '').length,
        withContent: posts.filter(p => p[2] && p[2].length > 50).length,
      });
      // Update sidebar stats
      const countEl = document.getElementById('total-posts-count');
      const progressEl = document.getElementById('progress-bar');
      if (countEl) countEl.textContent = posts.length;
      if (progressEl) progressEl.style.width = Math.min(posts.length * 10, 100) + '%';
    }
  }, [posts]);

  const handleDelete = async (id) => {
    try {
      await dispatch(deletePost(id)).unwrap();
      toast.success('Post deleted successfully!');
      setDeleteModal(null);
      dispatch(fetchPosts());
    } catch (error) {
      toast.error('Failed to delete post');
    }
  };

  const handleRefresh = () => {
    dispatch(fetchPosts());
    toast.info('Refreshing posts...');
  };

  const filteredPosts = posts && posts.length > 0
    ? posts.filter(post => 
        post[1]?.toLowerCase().includes(search.toLowerCase()) ||
        post[2]?.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  // Truncate text helper
  const truncate = (text, len = 100) => {
    if (!text) return '';
    return text.length > len ? text.slice(0, len) + '...' : text;
  };

  // Format date from row number
  const formatDate = () => {
    return new Date().toLocaleDateString('es-ES', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
            <i className="bi bi-file-text text-indigo-600 text-xl"></i>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
            <p className="text-sm text-gray-500">Total Posts</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
            <i className="bi bi-image text-emerald-600 text-xl"></i>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-800">{stats.withImages}</p>
            <p className="text-sm text-gray-500">With Images</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
            <i className="bi bi-pencil-square text-amber-600 text-xl"></i>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-800">{stats.withContent}</p>
            <p className="text-sm text-gray-500">Long Content</p>
          </div>
        </div>
        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
            <i className="bi bi-eye text-rose-600 text-xl"></i>
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-800">{formatDate()}</p>
            <p className="text-sm text-gray-500">Last Updated</p>
          </div>
        </div>
      </div>

      {/* Search and Actions Bar */}
      <div className="card py-4 px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search posts by title or content..."
              className="input-field pl-10"
            />
          </div>
          <div className="flex items-center gap-3">
            {/* View toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  viewMode === 'grid' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <i className="bi bi-grid-fill mr-1"></i>
                Grid
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  viewMode === 'table' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <i className="bi bi-table mr-1"></i>
                Table
              </button>
            </div>
            <button onClick={handleRefresh} className="btn-secondary text-sm py-2 px-3">
              <i className="bi bi-arrow-clockwise mr-1"></i>
              Refresh
            </button>
            <Link to="/create-post" className="btn-primary text-sm">
              <i className="bi bi-plus-lg mr-1"></i>
              New Post
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-40 bg-gray-200 rounded-lg mb-4"></div>
              <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-full mb-1"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="card text-center py-12">
          <i className="bi bi-exclamation-triangle text-4xl text-red-400"></i>
          <p className="text-gray-500 mt-2">Something went wrong. Please try again.</p>
          <button onClick={handleRefresh} className="btn-primary mt-4">
            Retry
          </button>
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="card text-center py-12">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="bi bi-inbox text-3xl text-gray-400"></i>
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-1">
            {search ? 'No posts found' : 'No posts yet'}
          </h3>
          <p className="text-gray-500 mb-4">
            {search ? 'Try a different search term' : 'Create your first post to get started'}
          </p>
          {!search && (
            <Link to="/create-post" className="btn-primary inline-flex items-center">
              <i className="bi bi-plus-lg mr-2"></i>
              Create First Post
            </Link>
          )}
        </div>
      ) : viewMode === 'grid' ? (
        /* Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPosts.map((post, index) => {
            const postId = post[0];
            return (
              <div key={index} className="card overflow-hidden group hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
                {/* Image */}
                <div className="relative h-44 -mx-6 -mt-6 mb-4 overflow-hidden bg-gray-100">
                  {post[3] && post[3] !== '' ? (
                    <img 
                      src={post[3]} 
                      alt={post[1] || 'Post image'} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.parentElement.innerHTML = '<div class="flex items-center justify-center h-full"><i class="bi bi-image text-4xl text-gray-300"></i></div>';
                      }}
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <i className="bi bi-image text-4xl text-gray-300"></i>
                    </div>
                  )}
                  <div className="absolute top-2 right-2">
                    <span className={`badge ${post[3] ? 'badge-success' : 'badge-warning'}`}>
                      {post[3] ? 'Has image' : 'No image'}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-semibold text-gray-800 mb-1 capitalize line-clamp-1">
                  {post[1] || 'Untitled'}
                </h3>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                  {truncate(post[2], 80) || 'No content'}
                </p>

                {/* Actions */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <Link
                    to={`/post-details/${postId}`}
                    state={post}
                    className="text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1"
                  >
                    <i className="bi bi-eye"></i>
                    View Details
                  </Link>
                  <div className="flex gap-2">
                    <Link
                      to={`/post-update/${postId}`}
                      state={post}
                      className="w-8 h-8 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center hover:bg-amber-100 transition-colors"
                      title="Edit"
                    >
                      <i className="bi bi-pencil-square text-sm"></i>
                    </Link>
                    <button
                      onClick={() => setDeleteModal(postId)}
                      className="w-8 h-8 bg-red-50 text-red-500 rounded-lg flex items-center justify-center hover:bg-red-100 transition-colors"
                      title="Delete"
                    >
                      <i className="bi bi-trash3 text-sm"></i>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">#</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Image</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Content</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredPosts.map((post, index) => {
                  const postId = post[0];
                  return (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{postId || index + 1}</td>
                      <td className="px-6 py-4">
                        {post[3] && post[3] !== '' ? (
                          <img src={post[3]} alt="" className="w-12 h-12 rounded-lg object-cover" 
                            onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }}
                          />
                        ) : (
                          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                            <i className="bi bi-image text-gray-400"></i>
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-800 capitalize max-w-[200px] truncate">
                        {post[1] || 'Untitled'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 max-w-[300px] truncate">
                        {truncate(post[2], 100) || 'No content'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/post-details/${postId}`}
                            state={post}
                            className="btn-secondary text-xs py-1.5 px-3"
                          >
                            <i className="bi bi-eye mr-1"></i>
                            View
                          </Link>
                          <Link
                            to={`/post-update/${postId}`}
                            state={post}
                            className="text-xs py-1.5 px-3 bg-amber-50 text-amber-700 rounded-lg hover:bg-amber-100 transition-colors font-medium"
                          >
                            <i className="bi bi-pencil-square mr-1"></i>
                            Edit
                          </Link>
                          <button
                            onClick={() => setDeleteModal(postId)}
                            className="text-xs py-1.5 px-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-medium"
                          >
                            <i className="bi bi-trash3 mr-1"></i>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModal && (
        <div className="modal-overlay" onClick={() => setDeleteModal(null)}>
          <div className="modal-content p-6" onClick={(e) => e.stopPropagation()}>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="bi bi-exclamation-triangle text-3xl text-red-500"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Delete Post</h3>
              <p className="text-gray-500 mb-6">
                Are you sure you want to delete this post? This action cannot be undone.
              </p>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => setDeleteModal(null)}
                  className="btn-secondary"
                >
                  <i className="bi bi-x-lg mr-1"></i>
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteModal)}
                  className="btn-danger"
                >
                  <i className="bi bi-trash3 mr-1"></i>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}