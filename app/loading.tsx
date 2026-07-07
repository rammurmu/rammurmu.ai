// app/loading.tsx — global route loading UI (Next.js App Router Suspense boundary)
// No "use client" needed — this is a server component; framer-motion not available here.

export default function Loading() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700&display=swap');

        .rl-root {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 28px;
          background: var(--bg, #0a0a0a);
        }

        /* Brand wordmark */
        .rl-wordmark {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 1.5rem;
          letter-spacing: -0.02em;
          background: linear-gradient(135deg, #f97316, #f59e0b);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          user-select: none;
          opacity: 0;
          animation: rl-fade-in 0.3s ease forwards;
        }

        /* Animated progress bar */
        .rl-bar-track {
          width: 160px;
          height: 3px;
          background: rgba(249, 115, 22, 0.15);
          border-radius: 999px;
          overflow: hidden;
          opacity: 0;
          animation: rl-fade-in 0.3s ease 0.1s forwards;
        }

        .rl-bar-fill {
          height: 100%;
          width: 40%;
          border-radius: 999px;
          background: linear-gradient(90deg, #f97316, #f59e0b);
          animation: rl-shimmer 1.2s ease-in-out infinite;
          box-shadow: 0 0 12px rgba(249, 115, 22, 0.6);
        }

        /* Dot pulse row */
        .rl-dots {
          display: flex;
          gap: 6px;
          opacity: 0;
          animation: rl-fade-in 0.3s ease 0.2s forwards;
        }

        .rl-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #f97316;
          animation: rl-pulse 1.2s ease-in-out infinite;
        }

        .rl-dot:nth-child(2) { animation-delay: 0.2s; }
        .rl-dot:nth-child(3) { animation-delay: 0.4s; }

        @keyframes rl-fade-in {
          to { opacity: 1; }
        }

        @keyframes rl-shimmer {
          0%   { transform: translateX(-100%); }
          60%  { transform: translateX(300%); }
          100% { transform: translateX(300%); }
        }

        @keyframes rl-pulse {
          0%, 100% { opacity: 0.25; transform: scale(0.8); }
          50%       { opacity: 1;    transform: scale(1.15); }
        }

        /* Ambient glow — decorative only */
        .rl-glow {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(80px);
        }

        .rl-glow-a {
          width: 360px;
          height: 360px;
          top: -80px;
          right: -80px;
          background: rgba(249, 115, 22, 0.12);
          animation: rl-drift-a 10s ease-in-out infinite;
        }

        .rl-glow-b {
          width: 300px;
          height: 300px;
          bottom: -60px;
          left: -60px;
          background: rgba(245, 158, 11, 0.09);
          animation: rl-drift-b 13s ease-in-out infinite;
        }

        @keyframes rl-drift-a {
          0%, 100% { transform: translate(0, 0); }
          50%       { transform: translate(-20px, 16px); }
        }

        @keyframes rl-drift-b {
          0%, 100% { transform: translate(0, 0); }
          50%       { transform: translate(16px, -20px); }
        }
      `}</style>

      <div className="rl-root" role="status" aria-label="Loading">
        {/* Ambient glows */}
        <div className="rl-glow rl-glow-a" aria-hidden="true" />
        <div className="rl-glow rl-glow-b" aria-hidden="true" />

        {/* Wordmark */}
        <span className="rl-wordmark" aria-hidden="true">Ram Murmu</span>

        {/* Progress bar */}
        <div className="rl-bar-track" aria-hidden="true">
          <div className="rl-bar-fill" />
        </div>

        {/* Dot pulse */}
        <div className="rl-dots" aria-hidden="true">
          <div className="rl-dot" />
          <div className="rl-dot" />
          <div className="rl-dot" />
        </div>

        {/* Visually-hidden accessible label */}
        <span style={{ position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: 0 }}>
          Loading Ram Murmu…
        </span>
      </div>
    </>
  )
}
