import '../styles/animations.css';

export function AnimationControls({ isPlaying, toggle, speed, changeSpeed }) {
  return (
    <div className="controls" role="group" aria-label="애니메이션 제어">
      <button
        className={`btn-toggle ${isPlaying ? 'playing' : 'stopped'}`}
        onClick={toggle}
        aria-pressed={isPlaying}
      >
        {isPlaying ? '⏸ 정지' : '▶ 시작'}
      </button>

      <div className="speed-controls">
        <span className="speed-label">속도</span>
        {['slow', 'normal', 'fast'].map((s) => (
          <button
            key={s}
            className={`btn-speed ${speed === s ? 'active' : ''}`}
            onClick={() => changeSpeed(s)}
            aria-pressed={speed === s}
          >
            {{ slow: '🐢 느리게', normal: '🐱 보통', fast: '⚡ 빠르게' }[s]}
          </button>
        ))}
      </div>
    </div>
  );
}
