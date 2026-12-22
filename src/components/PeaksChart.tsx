// GDP per person, 2024-25, current prices: India 2,34,859 rupees and Sikkim 7,63,749 rupees.
// The peaks stand on equal bases and their heights keep that 1 : 3.25 ratio.
const sikkim =
  "300,560 315,523 329,516 344,453 358,437 373,379 388,346 402,333 417,267 432,242 446,195 461,154 475,114 490,72 505,104 519,167 534,182 548,228 563,260 578,308 592,352 607,406 622,426 636,452 651,492 665,549 680,560";
const sikkimFace =
  "300,560 315,523 329,516 344,453 358,437 373,379 388,346 402,333 417,267 432,242 446,195 461,154 475,114 490,72 513,306 479,443 501,560";
const india =
  "20,560 35,549 49,542 64,530 78,521 93,510 108,492 122,480 137,476 152,458 166,445 181,441 195,423 210,410 225,426 239,435 254,450 268,457 283,474 298,489 312,497 327,511 342,522 356,526 371,544 385,552 400,560";
const indiaFace =
  "20,560 35,549 49,542 64,530 78,521 93,510 108,492 122,480 137,476 152,458 166,445 181,441 195,423 210,410 233,482 199,524 221,560";

export function PeaksChart() {
  return (
    <figure className="peaks">
      <div className="plot">
        <svg
          viewBox="0 0 700 562"
          role="img"
          aria-label="Two mountain peaks drawn to scale. GDP per person in Sikkim stands about three times taller than the Indian average."
        >
          <defs>
            <linearGradient id="peak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7a2d0e" />
              <stop offset=".5" stopColor="#3a1a10" />
              <stop offset="1" stopColor="#1a1315" />
            </linearGradient>
            <linearGradient id="peak-face" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ff6d29" />
              <stop offset=".55" stopColor="#7c300f" />
              <stop offset="1" stopColor="#1f1615" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g className="pk p2">
            <polygon points={sikkim} fill="url(#peak)" />
            <polygon points={sikkimFace} fill="url(#peak-face)" opacity=".62" />
            <polyline points={sikkim} fill="none" stroke="#ff8d50" strokeWidth="3" strokeLinejoin="round" />
          </g>
          <g className="pk p1">
            <polygon points={india} fill="#1c1517" />
            <polygon points={indiaFace} fill="#5a4035" opacity=".55" />
            <polyline points={india} fill="none" stroke="#a88d80" strokeWidth="2.5" strokeLinejoin="round" />
          </g>
        </svg>
        <p className="lb l1">India, average</p>
        <p className="lb l2">
          Sikkim
          <br />
          <b>about 3 times the average</b>
        </p>
      </div>
      <figcaption>GDP per person, 2024-25, peaks drawn to scale. Sources: PRS Legislative Research, WorldStats.</figcaption>
    </figure>
  );
}
