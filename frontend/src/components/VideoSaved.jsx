import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const VideoSaved = ({ initialVideos = [] }) => {
	const [videos, setVideos] = useState([]);
	const videoRefs = useRef([]);
	const navigate = useNavigate();

    useEffect(() => {
        const fetchSavedVideos = async () => {
            try {
                const response = await fetch('http://localhost:3000/api/food/saved', {
                    method: 'GET',
                    credentials: 'include',
                });
                const result = await response.json();
                console.log(result.data);
                setVideos(result.data || []);
            } catch (error) {
                console.error('Error fetching saved videos:', error);
            }
        } 
        fetchSavedVideos();
    }, [])     

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					const video = entry.target;
					if (entry.isIntersecting) {
						video.play();
					} else {
						video.pause();
					}
				});
			},
			{ threshold: 0.5 }
		);

		videoRefs.current.forEach((video) => {
			if (video) observer.observe(video);
		});

		return () => observer.disconnect();
	}, [videos]);

	return (
		<div className="min-h-screen bg-black text-white">
			<style>
				{`
					.video-container::-webkit-scrollbar {
						display: none;
					}
					.video-container {
						scrollbar-width: none;
						-ms-overflow-style: none;
					}
				`}
			</style>

			<div className="h-screen pb-24 overflow-y-scroll snap-y snap-mandatory video-container">
				{videos && videos.length > 0 ? (
					videos.map((video, index) => (
						<div key={video._id || index} className="h-screen snap-start relative flex items-center justify-center">
							<div className="relative w-full h-full">
								<div className="overflow-hidden bg-black relative h-full">
									<video
										ref={(el) => (videoRefs.current[index] = el)}
										className="w-full h-full object-cover"
										src={video.video}
										autoPlay
										muted
										loop
										playsInline
									/>

									<div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex flex-col items-center gap-6">
										<div className="flex flex-col items-center text-center">
											<button className="bg-black/40 p-3 rounded-full" aria-label="Like">
												<svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M20.8 4.6a5.5 5.5 0 00-7.78 0L12 5.6l-1.02-1a5.5 5.5 0 00-7.78 7.78L12 21l8.8-8.6a5.5 5.5 0 000-7.8z" /></svg>
											</button>
											<div className="text-xs text-white mt-1">0</div>
										</div>

										<div className="flex flex-col items-center text-center">
											<button className="p-3 rounded-full bg-black/40 transition-shadow shadow-sm" aria-label="Save">
												<svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" /></svg>
											</button>
											<div className="text-xs text-white mt-1">0</div>
										</div>

										<div className="flex flex-col items-center text-center">
											<button className="bg-black/40 p-3 rounded-full">
												<svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
											</button>
											<div className="text-xs text-white mt-1">0</div>
										</div>
									</div>

									<div className="absolute left-4 bottom-20 text-white max-w-[60%]">
										<h3 className="font-semibold text-lg mb-1">{video.title}</h3>
										<p className="text-gray-300 text-sm mb-3 line-clamp-2">{video.description || ''}</p>
										<button onClick={() => navigate(`/partner/${video.foodPartner || ''}`)} className="inline-block bg-rose-600 text-white px-4 py-2 rounded-full text-sm">visit store</button>
									</div>
								</div>
							</div>
						</div>
					))
				) : (
					<div className="h-screen flex items-center justify-center"> 
						<p className="text-gray-400">No saved videos yet.</p>
					</div>
				)}
			</div>

			<div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-30">
				<div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-6">
					<button onClick={() => navigate(-1)} className="p-2 bg-transparent text-white rounded-full" aria-label="Back">
						<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
					</button>

					<button onClick={() => navigate('/user/home')} className="p-2 bg-transparent text-white rounded-full" aria-label="Home">
						<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9.75L12 3l9 6.75V21a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1V9.75z" /></svg>
					</button>

					<button onClick={() => navigate('/saved')} className="p-2 bg-transparent text-white rounded-full" aria-label="Saved">
						<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5v14l7-5 7 5V5a2 2 0 00-2-2H7a2 2 0 00-2 2z" /></svg>
					</button>
				</div>
			</div>
		</div>
	);
};

export default VideoSaved;

