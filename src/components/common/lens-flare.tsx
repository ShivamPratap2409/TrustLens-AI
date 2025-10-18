export default function Lensflare() {
  return (
    <div className="lensflare-container">
      <div className="lensflare">
        <svg viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g filter="url(#filter0_f_3_12)">
            <ellipse
              cx="400"
              cy="400"
              rx="200"
              ry="200"
              fill="url(#paint0_radial_3_12)"
            />
          </g>
          <defs>
            <filter
              id="filter0_f_3_12"
              x="0"
              y="0"
              width="800"
              height="800"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feGaussianBlur
                stdDeviation="100"
                result="effect1_foregroundBlur_3_12"
              />
            </filter>
            <radialGradient
              id="paint0_radial_3_12"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(400 400) rotate(90) scale(200)"
            >
              <stop stopColor="hsl(var(--primary))" />
              <stop offset="1" stopColor="hsl(var(--accent))" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
