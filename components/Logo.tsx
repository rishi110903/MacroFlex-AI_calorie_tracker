import React from 'react';

const Logo: React.FC = () => {
  return (
    <div className="flex items-center space-x-3">
      <svg
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-fuchsia-500"
      >
        <path
          d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z"
          fill="currentColor"
          fillOpacity="0.3"
        />
        <path
          d="M12 6C9.13 6 6.72 8.01 6.11 10.65L8.03 11.2C8.38 9.53 10.04 8.31 11.83 8.58C13.23 8.8 14.38 9.9 14.66 11.29C15.12 13.38 13.43 15.13 11.45 15.42C9.52 15.71 7.73 14.28 7.55 12.35H5.5C5.73 15.39 8.29 17.5 11.33 17.42C14.73 17.31 17.21 14.5 16.71 11.14C16.27 8.16 13.88 6 11.13 6H12Z"
          fill="url(#logo-gradient)"
        />
        <defs>
          <linearGradient
            id="logo-gradient"
            x1="5.5"
            y1="12"
            x2="16.71"
            y2="11.14"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#a855f7" />
            <stop offset="1" stopColor="#d946ef" />
          </linearGradient>
        </defs>
      </svg>
      <h1 className="text-2xl font-bold tracking-tighter text-white">
        MacroFlex
      </h1>
    </div>
  );
};

export default Logo;
