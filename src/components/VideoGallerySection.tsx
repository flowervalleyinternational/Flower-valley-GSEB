'use client';

interface GalleryVideo {
  id: string;
  src: string;
  title: string;
}

const galleryVideos: GalleryVideo[] = [
  {
    id: '04e1d45',
    src: '/videos/Canvas-Painting.mp4',
    title: 'Canvas Painting – Flower Valley International School',
  },
  {
    id: '5b98c3b',
    src: '/videos/Assemble-Time.mp4',
    title: 'Assembly Time – Flower Valley International School',
  },
  {
    id: '37fa4e4',
    src: '/videos/Independence-day.mp4',
    title: 'Independence Day Celebration – Flower Valley International School',
  },
  {
    id: '676beb9',
    src: '/videos/Sumul-Diary-Visit.mp4',
    title: 'Sumul Dairy Visit – Flower Valley International School',
  },
  {
    id: 'f9bf5a3',
    src: '/videos/Bakery-Visit.mp4',
    title: 'Bakery Visit – Flower Valley International School',
  },
  {
    id: '473adb9',
    src: '/videos/Awareness-Healthy-vs-Zunk-food.mov',
    title: 'Awareness Healthy vs Junk Food – Flower Valley International School',
  },
  {
    id: '5624fde',
    src: '/videos/healthy.mp4',
    title: 'Healthy Habits – Flower Valley International School',
  },
  {
    id: 'ff5410c',
    src: '/videos/Yoga.mp4',
    title: 'Yoga Session – Flower Valley International School',
  },
];

/**
 * Video Gallery 3-column responsive grid of hosted school activity videos.
 */
export default function VideoGallerySection() {
  return (
    <div className="elementor-element elementor-element-7c5363b e-grid e-con-boxed e-con e-parent">
      <div className="e-con-inner">
        {galleryVideos.map((video) => (
          <div
            key={video.id}
            className={`elementor-element elementor-element-${video.id} elementor-widget elementor-widget-video`}
          >
            <div className="e-hosted-video elementor-wrapper elementor-open-inline">
              <video
                className="elementor-video"
                src={video.src}
                controls
                preload="metadata"
                controlsList="nodownload"
                playsInline
                aria-label={video.title}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
