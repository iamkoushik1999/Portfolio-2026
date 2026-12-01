// Shared visual building block for the generated icon routes
// (app/icon.jsx, app/apple-icon.jsx, app/icon-192, app/icon-512). Rendered
// through next/og's ImageResponse, so only a small subset of CSS (flexbox,
// no external assets) is supported.

const LILAC = "#dbc3ff"; // matches --tint-lilac in styles/vars.css
const INK = "#0b0b0b";

export const brandMark = ({ size, withDot = true }) => (
  <div
    style={{
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: LILAC,
      position: "relative",
    }}
  >
    <span
      style={{
        fontSize: size * 0.66,
        fontWeight: 700,
        color: INK,
        fontFamily: "sans-serif",
        lineHeight: 1,
        letterSpacing: "-0.05em",
      }}
    >
      K
    </span>
    {withDot ? (
      <div
        style={{
          position: "absolute",
          width: size * 0.13,
          height: size * 0.13,
          borderRadius: "50%",
          background: INK,
          right: size * 0.1,
          bottom: size * 0.24,
          display: "flex",
        }}
      />
    ) : null}
  </div>
);
