import { useState } from "react";
import { motion } from "framer-motion";

const STROKE_PATHS = [
  "M5 20.9999C26.7762 16.2245 49.5532 11.5572 71.7979 14.6666C84.9553 16.5057 97.0392 21.8432 109.987 24.3888C116.413 25.6523 123.012 25.5143 129.042 22.6388C135.981 19.3303 142.586 15.1422 150.092 13.3333C156.799 11.7168 161.702 14.6225 167.887 16.8333C181.562 21.7212 194.975 22.6234 209.252 21.3888C224.678 20.0548 239.912 17.991 255.42 18.3055C272.027 18.6422 288.409 18.867 305 17.9999",
  "M5 24.2592C26.233 20.2879 47.7083 16.9968 69.135 13.8421C98.0469 9.5853 128.407 4.02322 158.059 5.14674C172.583 5.69708 187.686 8.66104 201.598 11.9696C207.232 13.3093 215.437 14.9471 220.137 18.3619C224.401 21.4596 220.737 25.6575 217.184 27.6168C208.309 32.5097 197.199 34.281 186.698 34.8486C183.159 35.0399 147.197 36.2657 155.105 26.5837C158.11 22.9053 162.993 20.6229 167.764 18.7924C178.386 14.7164 190.115 12.1115 201.624 10.3984C218.367 7.90626 235.528 7.06127 252.521 7.49276C258.455 7.64343 264.389 7.92791 270.295 8.41825C280.321 9.25056 296 10.8932 305 13.0242",
  "M5 29.5014C9.61174 24.4515 12.9521 17.9873 20.9532 17.5292C23.7742 17.3676 27.0987 17.7897 29.6575 19.0014C33.2644 20.7093 35.6481 24.0004 39.4178 25.5014C48.3911 29.0744 55.7503 25.7731 63.3048 21.0292C67.9902 18.0869 73.7668 16.1366 79.3721 17.8903C85.1682 19.7036 88.2173 26.2464 94.4121 27.2514C102.584 28.5771 107.023 25.5064 113.276 20.6125C119.927 15.4067 128.83 12.3333 137.249 15.0014C141.418 16.3225 143.116 18.7528 146.581 21.0014C149.621 22.9736 152.78 23.6197 156.284 24.2514C165.142 25.8479 172.315 17.5185 179.144 13.5014C184.459 10.3746 191.785 8.74853 195.868 14.5292C199.252 19.3205 205.597 22.9057 211.621 22.5014C215.553 22.2374 220.183 17.8356 222.979 15.5569C225.4 13.5845 227.457 11.1105 230.742 10.5292C232.718 10.1794 234.784 12.9691 236.164 14.0014C238.543 15.7801 240.717 18.4775 243.356 19.8903C249.488 23.1729 255.706 21.2551 261.079 18.0014C266.571 14.6754 270.439 11.5202 277.146 13.6125C280.725 14.7289 283.221 17.209 286.393 19.0014C292.321 22.3517 298.255 22.5014 305 22.5014",
  "M17.0039 32.6826C32.2307 32.8412 47.4552 32.8277 62.676 32.8118C67.3044 32.807 96.546 33.0555 104.728 32.0775C113.615 31.0152 104.516 28.3028 102.022 27.2826C89.9573 22.3465 77.3751 19.0254 65.0451 15.0552C57.8987 12.7542 37.2813 8.49399 44.2314 6.10216C50.9667 3.78422 64.2873 5.81914 70.4249 5.96641C105.866 6.81677 141.306 7.58809 176.75 8.59886C217.874 9.77162 258.906 11.0553 300 14.4892",
  "M4.99805 20.9998C65.6267 17.4649 126.268 13.845 187.208 12.8887C226.483 12.2723 265.751 13.2796 304.998 13.9998",
  "M5 29.8857C52.3147 26.9322 99.4329 21.6611 146.503 17.1765C151.753 16.6763 157.115 15.9505 162.415 15.6551C163.28 15.6069 165.074 15.4123 164.383 16.4275C161.704 20.3627 157.134 23.7551 153.95 27.4983C153.209 28.3702 148.194 33.4751 150.669 34.6605C153.638 36.0819 163.621 32.6063 165.039 32.2029C178.55 28.3608 191.49 23.5968 204.869 19.5404C231.903 11.3436 259.347 5.83254 288.793 5.12258C294.094 4.99476 299.722 4.82265 305 5.45025",
  // Graceful single-loop "くるん" swirl underline
  "M8 22 C65 26, 128 24, 165 15 C182 11, 188 5, 173 5 C156 5, 148 16, 164 25 C184 35, 238 26, 302 15",
];

interface DrawUnderlineProps {
  children: React.ReactNode;
  always?: boolean;
  className?: string;
  colorClass?: string;
  variantIndex?: number;
}

export const DrawUnderline = ({
  children,
  always = false,
  className = "",
  colorClass = "text-[#ef4a23]",
  variantIndex,
}: DrawUnderlineProps) => {
  const [hovered, setHovered] = useState(false);
  const [strokeIdx, setStrokeIdx] = useState(
    variantIndex ?? Math.floor(Math.random() * STROKE_PATHS.length)
  );

  const handleEnter = () => {
    if (!always) {
      setStrokeIdx((prev) => (prev + 1) % STROKE_PATHS.length);
      setHovered(true);
    }
  };

  const handleLeave = () => {
    if (!always) {
      setHovered(false);
    }
  };

  const isVisible = always || hovered;

  return (
    <span
      className={`relative inline-flex flex-col items-center ${className}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {children}
      <span
        className={`pointer-events-none absolute left-0 right-0 ${
          variantIndex === 6 ? "top-[92%] h-[0.72em]" : "top-[96%] h-[0.48em]"
        } ${colorClass}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 310 40"
          preserveAspectRatio="none"
          fill="none"
          className="w-full h-full overflow-visible"
        >
          <motion.path
            key={strokeIdx}
            d={STROKE_PATHS[strokeIdx]}
            stroke="currentColor"
            strokeWidth={variantIndex === 6 ? "7.5" : "10"}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: isVisible ? 1 : 0,
              opacity: isVisible ? 1 : 0,
            }}
            transition={{
              duration: always ? 0.65 : 0.42,
              delay: always ? 0.55 : 0,
              ease: [0.42, 0, 0.58, 1],
            }}
          />
        </svg>
      </span>
    </span>
  );
};

/* String/ribbon tying a graceful loop ("くるん") on scroll into view */
export const KnotUnderline = ({
  children,
  className = "",
  colorClass = "text-[#ef4a23]",
}: {
  children: React.ReactNode;
  className?: string;
  colorClass?: string;
}) => {
  return (
    <span className={`relative inline-flex flex-col items-center ${className}`}>
      {children}
      <motion.span
        initial={{ scaleX: 0.94 }}
        whileInView={{ scaleX: [0.94, 1.04, 1] }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ delay: 1.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-none absolute -left-[4%] -right-[4%] top-[86%] h-[0.95em] origin-center ${colorClass}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 320 74"
          preserveAspectRatio="none"
          fill="none"
          className="w-full h-full overflow-visible"
        >
          {/* Soft drop shadow for string depth */}
          <motion.path
            d="M8 38 C64 42, 118 46, 152 34 C178 24, 184 6, 160 6 C136 6, 134 26, 154 42 C168 53, 186 56, 194 45 C202 34, 186 22, 174 32 C164 40, 178 52, 206 46 C242 38, 276 32, 312 28"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(0 4)"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.25, delay: 0.2, ease: [0.35, 0, 0.2, 1] }}
          />
          {/* Main string tying a clear "くるん" knot loop */}
          <motion.path
            d="M8 38 C64 42, 118 46, 152 34 C178 24, 184 6, 160 6 C136 6, 134 26, 154 42 C168 53, 186 56, 194 45 C202 34, 186 22, 174 32 C164 40, 178 52, 206 46 C242 38, 276 32, 312 28"
            stroke="currentColor"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.25, delay: 0.2, ease: [0.35, 0, 0.2, 1] }}
          />
          {/* Delicate lighter sheen along the string so overlap reads clearly like a real tied cord */}
          <motion.path
            d="M8 38 C64 42, 118 46, 152 34 C178 24, 184 6, 160 6 C136 6, 134 26, 154 42 C168 53, 186 56, 194 45 C202 34, 186 22, 174 32 C164 40, 178 52, 206 46 C242 38, 276 32, 312 28"
            stroke="#ffd46e"
            strokeOpacity="0.45"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="10 14"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.25, delay: 0.25, ease: [0.35, 0, 0.2, 1] }}
          />
        </svg>
      </motion.span>
    </span>
  );
};
