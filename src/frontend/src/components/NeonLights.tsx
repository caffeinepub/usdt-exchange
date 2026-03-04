export default function NeonLights() {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
    >
      {/* Teal orb top-left */}
      <div
        className="absolute rounded-full animate-neon-drift"
        style={{
          width: 300,
          height: 300,
          top: "-80px",
          left: "-60px",
          background:
            "radial-gradient(circle, oklch(0.72 0.25 195 / 0.18) 0%, transparent 70%)",
          filter: "blur(40px)",
          animationDelay: "0s",
        }}
      />
      {/* Gold orb top-right */}
      <div
        className="absolute rounded-full animate-neon-drift"
        style={{
          width: 250,
          height: 250,
          top: "5%",
          right: "-40px",
          background:
            "radial-gradient(circle, oklch(0.85 0.20 85 / 0.15) 0%, transparent 70%)",
          filter: "blur(35px)",
          animationDelay: "1.5s",
        }}
      />
      {/* Pink orb bottom center */}
      <div
        className="absolute rounded-full animate-neon-drift"
        style={{
          width: 350,
          height: 200,
          bottom: "10%",
          left: "30%",
          background:
            "radial-gradient(circle, oklch(0.72 0.28 330 / 0.12) 0%, transparent 70%)",
          filter: "blur(50px)",
          animationDelay: "3s",
        }}
      />
      {/* Teal orb bottom-right */}
      <div
        className="absolute rounded-full animate-neon-drift"
        style={{
          width: 200,
          height: 200,
          bottom: "15%",
          right: "5%",
          background:
            "radial-gradient(circle, oklch(0.72 0.25 195 / 0.14) 0%, transparent 70%)",
          filter: "blur(30px)",
          animationDelay: "4.5s",
        }}
      />
      {/* Gold orb mid-center */}
      <div
        className="absolute rounded-full animate-neon-drift"
        style={{
          width: 280,
          height: 180,
          top: "40%",
          left: "40%",
          background:
            "radial-gradient(circle, oklch(0.85 0.20 85 / 0.08) 0%, transparent 70%)",
          filter: "blur(45px)",
          animationDelay: "2.5s",
        }}
      />

      {/* Neon horizontal line top */}
      <div
        className="absolute animate-neon-blink"
        style={{
          height: "1px",
          width: "40%",
          top: "22%",
          left: "10%",
          background:
            "linear-gradient(90deg, transparent, oklch(0.72 0.25 195 / 0.6), transparent)",
          boxShadow: "0 0 6px 1px oklch(0.72 0.25 195 / 0.4)",
          animationDelay: "0.5s",
        }}
      />
      {/* Neon horizontal line mid */}
      <div
        className="absolute animate-neon-blink"
        style={{
          height: "1px",
          width: "25%",
          top: "55%",
          right: "8%",
          background:
            "linear-gradient(90deg, transparent, oklch(0.85 0.20 85 / 0.6), transparent)",
          boxShadow: "0 0 6px 1px oklch(0.85 0.20 85 / 0.4)",
          animationDelay: "1.2s",
        }}
      />
      {/* Neon horizontal line bottom */}
      <div
        className="absolute animate-neon-blink"
        style={{
          height: "1px",
          width: "30%",
          bottom: "25%",
          left: "15%",
          background:
            "linear-gradient(90deg, transparent, oklch(0.72 0.28 330 / 0.5), transparent)",
          boxShadow: "0 0 6px 1px oklch(0.72 0.28 330 / 0.3)",
          animationDelay: "2.8s",
        }}
      />
      {/* Neon vertical line left */}
      <div
        className="absolute animate-neon-blink"
        style={{
          width: "1px",
          height: "30%",
          top: "35%",
          left: "5%",
          background:
            "linear-gradient(180deg, transparent, oklch(0.72 0.28 330 / 0.6), transparent)",
          boxShadow: "0 0 6px 1px oklch(0.72 0.28 330 / 0.4)",
          animationDelay: "2s",
        }}
      />
      {/* Neon vertical line right */}
      <div
        className="absolute animate-neon-blink"
        style={{
          width: "1px",
          height: "25%",
          top: "20%",
          right: "12%",
          background:
            "linear-gradient(180deg, transparent, oklch(0.72 0.25 195 / 0.5), transparent)",
          boxShadow: "0 0 6px 1px oklch(0.72 0.25 195 / 0.3)",
          animationDelay: "3.5s",
        }}
      />

      {/* Small pink orb mid-left */}
      <div
        className="absolute rounded-full animate-neon-pulse"
        style={{
          width: 12,
          height: 12,
          top: "42%",
          left: "18%",
          backgroundColor: "oklch(0.72 0.28 330)",
          boxShadow: "0 0 14px 4px oklch(0.72 0.28 330 / 0.7)",
          animationDelay: "0.8s",
        }}
      />
      {/* Small teal dot mid-right */}
      <div
        className="absolute rounded-full animate-neon-pulse"
        style={{
          width: 8,
          height: 8,
          top: "60%",
          right: "22%",
          backgroundColor: "oklch(0.72 0.25 195)",
          boxShadow: "0 0 12px 4px oklch(0.72 0.25 195 / 0.7)",
          animationDelay: "2.2s",
        }}
      />
      {/* Small gold dot top-center */}
      <div
        className="absolute rounded-full animate-neon-pulse"
        style={{
          width: 10,
          height: 10,
          top: "18%",
          left: "50%",
          backgroundColor: "oklch(0.85 0.20 85)",
          boxShadow: "0 0 12px 4px oklch(0.85 0.20 85 / 0.7)",
          animationDelay: "1s",
        }}
      />
      {/* Small pink dot bottom-left */}
      <div
        className="absolute rounded-full animate-neon-pulse"
        style={{
          width: 9,
          height: 9,
          bottom: "30%",
          left: "35%",
          backgroundColor: "oklch(0.72 0.28 330)",
          boxShadow: "0 0 12px 4px oklch(0.72 0.28 330 / 0.6)",
          animationDelay: "3.8s",
        }}
      />
      {/* Small teal dot top-right-area */}
      <div
        className="absolute rounded-full animate-neon-pulse"
        style={{
          width: 7,
          height: 7,
          top: "32%",
          right: "30%",
          backgroundColor: "oklch(0.72 0.25 195)",
          boxShadow: "0 0 10px 3px oklch(0.72 0.25 195 / 0.6)",
          animationDelay: "5s",
        }}
      />
      {/* Small gold dot bottom-right */}
      <div
        className="absolute rounded-full animate-neon-pulse"
        style={{
          width: 8,
          height: 8,
          bottom: "18%",
          right: "40%",
          backgroundColor: "oklch(0.85 0.20 85)",
          boxShadow: "0 0 10px 3px oklch(0.85 0.20 85 / 0.6)",
          animationDelay: "1.8s",
        }}
      />
    </div>
  );
}
