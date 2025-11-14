import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { coursesAPI, purchasesAPI } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { FiPlay, FiDownload, FiCheckCircle, FiArrowLeft } from 'react-icons/fi';

const CourseDetails = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [videos, setVideos] = useState([]);
  const [resources, setResources] = useState([]);
  const [isPurchased, setIsPurchased] = useState(false);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourseDetails();
    checkPurchaseStatus();
  }, [id]);

  const fetchCourseDetails = async () => {
    try {
      const response = await coursesAPI.getById(id);
      setCourse(response.data.course);
      setVideos(response.data.videos);
      setResources(response.data.resources);
    } catch (error) {
      console.error('Error fetching course:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkPurchaseStatus = async () => {
    try {
      const response = await purchasesAPI.checkPurchase(id);
      setIsPurchased(response.data.purchased);
    } catch (error) {
      console.error('Error checking purchase:', error);
    }
  };

  const handlePurchase = async () => {
    setPurchasing(true);
    try {
      await purchasesAPI.create({
        course_id: parseInt(id),
        amount: course.price
      });
      setIsPurchased(true);
      alert('Purchase successful! You can now access the course.');
      navigate(`/academy/player/${id}`);
    } catch (error) {
      alert(error.response?.data?.error || 'Purchase failed');
    } finally {
      setPurchasing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Course not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="bg-gradient-to-r from-purple-900 to-emerald-900 py-8">
        <div className="container mx-auto px-4">
          <Link
            to="/academy/courses"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
          >
            <FiArrowLeft /> Back to Courses
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div>
              <img
                src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3'}
                alt={course.title}
                className="w-full rounded-lg shadow-2xl"
              />
            </div>

            <div className="text-white">
              <div className="text-emerald-400 font-semibold mb-2">{course.category}</div>
              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-gray-300 text-lg mb-6">{course.description}</p>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="text-sm text-gray-300">
                  Instructor: <span className="font-semibold">{course.instructor_name}</span>
                </div>
              </div>

              <div className="bg-gray-800/50 backdrop-blur-lg rounded-lg p-6 border border-gray-700">
                <div className="text-4xl font-bold text-emerald-400 mb-4">₹{course.price}</div>
                
                {isPurchased ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-emerald-400 mb-2">
                      <FiCheckCircle size={24} />
                      <span className="font-semibold">Already Purchased</span>
                    </div>
                    <Link
                      to={`/academy/player/${id}`}
                      className="block w-full py-3 px-6 bg-emerald-500 hover:bg-emerald-600 text-white text-center rounded-lg font-semibold transition-colors"
                    >
                      Go to Course →
                    </Link>
                  </div>
                ) : (
                  <button
                    onClick={handlePurchase}
                    disabled={purchasing}
                    className="w-full py-3 px-6 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50"
                  >
                    {purchasing ? 'Processing...' : 'Buy Now'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Course Curriculum</h2>
            <div className="space-y-3">
              {videos.length === 0 ? (
                <div className="text-gray-400">No videos available yet</div>
              ) : (
                videos.map((video, index) => (
                  <div
                    key={video.id}
                    className="bg-gray-800 rounded-lg p-4 border border-gray-700 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 font-semibold">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">{video.title}</h3>
                        <p className="text-gray-400 text-sm">{video.duration}</p>
                      </div>
                    </div>
                    <FiPlay className="text-gray-500" />
                  </div>
                ))
              )}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Downloadable Resources</h2>
            <div className="space-y-3">
              {resources.length === 0 ? (
                <div className="text-gray-400">No resources available yet</div>
              ) : (
                resources.map(resource => (
                  <div
                    key={resource.id}
                    className="bg-gray-800 rounded-lg p-4 border border-gray-700 flex items-center justify-between"
                  >
                    <div>
                      <h3 className="text-white font-semibold">{resource.title}</h3>
                      <p className="text-gray-400 text-sm">{resource.file_type.toUpperCase()}</p>
                    </div>
                    <FiDownload className="text-gray-500" />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
