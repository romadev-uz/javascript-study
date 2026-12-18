/* ================================================================
   JS Start — VideoPlaceholder.jsx
   Hozircha faqat vizual joy, keyinchalik iframe bo'ladi.
   ================================================================ */

import './VideoPlaceholder.css';

export default function VideoPlaceholder({ videoUrl, thumbnail }) {
  if (videoUrl) {
    // Agar URL bo'lsa (kelajakda qo'shilsa) iframe qaytaramiz
    return (
      <div className="video-container">
        <iframe
          src={videoUrl}
          title="Video dars"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    );
  }

  // Hozircha bo'sh holat (placeholder)
  return (
    <div className="video-placeholder" style={{ backgroundImage: thumbnail ? `url(${thumbnail})` : 'none' }}>
      <div className="play-button">▶</div>
      <p>Video tez orada qo'shiladi</p>
    </div>
  );
}
