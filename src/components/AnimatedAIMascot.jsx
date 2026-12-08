import "@/utils/AnimatedAIMascot.css";

export default function AnimatedAIMascot() {
  return (
    <svg
      className="ai-mascot-art"
      viewBox="0 0 96 96"
      role="img"
      aria-label="Nova, your friendly AI shopping assistant"
    >
      <defs>
        <linearGradient id="ai-mascot-shell" x1="22" y1="15" x2="74" y2="82" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#d7e5f5" />
        </linearGradient>
        <linearGradient id="ai-mascot-screen" x1="29" y1="33" x2="67" y2="59" gradientUnits="userSpaceOnUse">
          <stop stopColor="#162d4d" />
          <stop offset="1" stopColor="#091a32" />
        </linearGradient>
        <linearGradient id="ai-mascot-teal" x1="37" y1="5" x2="59" y2="26" gradientUnits="userSpaceOnUse">
          <stop stopColor="#a1eee5" />
          <stop offset="1" stopColor="#3cb8b9" />
        </linearGradient>
      </defs>

      <path className="ai-mascot-antenna" d="M48 15V9" />
      <circle className="ai-mascot-antenna-light" cx="48" cy="7" r="4" />
      <path className="ai-mascot-wave-arm" d="M63 63c7-4 10-10 11-17" />
      <path className="ai-mascot-arm" d="M33 62c-7 1-10 5-12 11" />
      <circle className="ai-mascot-hand" cx="20" cy="75" r="5" />
      <path className="ai-mascot-body" d="M34 60c-4 2-7 7-7 13v9h42v-9c0-6-3-11-7-13l-6-3H40l-6 3Z" />
      <path className="ai-mascot-body-panel" d="M40 63h16l5 15H35l5-15Z" />
      <path className="ai-mascot-chest-mark" d="m48 67 4 4-4 4-4-4 4-4Z" />
      <path className="ai-mascot-foot" d="M34 79h12v5H31c0-3 1-5 3-5Zm16 0h12c2 0 3 2 3 5H50v-5Z" />

      <path className="ai-mascot-ear" d="M26 39h-5a5 5 0 0 1 0-10h8m41 10h5a5 5 0 0 0 0-10h-8" />
      <path className="ai-mascot-head" d="M48 17c-14 0-23 9-23 22v8c0 11 9 18 23 18s23-7 23-18v-8c0-13-9-22-23-22Z" />
      <path className="ai-mascot-ear-panel" d="M22 33h5v9h-5a4.5 4.5 0 0 1 0-9Zm52 0h-5v9h5a4.5 4.5 0 0 0 0-9Z" />
      <rect className="ai-mascot-screen" x="30" y="31" width="36" height="27" rx="11" />
      <g className="ai-mascot-wave-hand-group">
        <circle className="ai-mascot-wave-hand" cx="75" cy="42" r="7" />
        <path className="ai-mascot-wave-finger" d="M70 37l-2-3m7 1v-4m6 6 3-2" />
      </g>
      <g className="ai-mascot-eye">
        <ellipse cx="40" cy="43" rx="3.5" ry="5" />
        <circle className="ai-mascot-eye-shine" cx="39" cy="41.5" r="1.2" />
      </g>
      <g className="ai-mascot-eye ai-mascot-eye--right">
        <ellipse cx="56" cy="43" rx="3.5" ry="5" />
        <circle className="ai-mascot-eye-shine" cx="55" cy="41.5" r="1.2" />
      </g>
      <circle className="ai-mascot-cheek" cx="34" cy="51" r="2" />
      <circle className="ai-mascot-cheek" cx="62" cy="51" r="2" />
      <path className="ai-mascot-smile" d="M43 51c3 3 7 3 10 0" />
    </svg>
  );
}
