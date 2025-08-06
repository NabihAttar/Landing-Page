"use client";

export default function HomePage({
  bgColor = "#ffffff",
  logoSrc = "/images/logo.svg",
}) {
  return (
    <div
      className="relative min-h-screen"
      style={{ backgroundColor: bgColor }}
    >
      {/* Top-left logo */}
      <a href="/" className="absolute top-4 left-4">
        <img
          src={logoSrc}
          alt="Logo"
          className="h-14 w-auto object-contain"
        />
      </a>

      {/* Centered "Coming Soon" text */}
      <div className="flex items-center justify-center min-h-screen">
        <h1 className="text-6xl font-bold">Coming Soon</h1>
      </div>
    </div>
  );
}
