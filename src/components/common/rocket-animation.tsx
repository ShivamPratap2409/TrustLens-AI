import './rocket-animation.css';

const RocketAnimation = () => {
  return (
    <div className="rocket-container">
      <div className="rocket">
        <svg
          width="40"
          height="40"
          viewBox="0 0 100 100"
          className="rocket-svg"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Smoke Trail */}
          <g className="smoke">
            <circle cx="20" cy="50" r="4" fill="hsl(var(--muted))" opacity="0.3" />
            <circle cx="0" cy="50" r="6" fill="hsl(var(--muted))" opacity="0.2" />
            <circle cx="-20" cy="50" r="8" fill="hsl(var(--muted))" opacity="0.1" />
          </g>

          {/* Rocket Body */}
          <g transform="rotate(45 50 50)">
            <path
              d="M 50,10 L 70,50 L 50,90 L 30,50 Z"
              fill="hsl(var(--card))"
              stroke="hsl(var(--border))"
              strokeWidth="3"
            />
            <circle cx="50" cy="50" r="12" fill="hsl(var(--primary) / 0.5)" />
          </g>

          {/* Flame */}
          <g className="flame">
            <path
              d="M 10,45 Q 20,40 25,50 Q 20,60 10,55 Z"
              fill="hsl(var(--primary) / 0.8)"
            />
            <path
              d="M 15,48 Q 20,45 22,50 Q 20,55 15,52 Z"
              fill="hsl(var(--accent) / 0.9)"
            />
          </g>
        </svg>
      </div>
    </div>
  );
};

export default RocketAnimation;
