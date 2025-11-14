import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { coursesAPI, videosAPI } from '../../utils/api';
import { FiArrowLeft, FiPlus, FiTrash2, FiSave } from 'react-icons/fi';

const AdminCourseForm = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    thumbnail: '',
    promotional_video: '',
    published: false
  });

  const [videos, setVideos] = useState([]);
  const [newVideo, setNewVideo] = useState({
    title: '',
    description: '',
    video_url: '',
    duration: '0:00',
    order_index: 0
  });

  const [resources, setResources] = useState([]);
  const [newResource, setNewResource] = useState({
    title: '',
    file_url: '',
    file_type: 'pdf'
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const categories = ['Web Development', 'Backend Development', 'Data Science', 'Mobile Development', 'DevOps', 'AI & ML'];

  useEffect(() => {
    if (isEdit) {
      fetchCourse();
    }
  }, [id]);

  const fetchCourse = async () => {
    setLoading(true);
    try {
      const response = await coursesAPI.getById(id);
      setFormData({
        title: response.data.course.title,
        description: response.data.course.description,
        price: response.data.course.price,
        category: response.data.course.category,
        thumbnail: response.data.course.thumbnail || '',
        promotional_video: response.data.course.promotional_video || '',
        published: response.data.course.published
      });
      setVideos(response.data.videos || []);
      setResources(response.data.resources || []);
    } catch (error) {
      console.error('Error fetching course:', error);
      alert('Error loading course');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (isEdit) {
        await coursesAPI.update(id, formData);
        alert('Course updated successfully!');
      } else {
        const response = await coursesAPI.create(formData);
        alert('Course created successfully!');
        navigate(`/academy/admin/edit-course/${response.data.course.id}`);
      }
    } catch (error) {
      console.error('Error saving course:', error);
      alert(error.response?.data?.error || 'Error saving course');
    } finally {
      setSaving(false);
    }
  };

  const handleAddVideo = async () => {
    if (!newVideo.title || !newVideo.video_url) {
      alert('Please fill in video title and URL');
      return;
    }

    try {
      await videosAPI.add({
        course_id: parseInt(id),
        ...newVideo
      });
      setNewVideo({ title: '', description: '', video_url: '', duration: '0:00', order_index: videos.length });
      fetchCourse();
    } catch (error) {
      alert('Error adding video');
    }
  };

  const handleDeleteVideo = async (videoId) => {
    if (!confirm('Delete this video?')) return;

    try {
      await videosAPI.delete(videoId);
      fetchCourse();
    } catch (error) {
      alert('Error deleting video');
    }
  };

  const handleAddResource = async () => {
    if (!newResource.title || !newResource.file_url) {
      alert('Please fill in resource title and URL');
      return;
    }

    try {
      await videosAPI.addResource({
        course_id: parseInt(id),
        ...newResource
      });
      setNewResource({ title: '', file_url: '', file_type: 'pdf' });
      fetchCourse();
    } catch (error) {
      alert('Error adding resource');
    }
  };

  const handleDeleteResource = async (resourceId) => {
    if (!confirm('Delete this resource?')) return;

    try {
      await videosAPI.deleteResource(resourceId);
      fetchCourse();
    } catch (error) {
      alert('Error deleting resource');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <nav className="bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link
              to="/academy/admin"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FiArrowLeft size={24} />
            </Link>
            <h1 className="text-xl font-bold text-white">
              {isEdit ? 'Edit Course' : 'Create New Course'}
            </h1>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <form onSubmit={handleSubmit} className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Course Details</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-gray-300 mb-2 font-medium">Course Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500"
                placeholder="e.g., Complete React Development Course"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-gray-300 mb-2 font-medium">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500"
                rows="4"
                placeholder="Describe what students will learn..."
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">Price (₹)</label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500"
                placeholder="2999"
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                required
              >
                <option value="">Select Category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-gray-300 mb-2 font-medium">Thumbnail URL</label>
              <input
                type="url"
                value={formData.thumbnail}
                onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500"
                placeholder="https://images.unsplash.com/..."
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-gray-300 mb-2 font-medium">Promotional Video URL (optional)</label>
              <input
                type="url"
                value={formData.promotional_video}
                onChange={(e) => setFormData({ ...formData, promotional_video: e.target.value })}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500"
                placeholder="https://youtube.com/... or Google Drive link"
              />
            </div>

            <div className="md:col-span-2">
              <label className="flex items-center gap-2 text-gray-300">
                <input
                  type="checkbox"
                  checked={formData.published}
                  onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                  className="w-5 h-5 rounded bg-gray-700 border-gray-600 text-emerald-500 focus:ring-emerald-500"
                />
                <span className="font-medium">Publish course (make visible to students)</span>
              </label>
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50"
            >
              <FiSave /> {saving ? 'Saving...' : (isEdit ? 'Update Course' : 'Create Course')}
            </button>
            <Link
              to="/academy/admin"
              className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-semibold transition-colors"
            >
              Cancel
            </Link>
          </div>
        </form>

        {isEdit && (
          <>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-8">
              <h2 className="text-2xl font-bold text-white mb-6">Course Videos</h2>

              <div className="space-y-3 mb-6">
                {videos.map((video, index) => (
                  <div key={video.id} className="flex items-center gap-4 p-4 bg-gray-700 rounded-lg">
                    <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white font-semibold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="text-white font-semibold">{video.title}</div>
                      <div className="text-gray-400 text-sm">{video.duration}</div>
                    </div>
                    <button
                      onClick={() => handleDeleteVideo(video.id)}
                      className="text-red-400 hover:text-red-300 transition-colors"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-700 pt-6">
                <h3 className="text-lg font-semibold text-white mb-4">Add New Video</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={newVideo.title}
                    onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })}
                    className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500"
                    placeholder="Video Title"
                  />
                  <input
                    type="text"
                    value={newVideo.duration}
                    onChange={(e) => setNewVideo({ ...newVideo, duration: e.target.value })}
                    className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500"
                    placeholder="Duration (e.g., 15:30)"
                  />
                  <input
                    type="url"
                    value={newVideo.video_url}
                    onChange={(e) => setNewVideo({ ...newVideo, video_url: e.target.value })}
                    className="md:col-span-2 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500"
                    placeholder="Video URL (YouTube or Google Drive)"
                  />
                  <textarea
                    value={newVideo.description}
                    onChange={(e) => setNewVideo({ ...newVideo, description: e.target.value })}
                    className="md:col-span-2 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500"
                    rows="2"
                    placeholder="Description (optional)"
                  />
                  <button
                    type="button"
                    onClick={handleAddVideo}
                    className="md:col-span-2 flex items-center justify-center gap-2 px-4 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition-colors"
                  >
                    <FiPlus /> Add Video
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">Downloadable Resources</h2>

              <div className="space-y-3 mb-6">
                {resources.map(resource => (
                  <div key={resource.id} className="flex items-center gap-4 p-4 bg-gray-700 rounded-lg">
                    <div className="flex-1">
                      <div className="text-white font-semibold">{resource.title}</div>
                      <div className="text-gray-400 text-sm">{resource.file_type.toUpperCase()}</div>
                    </div>
                    <button
                      onClick={() => handleDeleteResource(resource.id)}
                      className="text-red-400 hover:text-red-300 transition-colors"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-700 pt-6">
                <h3 className="text-lg font-semibold text-white mb-4">Add New Resource</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={newResource.title}
                    onChange={(e) => setNewResource({ ...newResource, title: e.target.value })}
                    className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500"
                    placeholder="Resource Title"
                  />
                  <select
                    value={newResource.file_type}
                    onChange={(e) => setNewResource({ ...newResource, file_type: e.target.value })}
                    className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="pdf">PDF</option>
                    <option value="doc">DOC</option>
                    <option value="zip">ZIP</option>
                    <option value="other">Other</option>
                  </select>
                  <input
                    type="url"
                    value={newResource.file_url}
                    onChange={(e) => setNewResource({ ...newResource, file_url: e.target.value })}
                    className="md:col-span-2 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-emerald-500"
                    placeholder="File URL (Google Drive, Dropbox, etc.)"
                  />
                  <button
                    type="button"
                    onClick={handleAddResource}
                    className="md:col-span-2 flex items-center justify-center gap-2 px-4 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition-colors"
                  >
                    <FiPlus /> Add Resource
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminCourseForm;
