import { useEffect } from 'react';

export default function SplashScreen({ onFinish }) {

  useEffect(() => {

    const timer = setTimeout(() => {
      onFinish();
    }, 2500);

    return () => clearTimeout(timer);

  }, [onFinish]);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: `
        linear-gradient(
          135deg,
          #234d20 0%,
          #2d6a2d 35%,
          #2d9b90 100%
        )
      `,
      overflow: 'hidden',
      position: 'relative',
    }}>

      {/* Background Glow */}
      <div style={{
        position: 'absolute',
        width: 500,
        height: 500,
        borderRadius: '50%',
        background: 'rgba(255,255,255,.06)',
        filter: 'blur(80px)',
      }}/>

      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        textAlign: 'center',
        color: '#fff',
      }}>

        {/* Logo */}
        <div style={{
          width: 120,
          height: 120,
          margin: '0 auto 28px',
          borderRadius: 28,
          background: 'rgba(255,255,255,.12)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 60,
          animation: 'float 2s ease-in-out infinite',
          boxShadow: '0 10px 40px rgba(0,0,0,.2)',
        }}>
          🌾
        </div>

        {/* System Name */}
        <h1 style={{
          fontSize: 42,
          fontWeight: 800,
          marginBottom: 10,
          letterSpacing: '-0.04em',
          fontFamily: 'var(--font-d)',
        }}>
          Calbayog Farmer’s
          <br />
          Crop Log System
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: 16,
          opacity: .85,
          marginBottom: 36,
          fontFamily: 'var(--font-m)',
        }}>
          City Agriculture Office Monitoring System
        </p>

        {/* Loader */}
        <div style={{
          width: 220,
          height: 6,
          background: 'rgba(255,255,255,.15)',
          borderRadius: 999,
          overflow: 'hidden',
          margin: '0 auto',
        }}>
          <div style={{
            width: '60%',
            height: '100%',
            background: '#fff',
            borderRadius: 999,
            animation: 'loading 2s ease infinite',
          }}/>
        </div>

      </div>

      {/* Animations */}
      <style>{`
        @keyframes loading {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(400%);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>

    </div>
  );
}