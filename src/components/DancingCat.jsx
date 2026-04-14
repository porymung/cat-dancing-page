import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

export function DancingCat({ isPlaying, speedMultiplier }) {
  const duration = `${0.8 * speedMultiplier}s`;

  return (
    <div className="dancing-cat-wrapper">
      <div
        className={`dancing-cat ${isPlaying ? 'dancing' : 'paused'}`}
        style={{ '--dance-duration': duration }}
        role="img"
        aria-label="춤추는 고양이"
      >
        <img src={catSvg} alt="고양이" className="cat-image" />
      </div>
      <div className="music-notes" aria-hidden="true">
        {isPlaying && (
          <>
            <span className="note note-1">♪</span>
            <span className="note note-2">♫</span>
            <span className="note note-3">♩</span>
            <span className="note note-4">♬</span>
          </>
        )}
      </div>
    </div>
  );
}
