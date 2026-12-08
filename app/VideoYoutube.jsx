// Video YouTube dalam mod privasi (youtube-nocookie.com): tiada kuki penjejakan
// sehingga pelawat menekan main. Video distrim terus dari YouTube, bukan dari hosting kita.
export default function VideoYoutube({ id, tajuk }) {
  if (!id) return null;
  return (
    <div className="video">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={`Video: ${tajuk}`}
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
      />
    </div>
  );
}
