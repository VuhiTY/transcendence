function YoutubeGif({ videoId }) {
  const params = new URLSearchParams({
    autoplay: 1,
    mute: 1,
    loop: 1,
    playlist: videoId, // required for loop to work on a single video
    controls: 0,
    showinfo: 0,
    modestbranding: 1,
    rel: 0,
    playsinline: 1,
  });
  //https://youtu.be/uerNtYhgzSw?si=wwbNRMcfgj9XWA6z
  
	//src={`https://www.youtube.com/embed/${videoId}?${params.toString()}`}

  return (
    <iframe
      width="480"
      height="270"
	  src={`https://www.youtube.com/embed/${videoId}?${params.toString()}`}
      title="YouTube video"
      frameBorder="0"
      allow="autoplay; encrypted-media"
      allowFullScreen={false}
    />
  );
}

export default YoutubeGif;