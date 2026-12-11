const PALETTES = {
  ambavi: { mane: "#D9242B", maneEdge: "#F59E0B", face: "#FBE3BF", inner: "#F7C89B", cheek: "#F09A9E" },
  giorgi: { mane: "#E9A23B", maneEdge: "#C77B15", face: "#F9CE93", inner: "#F2B878", cheek: "#E88E72" },
  mariam: { mane: "#F0B45F", maneEdge: "#D9242B", face: "#FDE6C8", inner: "#F8CFA4", cheek: "#EE9DA6" },
};

/**
 * Original AMBAVI lion mascots. Pure SVG so they stay crisp at favicon size.
 * who: "ambavi" | "giorgi" | "mariam"   mood: "happy" | "cheer" | "think" | "sad" | "wink"
 */
export default function Lion({ who = "ambavi", mood = "happy", size = 96, className = "" }) {
  const p = PALETTES[who] || PALETTES.ambavi;
  const closed = mood === "cheer";
  const wink = mood === "wink";

  const maneTufts = Array.from({ length: 11 }).map((_, i) => {
    const a = (i / 11) * Math.PI * 2;
    return { cx: 60 + Math.cos(a) * 42, cy: 58 + Math.sin(a) * 42 };
  });

  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={`${who} the AMBAVI lion, ${mood}`}
    >
      {maneTufts.map((t, i) => (
        <circle key={i} cx={t.cx} cy={t.cy} r={13} fill={p.mane} />
      ))}
      <circle cx="60" cy="58" r="44" fill={p.mane} />
      <circle cx="60" cy="58" r="38" fill={p.maneEdge} opacity="0.35" />

      {/* ears */}
      <circle cx="35" cy="33" r="10" fill={p.face} />
      <circle cx="85" cy="33" r="10" fill={p.face} />
      <circle cx="35" cy="33" r="5" fill={p.inner} />
      <circle cx="85" cy="33" r="5" fill={p.inner} />

      {/* face */}
      <ellipse cx="60" cy="60" rx="33" ry="31" fill={p.face} />

      {/* brows */}
      {mood === "think" && <path d="M40 46q7-4 14-1" stroke="#18212F" strokeWidth="2.4" fill="none" strokeLinecap="round" />}
      {mood === "sad" && <path d="M40 47q7 4 14 1" stroke="#18212F" strokeWidth="2.4" fill="none" strokeLinecap="round" />}

      {/* eyes */}
      {closed || wink ? (
        <>
          <path d="M42 58q6-7 12 0" stroke="#18212F" strokeWidth="3" fill="none" strokeLinecap="round" />
          {wink ? (
            <circle cx="72" cy="58" r="5" fill="#18212F" />
          ) : (
            <path d="M66 58q6-7 12 0" stroke="#18212F" strokeWidth="3" fill="none" strokeLinecap="round" />
          )}
        </>
      ) : (
        <>
          <ellipse cx="48" cy="58" rx="4.6" ry="5.8" fill="#18212F" />
          <ellipse cx="72" cy="58" rx="4.6" ry="5.8" fill="#18212F" />
          <circle cx="49.6" cy="56" r="1.7" fill="#fff" />
          <circle cx="73.6" cy="56" r="1.7" fill="#fff" />
        </>
      )}

      {who === "mariam" && (
        <>
          <path d="M41 50l-4-4M44 49l-2-6M76 50l4-4M73 49l2-6" stroke="#18212F" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {/* cheeks */}
      <ellipse cx="38" cy="70" rx="6" ry="4" fill={p.cheek} opacity="0.55" />
      <ellipse cx="82" cy="70" rx="6" ry="4" fill={p.cheek} opacity="0.55" />

      {/* muzzle */}
      <ellipse cx="60" cy="74" rx="15" ry="11" fill="#FFF6E8" />
      <path d="M60 66l-5.5 4.5h11z" fill="#B8422F" />
      {mood === "sad" ? (
        <path d="M53 82q7-5 14 0" stroke="#18212F" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      ) : mood === "cheer" ? (
        <path d="M52 79q8 10 16 0z" fill="#B8422F" />
      ) : mood === "think" ? (
        <path d="M54 81h12" stroke="#18212F" strokeWidth="2.4" strokeLinecap="round" />
      ) : (
        <path d="M60 71v5M60 76q-6 6-11 0M60 76q6 6 11 0" stroke="#18212F" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      )}

      {who === "ambavi" && <circle cx="60" cy="20" r="5" fill="#F59E0B" />}
    </svg>
  );
}