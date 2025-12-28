import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Button from '../components/Button';

const FoodPartnerDetailsPage = () => {
  const { id } = useParams();
  const [partner, setPartner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [videos, setVideos] = useState([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    const fetchPartner = async () => {
      try {
        // Assuming there's an API endpoint for partner details
        const res = await fetch(`http://localhost:3000/api/food-partner/${id}`, {
          method: "GET",
          credentials: "include"
        });
        const result = await res.json();
        setPartner(result.data.foodPartner);
        console.log(result.data.food);
        setVideos(result.data.food || []);
      } catch (error) {
        console.error('Error fetching partner:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPartner();
    } else {
      setLoading(false);
    }
  }, [id]);

  // Generate poster thumbnails for direct video URLs (best-effort).
  // This captures a frame and stores a data URL on the video item as `poster`.
  useEffect(() => {
    if (!videos || videos.length === 0) return;
    let cancelled = false;

    videos.forEach((v, i) => {
      const url = v?.video || v?.url || v?.videoUrl || v?.video_url || v?.video?.url;
      const isYouTube = /(?:youtube\.com\/watch\?v=|youtu\.be\/)/.test(url || '');
      if (!url || isYouTube) return;
      if (v?.poster || v?.thumbnail || v?.thumbnailGenerated) return;

      const videoEl = document.createElement('video');
      videoEl.src = url;
      videoEl.crossOrigin = 'anonymous';
      videoEl.muted = true;
      videoEl.playsInline = true;
      videoEl.preload = 'auto';

      const cleanup = () => {
        try { videoEl.pause(); } catch (e) {}
        try { videoEl.removeAttribute('src'); } catch (e) {}
      };

      const capture = () => {
        if (cancelled) { cleanup(); return; }
        try {
          const w = videoEl.videoWidth || 480;
          const h = videoEl.videoHeight || 640;
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(videoEl, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          setVideos(prev => {
            const next = prev.slice();
            next[i] = {...next[i], poster: dataUrl, thumbnailGenerated: true};
            return next;
          });
        } catch (e) {
          // ignore cross-origin or other errors
        } finally {
          cleanup();
        }
      };

      const onLoaded = () => {
        try {
          // seek a bit into the video to increase chance of useful frame
          const target = Math.min(1, (videoEl.duration && videoEl.duration > 1) ? 1 : 0);
          videoEl.currentTime = target;
        } catch (e) {
          capture();
        }
      };

      const onSeeked = () => capture();

      videoEl.addEventListener('loadeddata', onLoaded);
      videoEl.addEventListener('seeked', onSeeked);
      videoEl.addEventListener('error', cleanup);
      videoEl.load();
    });

    return () => { cancelled = true; };
  }, [videos]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <p className="text-xl text-gray-600 dark:text-gray-400">Loading partner details...</p>
          </div>
        </div>
      </div>
    );
  }
  // Helper to render video tiles (vertical) and open preview on click
  const openPreview = (elem) => {
    setSelectedVideo(elem);
    setPreviewOpen(true);
  };

  const closePreview = () => {
    setPreviewOpen(false);
    setSelectedVideo(null);
  };

  const renderVideoPlayer = (elem, idx) => {
    const url = elem?.video || elem?.url || elem?.video?.url || elem?.videoUrl || elem?.video_url;
    if (!url) {
      return (
        <div key={idx} className="relative rounded-lg overflow-hidden shadow bg-gradient-to-b from-slate-800 to-slate-700 w-full h-64 flex items-center justify-center text-gray-200 text-sm">
          No video URL
        </div>
      );
    }

    const isYouTube = /(?:youtube\.com\/watch\?v=|youtu\.be\/)/.test(url);
    let thumb = null;
    let vid = '';
    if (isYouTube) {
      const match = url.match(/(?:v=|\/)([A-Za-z0-9_-]{6,})/);
      vid = match ? match[1] : '';
      if (vid) thumb = `https://img.youtube.com/vi/${vid}/hqdefault.jpg`;
    }

    const poster = thumb || elem?.thumbnail || elem?.poster || null;

    return (
      <div key={elem.id || idx} className="relative rounded-lg overflow-hidden shadow hover:scale-105 transform transition duration-200 cursor-pointer" onClick={() => openPreview(elem)}>
        {poster ? (
          <div className="w-full h-64 bg-center bg-cover" style={{backgroundImage: `url(${poster})`}}>
            <div className="w-full h-full flex items-center justify-center bg-black/25">
              <div className="text-white text-4xl"></div>
            </div>
          </div>
        ) : (
          <div className="w-full h-64 flex items-center justify-center bg-black text-white text-4xl"></div>
        )}
        <div className="absolute left-0 right-0 bottom-0 bg-black/25 text-white text-xs py-1 text-center">video</div>
      </div>
    );
  };


  // If partner is not found we still render the UI with placeholders
  // so users see the profile layout while data is missing.
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-6 px-3 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        {/* Top navigation */}
        <div className="flex items-center justify-between mb-4">
          <Link to="/user/home">
            <Button variant="secondary" size="sm">← Back</Button>
          </Link>
          <h2 className="text-lg font-semibold text-gray-100">Partner Profile</h2>
          <div className="w-16" />
        </div>

        {/* Card */}
        <div className="rounded-xl overflow-hidden shadow-lg" style={{background: 'linear-gradient(180deg,#6b3030 0%, #5a2a2a 100%)'}}>
          <div className="px-5 py-6">
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-green-800 ring-4 ring-white shadow-inner flex items-center justify-center text-white text-xl font-bold">{(partner?.restaurantName||'B').charAt(0)}</div>
                <div className="absolute -bottom-0 -right-1 bg-white rounded-full w-6 h-6 flex items-center justify-center text-xs">✓</div>
              </div>

              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <div className="text-white text-xl font-semibold">{partner?.restaurantName || 'Business Name'}</div>
                    <div className="text-green-100 text-sm mt-1">{partner?.cuisine || 'Cuisine • Category'}</div>
                  </div>

                  <div className="flex flex-col items-end">
                    <div className="bg-green-700 text-white px-3 py-1 rounded-md text-sm shadow-md">{partner?.address ? 'Open' : 'Address'}</div>
                    <div className="text-green-100 text-xs mt-2">{partner?.address || 'Address placeholder'}</div>
                  </div>
                </div>

                {/* Stats */}
                <div className="mt-4 grid grid-cols-2 gap-4 text-center">
                  <div className="text-white/80">
                    <div className="text-sm">total meals</div>
                    <div className="text-2xl font-semibold mt-1">{partner?.totalMeals ?? 43}</div>
                  </div>
                  <div className="text-white/80">
                    <div className="text-sm">customer serve</div>
                    <div className="text-2xl font-semibold mt-1">{partner?.customersServed ?? '15K'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-px bg-white/30" />
        </div>

        {/* Videos grid */}
        <div className="mt-4">
          <div className="grid grid-cols-3 gap-3">
            {videos.map((elem, idx) => (
              renderVideoPlayer(elem, idx)
            ))}
          </div>
          </div>

          {/* Preview modal */}
          {previewOpen && selectedVideo && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={closePreview}>
              <div className="relative w-11/12 max-w-3xl mx-auto" onClick={(e) => e.stopPropagation()}>
                <button onClick={closePreview} className="absolute top-2 right-2 text-white bg-black/40 rounded-full p-2">✕</button>
                {(() => {
                  const url = selectedVideo?.video || selectedVideo?.url || selectedVideo?.video?.url || selectedVideo?.videoUrl || selectedVideo?.video_url;
                  const isYouTube = /(?:youtube\.com\/watch\?v=|youtu\.be\/)/.test(url || '');
                  if (isYouTube) {
                    const match = (url || '').match(/(?:v=|\/)([A-Za-z0-9_-]{6,})/);
                    const vid = match ? match[1] : '';
                    const embed = `https://www.youtube.com/embed/${vid}?autoplay=1`;
                    return (
                      <iframe title="preview" src={embed} className="w-full h-[80vh]" frameBorder="0" allowFullScreen />
                    );
                  }
                  return (
                    <video controls src={url} className="w-full h-[80vh] bg-black" autoPlay />
                  );
                })()}
              </div>
            </div>
          )}
      </div>
    </div>
  );
};

export default FoodPartnerDetailsPage;