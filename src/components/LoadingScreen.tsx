export function LoadingScreen() {
  return (
    <div className="loading-screen" aria-live="polite">
      <div className="loading-ball">
        <span className="finger-hole hole-1" />
        <span className="finger-hole hole-2" />
        <span className="finger-hole hole-3" />
      </div>
    </div>
  );
}
