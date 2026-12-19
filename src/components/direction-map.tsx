export function DirectionMap() {
  return (
    <figure
      className="direction-map"
      aria-label="Infrastructure engineering connects computing systems, cloud and distributed systems, networking, and automation."
    >
      <div className="map-caption">
        <span className="map-cross">+</span> TECHNICAL DIRECTION{" "}
        <span className="map-cross">+</span>
      </div>
      <svg viewBox="0 0 420 320" role="img" aria-labelledby="map-title">
        <title id="map-title">Infrastructure engineering learning areas</title>
        <defs>
          <pattern id="dot-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" className="map-grid-dot" />
          </pattern>
        </defs>
        <rect width="420" height="320" fill="url(#dot-grid)" />
        <g className="map-lines">
          <path d="M210 153V67M210 174V260M192 164H84M228 164H336" />
          <circle cx="210" cy="164" r="103" />
          <circle cx="210" cy="164" r="70" />
        </g>
        <g className="map-node">
          <rect x="126" y="23" width="168" height="43" rx="3" />
          <text x="210" y="49">
            CLOUD & DISTRIBUTED
          </text>
          <rect x="140" y="261" width="140" height="40" rx="3" />
          <text x="210" y="286">
            AUTOMATION
          </text>
          <rect x="17" y="144" width="91" height="40" rx="3" />
          <text x="62" y="169">
            SYSTEMS
          </text>
          <rect x="312" y="144" width="91" height="40" rx="3" />
          <text x="357" y="169">
            NETWORKS
          </text>
        </g>
        <g className="map-core">
          <rect x="136" y="127" width="148" height="74" rx="4" />
          <text x="210" y="158">
            INFRASTRUCTURE
          </text>
          <text x="210" y="178">
            ENGINEERING
          </text>
        </g>
        <g className="map-points">
          <circle cx="210" cy="85" r="3" />
          <circle cx="210" cy="241" r="3" />
          <circle cx="116" cy="164" r="3" />
          <circle cx="304" cy="164" r="3" />
        </g>
      </svg>
      <figcaption>
        <span className="map-status-dot" />A foundation. Not a finish line.
      </figcaption>
    </figure>
  );
}
