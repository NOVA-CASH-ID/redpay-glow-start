
import { useEffect } from "react";

export default function Snowfall() {
  useEffect(() => {
    const style = document.createElement("style");

    style.id = "redpay-snowfall-style";
    style.textContent = `
      .redpay-snowfall {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        pointer-events: none;
        z-index: 9999;
      }

      .redpay-snowflake {
        position: absolute;
        top: -20px;
        color: white;
        opacity: 0.8;
        user-select: none;
        animation: redpay-snow-fall linear infinite;
        text-shadow: 0 0 5px rgba(255,255,255,.5);
      }

      @keyframes redpay-snow-fall {
        0% {
          transform: translate3d(0, -10px, 0) rotate(0deg);
        }
        100% {
          transform: translate3d(40px, 110vh, 0) rotate(360deg);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .redpay-snowflake {
          animation: none;
          display: none;
        }
      }
    `;

    document.head.appendChild(style);

    const container = document.createElement("div");
    container.className = "redpay-snowfall";
    container.setAttribute("aria-hidden", "true");

    for (let i = 0; i < 55; i++) {
      const snowflake = document.createElement("span");

      snowflake.className = "redpay-snowflake";
      snowflake.textContent = "❄";

      snowflake.style.left = `${Math.random() * 100}%`;
      snowflake.style.fontSize = `${8 + Math.random() * 12}px`;
      snowflake.style.opacity = `${0.3 + Math.random() * 0.6}`;
      snowflake.style.animationDuration = `${6 + Math.random() * 12}s`;
      snowflake.style.animationDelay = `${Math.random() * -15}s`;

      container.appendChild(snowflake);
    }

    document.body.appendChild(container);

    return () => {
      container.remove();
      style.remove();
    };
  }, []);

  return null;
}
