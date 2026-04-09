interface TradingVisualProps {
  type: string;
  caption: string;
}

const visuals: Record<string, JSX.Element> = {
  "candlestick-basics": (
    <svg viewBox="0 0 480 200" className="w-full" style={{ maxHeight: 200 }}>
      <rect width="480" height="200" fill="#f8f8f8" rx="8" />
      {/* Grid lines */}
      {[40, 80, 120, 160].map(y => (
        <line key={y} x1="10" y1={y} x2="470" y2={y} stroke="#e5e5e5" strokeWidth="1" />
      ))}
      {/* Bullish candle */}
      <line x1="90" y1="35" x2="90" y2="170" stroke="#111" strokeWidth="2" />
      <rect x="74" y="65" width="32" height="80" fill="#111" rx="2" />
      <text x="90" y="190" textAnchor="middle" fontSize="11" fill="#555">Bearish</text>
      {/* Bearish candle */}
      <line x1="170" y1="30" x2="170" y2="175" stroke="#111" strokeWidth="2" />
      <rect x="154" y="55" width="32" height="90" fill="#fff" stroke="#111" strokeWidth="2" rx="2" />
      <text x="170" y="190" textAnchor="middle" fontSize="11" fill="#555">Bullish</text>
      {/* Labels */}
      <text x="280" y="55" fontSize="11" fill="#555">← High (Upper Wick)</text>
      <text x="280" y="90" fontSize="11" fill="#555">← Open / Close (Body)</text>
      <text x="280" y="165" fontSize="11" fill="#555">← Low (Lower Wick)</text>
      <line x1="266" y1="53" x2="100" y2="42" stroke="#aaa" strokeWidth="1" strokeDasharray="4,3" />
      <line x1="266" y1="88" x2="100" y2="105" stroke="#aaa" strokeWidth="1" strokeDasharray="4,3" />
      <line x1="266" y1="163" x2="100" y2="163" stroke="#aaa" strokeWidth="1" strokeDasharray="4,3" />
    </svg>
  ),

  "support-resistance": (
    <svg viewBox="0 0 480 200" className="w-full" style={{ maxHeight: 200 }}>
      <rect width="480" height="200" fill="#f8f8f8" rx="8" />
      {/* Resistance line */}
      <line x1="20" y1="55" x2="460" y2="55" stroke="#111" strokeWidth="1.5" strokeDasharray="6,4" />
      <text x="465" y="59" fontSize="10" fill="#111" fontWeight="600">R</text>
      {/* Support line */}
      <line x1="20" y1="155" x2="460" y2="155" stroke="#111" strokeWidth="1.5" strokeDasharray="6,4" />
      <text x="465" y="159" fontSize="10" fill="#111" fontWeight="600">S</text>
      {/* Price path bouncing between S and R */}
      <polyline points="30,150 70,110 100,140 140,70 165,130 200,60 225,120 260,155 295,100 330,155 365,80 400,60 430,90" fill="none" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Bounce arrows */}
      <text x="22" y="48" fontSize="10" fill="#555">Resistance — price rejected</text>
      <text x="22" y="172" fontSize="10" fill="#555">Support — price bounced</text>
    </svg>
  ),

  "moving-average": (
    <svg viewBox="0 0 480 200" className="w-full" style={{ maxHeight: 200 }}>
      <rect width="480" height="200" fill="#f8f8f8" rx="8" />
      {[50, 100, 150].map(y => (
        <line key={y} x1="20" y1={y} x2="460" y2={y} stroke="#e5e5e5" strokeWidth="1" />
      ))}
      {/* Raw price (jagged) */}
      <polyline
        points="30,140 60,110 80,130 110,90 130,115 155,80 180,100 205,70 225,95 250,65 275,85 300,55 325,70 350,50 375,65 400,45 425,60 450,40"
        fill="none" stroke="#bbb" strokeWidth="1.5" strokeLinejoin="round"
      />
      {/* Moving average (smooth) */}
      <polyline
        points="30,135 80,115 130,98 180,85 230,75 280,66 330,58 380,52 430,46"
        fill="none" stroke="#111" strokeWidth="2.5" strokeLinejoin="round"
      />
      <text x="60" y="175" fontSize="10" fill="#999">Price (noisy)</text>
      <rect x="50" y="168" width="12" height="3" fill="#bbb" />
      <text x="200" y="175" fontSize="10" fill="#111" fontWeight="600">Moving Average (smooth)</text>
      <rect x="188" y="168" width="12" height="3" fill="#111" />
    </svg>
  ),

  "golden-cross": (
    <svg viewBox="0 0 480 200" className="w-full" style={{ maxHeight: 200 }}>
      <rect width="480" height="200" fill="#f8f8f8" rx="8" />
      {/* 50 MA crossing above 200 MA */}
      <polyline points="30,160 120,140 200,90 300,50 400,35 460,30" fill="none" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
      <polyline points="30,130 120,120 200,115 300,105 400,95 460,88" fill="none" stroke="#888" strokeWidth="2" strokeLinejoin="round" strokeDasharray="6,3" />
      {/* Cross point */}
      <circle cx="178" cy="105" r="6" fill="none" stroke="#111" strokeWidth="2" />
      <text x="185" y="98" fontSize="10" fill="#111" fontWeight="700">Golden Cross ✓</text>
      <text x="30" y="180" fontSize="10" fill="#111">50 MA</text>
      <rect x="18" y="174" width="12" height="3" fill="#111" />
      <text x="90" y="180" fontSize="10" fill="#888">200 MA</text>
      <rect x="78" y="174" width="12" height="3" fill="#888" />
    </svg>
  ),

  "rsi-chart": (
    <svg viewBox="0 0 480 200" className="w-full" style={{ maxHeight: 200 }}>
      <rect width="480" height="200" fill="#f8f8f8" rx="8" />
      {/* Scale lines */}
      <line x1="40" y1="30" x2="460" y2="30" stroke="#ddd" strokeWidth="1" strokeDasharray="4,3" />
      <line x1="40" y1="100" x2="460" y2="100" stroke="#ccc" strokeWidth="1" strokeDasharray="4,3" />
      <line x1="40" y1="170" x2="460" y2="170" stroke="#ddd" strokeWidth="1" strokeDasharray="4,3" />
      <text x="8" y="34" fontSize="9" fill="#111" fontWeight="700">70</text>
      <text x="8" y="104" fontSize="9" fill="#555">50</text>
      <text x="8" y="174" fontSize="9" fill="#111" fontWeight="700">30</text>
      {/* RSI line */}
      <polyline
        points="50,60 90,45 130,30 160,35 200,80 240,100 280,140 320,170 355,165 390,120 425,80 455,55"
        fill="none" stroke="#111" strokeWidth="2.5" strokeLinejoin="round"
      />
      {/* Overbought zone */}
      <rect x="40" y="15" width="420" height="20" fill="#111" fillOpacity="0.06" />
      <text x="380" y="26" fontSize="9" fill="#555">Overbought</text>
      {/* Oversold zone */}
      <rect x="40" y="170" width="420" height="18" fill="#111" fillOpacity="0.06" />
      <text x="388" y="182" fontSize="9" fill="#555">Oversold</text>
    </svg>
  ),

  "rsi-divergence": (
    <svg viewBox="0 0 480 200" className="w-full" style={{ maxHeight: 200 }}>
      <rect width="480" height="200" fill="#f8f8f8" rx="8" />
      {/* Price - higher highs */}
      <text x="20" y="18" fontSize="10" fill="#111" fontWeight="700">Price</text>
      <polyline points="30,90 80,70 130,80 180,55 230,65 280,40" fill="none" stroke="#111" strokeWidth="2" strokeLinejoin="round" />
      <text x="285" y="44" fontSize="9" fill="#555">Higher High</text>
      <line x1="80" y1="70" x2="280" y2="40" stroke="#ccc" strokeWidth="1" strokeDasharray="4,3" />
      {/* RSI - lower highs (divergence) */}
      <text x="20" y="115" fontSize="10" fill="#555" fontWeight="700">RSI</text>
      <line x1="30" y1="125" x2="460" y2="125" stroke="#e5e5e5" strokeWidth="1" />
      <polyline points="30,140 80,125 130,148 180,145 230,160 280,162" fill="none" stroke="#888" strokeWidth="2" strokeLinejoin="round" strokeDasharray="5,3" />
      <text x="285" y="165" fontSize="9" fill="#555">Lower High</text>
      <line x1="80" y1="125" x2="280" y2="162" stroke="#ccc" strokeWidth="1" strokeDasharray="4,3" />
      <text x="30" y="190" fontSize="9" fill="#111" fontWeight="600">⚠ Bearish Divergence — momentum weakening as price rises</text>
    </svg>
  ),

  "macd-chart": (
    <svg viewBox="0 0 480 200" className="w-full" style={{ maxHeight: 200 }}>
      <rect width="480" height="200" fill="#f8f8f8" rx="8" />
      <line x1="30" y1="100" x2="460" y2="100" stroke="#ccc" strokeWidth="1" />
      {/* Histogram bars */}
      {[
        [60, -30],[90,-45],[120,-35],[150,-15],[180,10],[210,25],[240,35],[270,28],[300,15],[330,-5],[360,-20],[390,-30],[420,-25],[450,-10]
      ].map(([x, h], i) => (
        <rect key={i} x={x - 10} y={h < 0 ? 100 : 100 - h} width="20" height={Math.abs(h)} fill={h > 0 ? "#111" : "#bbb"} />
      ))}
      {/* MACD line */}
      <polyline points="50,130 90,142 130,135 170,110 210,85 250,72 290,80 330,100 370,118 410,125 450,115" fill="none" stroke="#111" strokeWidth="2" strokeLinejoin="round" />
      {/* Signal line */}
      <polyline points="50,128 90,138 130,132 170,112 210,90 250,78 290,84 330,102 370,115 410,122 450,113" fill="none" stroke="#777" strokeWidth="1.5" strokeLinejoin="round" strokeDasharray="5,3" />
      <text x="30" y="190" fontSize="9" fill="#111">MACD line</text>
      <text x="130" y="190" fontSize="9" fill="#777">— Signal line</text>
      <text x="240" y="190" fontSize="9" fill="#111">■ Histogram</text>
    </svg>
  ),

  "bollinger-bands": (
    <svg viewBox="0 0 480 200" className="w-full" style={{ maxHeight: 200 }}>
      <rect width="480" height="200" fill="#f8f8f8" rx="8" />
      {/* Upper band */}
      <polyline points="30,40 90,35 150,30 210,35 270,25 330,30 390,28 450,32" fill="none" stroke="#aaa" strokeWidth="1.5" strokeLinejoin="round" strokeDasharray="5,3" />
      {/* Lower band */}
      <polyline points="30,160 90,155 150,165 210,158 270,168 330,162 390,158 450,162" fill="none" stroke="#aaa" strokeWidth="1.5" strokeLinejoin="round" strokeDasharray="5,3" />
      {/* Middle SMA */}
      <polyline points="30,100 90,95 150,98 210,96 270,96 330,96 390,93 450,97" fill="none" stroke="#555" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Price */}
      <polyline points="30,100 60,70 90,40 120,75 150,100 180,130 210,165 240,140 270,110 300,80 330,45 360,70 390,95 420,115 450,90" fill="none" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
      <text x="30" y="190" fontSize="9" fill="#111">Price</text>
      <text x="90" y="190" fontSize="9" fill="#555">— 20 SMA</text>
      <text x="180" y="190" fontSize="9" fill="#aaa">- - Bands (±2σ)</text>
    </svg>
  ),

  "bollinger-squeeze": (
    <svg viewBox="0 0 480 200" className="w-full" style={{ maxHeight: 200 }}>
      <rect width="480" height="200" fill="#f8f8f8" rx="8" />
      {/* Squeeze zone label */}
      <rect x="150" y="10" width="120" height="180" fill="#111" fillOpacity="0.04" rx="4" />
      <text x="168" y="22" fontSize="9" fill="#555" fontWeight="700">SQUEEZE</text>
      {/* Upper band — converging then exploding */}
      <polyline points="30,50 90,65 150,80 210,87 270,82 330,50 390,25 450,15" fill="none" stroke="#aaa" strokeWidth="1.5" strokeDasharray="5,3" strokeLinejoin="round" />
      {/* Lower band */}
      <polyline points="30,150 90,135 150,120 210,113 270,118 330,148 390,172 450,182" fill="none" stroke="#aaa" strokeWidth="1.5" strokeDasharray="5,3" strokeLinejoin="round" />
      {/* Price */}
      <polyline points="30,100 90,100 150,100 210,98 270,100 330,85 390,55 450,30" fill="none" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
      <text x="30" y="190" fontSize="9" fill="#555">Bands squeeze → compression → breakout!</text>
    </svg>
  ),

  "fibonacci-levels": (
    <svg viewBox="0 0 480 200" className="w-full" style={{ maxHeight: 200 }}>
      <rect width="480" height="200" fill="#f8f8f8" rx="8" />
      {/* Fib levels */}
      {[
        [20, "0%"],
        [63, "23.6%"],
        [93, "38.2%"],
        [110, "50%"],
        [130, "61.8% ← Golden Ratio"],
        [158, "78.6%"],
        [185, "100%"],
      ].map(([y, label], i) => (
        <g key={i}>
          <line x1="80" y1={y as number} x2="380" y2={y as number} stroke={label === "61.8% ← Golden Ratio" ? "#111" : "#bbb"} strokeWidth={label === "61.8% ← Golden Ratio" ? 2 : 1} strokeDasharray="5,3" />
          <text x="385" y={(y as number) + 4} fontSize="9" fill={label === "61.8% ← Golden Ratio" ? "#111" : "#888"} fontWeight={label === "61.8% ← Golden Ratio" ? "700" : "400"}>{label as string}</text>
        </g>
      ))}
      {/* Price retracement arrow */}
      <polyline points="85,185 85,25" fill="none" stroke="#111" strokeWidth="2" markerEnd="url(#arr)" />
      <polyline points="200,25 200,130" fill="none" stroke="#555" strokeWidth="2" strokeDasharray="4,3" />
      <circle cx="200" cy="130" r="5" fill="#111" />
      <text x="205" y="127" fontSize="9" fill="#111" fontWeight="600">Bounce here</text>
    </svg>
  ),

  "volume-trend": (
    <svg viewBox="0 0 480 200" className="w-full" style={{ maxHeight: 200 }}>
      <rect width="480" height="200" fill="#f8f8f8" rx="8" />
      {/* Price line */}
      <polyline points="30,160 75,140 120,125 165,105 210,90 255,75 300,60 345,48 390,38 435,28" fill="none" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Volume bars */}
      {[
        [52, 60, true],
        [97, 40, false],
        [142, 75, true],
        [187, 30, false],
        [232, 80, true],
        [277, 25, false],
        [322, 90, true],
        [367, 20, false],
        [412, 95, true],
      ].map(([x, h, isUp], i) => (
        <rect key={i} x={(x as number) - 14} y={200 - (h as number)} width="28" height={h as number} fill={isUp ? "#111" : "#ddd"} rx="2" />
      ))}
      <text x="30" y="20" fontSize="10" fill="#111" fontWeight="700">Uptrend: High volume on up-days ■, low volume on pullbacks □</text>
    </svg>
  ),

  "pin-bar": (
    <svg viewBox="0 0 480 200" className="w-full" style={{ maxHeight: 200 }}>
      <rect width="480" height="200" fill="#f8f8f8" rx="8" />
      {/* Support line */}
      <line x1="20" y1="155" x2="460" y2="155" stroke="#111" strokeWidth="1.5" strokeDasharray="6,4" />
      <text x="355" y="170" fontSize="10" fill="#111" fontWeight="600">Support</text>
      {/* Regular candles */}
      {[50, 90, 130].map((x, i) => (
        <g key={i}>
          <line x1={x} y1={80 + i * 5} x2={x} y2={140 + i * 2} stroke="#111" strokeWidth="2" />
          <rect x={x - 12} y={95 + i * 4} width="24" height={30} fill="#111" rx="2" />
        </g>
      ))}
      {/* Pin bar at support */}
      <line x1="220" y1="80" x2="220" y2="153" stroke="#111" strokeWidth="2" />
      <rect x="208" y="138" width="24" height="12" fill="#fff" stroke="#111" strokeWidth="2" rx="2" />
      <text x="235" y="100" fontSize="10" fill="#111" fontWeight="700">Pin Bar</text>
      <text x="235" y="114" fontSize="9" fill="#555">Long wick rejected</text>
      <text x="235" y="127" fontSize="9" fill="#555">at support → bullish</text>
      {/* Bounce arrow */}
      <polyline points="220,153 280,110 340,80 400,55" fill="none" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  ),

  "inside-bar": (
    <svg viewBox="0 0 480 200" className="w-full" style={{ maxHeight: 200 }}>
      <rect width="480" height="200" fill="#f8f8f8" rx="8" />
      {/* Mother bar */}
      <line x1="180" y1="50" x2="180" y2="170" stroke="#111" strokeWidth="2" />
      <rect x="162" y="75" width="36" height="70" fill="#111" rx="2" />
      <text x="138" y="40" fontSize="10" fill="#555">Mother Bar</text>
      {/* Inside bar */}
      <line x1="240" y1="80" x2="240" y2="150" stroke="#111" strokeWidth="2" />
      <rect x="224" y="95" width="32" height="40" fill="#fff" stroke="#111" strokeWidth="2" rx="2" />
      <text x="220" y="40" fontSize="10" fill="#555">Inside Bar</text>
      <text x="218" y="52" fontSize="9" fill="#555">(contained)</text>
      {/* Bracket showing containment */}
      <line x1="200" y1="75" x2="270" y2="75" stroke="#aaa" strokeWidth="1" strokeDasharray="3,2" />
      <line x1="200" y1="145" x2="270" y2="145" stroke="#aaa" strokeWidth="1" strokeDasharray="3,2" />
      {/* Breakout */}
      <polyline points="256,115 320,90 380,55 440,35" fill="none" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
      <text x="295" y="50" fontSize="10" fill="#111" fontWeight="700">Breakout →</text>
    </svg>
  ),

  "trend-structure": (
    <svg viewBox="0 0 480 200" className="w-full" style={{ maxHeight: 200 }}>
      <rect width="480" height="200" fill="#f8f8f8" rx="8" />
      {/* Uptrend structure */}
      <polyline points="30,170 90,130 140,150 200,100 250,120 310,65 360,85 420,40" fill="none" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
      {/* HH labels */}
      {[[200, 95], [310, 60], [420, 35]].map(([x, y], i) => (
        <text key={i} x={x - 12} y={y} fontSize="9" fill="#111" fontWeight="700">HH</text>
      ))}
      {/* HL labels */}
      {[[140, 165], [250, 135]].map(([x, y], i) => (
        <text key={i} x={x - 10} y={y} fontSize="9" fill="#555" fontWeight="700">HL</text>
      ))}
      <text x="30" y="20" fontSize="10" fill="#111" fontWeight="700">Uptrend = Higher Highs (HH) + Higher Lows (HL)</text>
    </svg>
  ),

  "risk-reward": (
    <svg viewBox="0 0 480 200" className="w-full" style={{ maxHeight: 200 }}>
      <rect width="480" height="200" fill="#f8f8f8" rx="8" />
      {/* Entry line */}
      <line x1="80" y1="110" x2="400" y2="110" stroke="#555" strokeWidth="1.5" strokeDasharray="5,3" />
      <text x="20" y="114" fontSize="9" fill="#555" fontWeight="600">Entry</text>
      {/* Stop loss */}
      <line x1="80" y1="148" x2="400" y2="148" stroke="#999" strokeWidth="1.5" strokeDasharray="5,3" />
      <text x="20" y="152" fontSize="9" fill="#999">Stop</text>
      {/* Target */}
      <line x1="80" y1="34" x2="400" y2="34" stroke="#111" strokeWidth="1.5" strokeDasharray="5,3" />
      <text x="20" y="38" fontSize="9" fill="#111" fontWeight="600">Target</text>
      {/* Risk bracket */}
      <rect x="200" y="110" width="30" height="38" fill="#ddd" fillOpacity="0.7" />
      <text x="233" y="132" fontSize="9" fill="#888">Risk: 1R</text>
      {/* Reward bracket */}
      <rect x="200" y="34" width="30" height="76" fill="#111" fillOpacity="0.12" />
      <text x="233" y="75" fontSize="9" fill="#111" fontWeight="700">Reward: 2R</text>
      <text x="30" y="190" fontSize="10" fill="#111" fontWeight="600">1:2 Risk-to-Reward — risk $1 to make $2</text>
    </svg>
  ),

  "market-structure-break": (
    <svg viewBox="0 0 480 200" className="w-full" style={{ maxHeight: 200 }}>
      <rect width="480" height="200" fill="#f8f8f8" rx="8" />
      <text x="20" y="18" fontSize="10" fill="#111" fontWeight="700">Trend Reversal — Structure Break</text>
      <polyline points="30,170 80,140 120,155 165,110 205,125 245,80" fill="none" stroke="#111" strokeWidth="2" strokeLinejoin="round" />
      <polyline points="245,80 275,95 310,88" fill="none" stroke="#888" strokeWidth="2" strokeLinejoin="round" />
      <polyline points="310,88 340,120 370,105 400,145 430,130 460,165" fill="none" stroke="#555" strokeWidth="2" strokeLinejoin="round" strokeDasharray="6,3" />
      <line x1="205" y1="125" x2="400" y2="125" stroke="#bbb" strokeWidth="1" strokeDasharray="4,3" />
      <circle cx="340" cy="125" r="5" fill="#111" />
      <text x="345" y="122" fontSize="9" fill="#111" fontWeight="700">Structure Break ↓</text>
    </svg>
  ),

  "combine-overview": (
    <svg viewBox="0 0 480 210" className="w-full" style={{ maxHeight: 210 }}>
      <rect width="480" height="210" fill="#0d0d0d" rx="8" />
      <text x="20" y="22" fontSize="11" fill="#D4A017" fontWeight="700">COMBINE STRUCTURE</text>
      {/* Three boxes */}
      {/* Evaluation */}
      <rect x="20" y="35" width="130" height="60" fill="#1a1a1a" rx="6" stroke="#D4A017" strokeWidth="1" />
      <text x="85" y="60" textAnchor="middle" fontSize="10" fill="#D4A017" fontWeight="700">EVALUATION</text>
      <text x="85" y="75" textAnchor="middle" fontSize="8" fill="#888">Reach profit target</text>
      <text x="85" y="88" textAnchor="middle" fontSize="8" fill="#888">Follow DLL + MLL rules</text>
      {/* Arrow */}
      <line x1="150" y1="65" x2="175" y2="65" stroke="#D4A017" strokeWidth="1.5" />
      <polygon points="175,61 185,65 175,69" fill="#D4A017" />
      {/* Verification */}
      <rect x="185" y="35" width="130" height="60" fill="#1a1a1a" rx="6" stroke="#888" strokeWidth="1" />
      <text x="250" y="60" textAnchor="middle" fontSize="10" fill="#ccc" fontWeight="700">REVIEW</text>
      <text x="250" y="75" textAnchor="middle" fontSize="8" fill="#888">Firm reviews</text>
      <text x="250" y="88" textAnchor="middle" fontSize="8" fill="#888">your trade history</text>
      {/* Arrow */}
      <line x1="315" y1="65" x2="340" y2="65" stroke="#888" strokeWidth="1.5" />
      <polygon points="340,61 350,65 340,69" fill="#888" />
      {/* Funded */}
      <rect x="350" y="35" width="110" height="60" fill="#1a1a1a" rx="6" stroke="#666" strokeWidth="1" />
      <text x="405" y="60" textAnchor="middle" fontSize="10" fill="#888" fontWeight="700">FUNDED</text>
      <text x="405" y="75" textAnchor="middle" fontSize="8" fill="#666">Trade firm capital</text>
      <text x="405" y="88" textAnchor="middle" fontSize="8" fill="#666">Keep 80-90% profits</text>
      {/* Rules row */}
      <text x="20" y="118" fontSize="9" fill="#666" fontWeight="700">KEY RULES:</text>
      {[
        { x: 20, label: "Profit Target", val: "+$3,000" },
        { x: 145, label: "Daily Loss (DLL)", val: "-$1,000" },
        { x: 290, label: "Max Loss (MLL)", val: "-$2,500" },
      ].map(({ x, label, val }) => (
        <g key={label}>
          <rect x={x} y="125" width="115" height="40" fill="#1a1a1a" rx="5" stroke="#2a2a2a" strokeWidth="1" />
          <text x={x + 57} y="140" textAnchor="middle" fontSize="8" fill="#666">{label}</text>
          <text x={x + 57} y="156" textAnchor="middle" fontSize="11" fill="#D4A017" fontWeight="700">{val}</text>
        </g>
      ))}
      <text x="20" y="200" fontSize="9" fill="#555">All rules must be satisfied simultaneously to pass.</text>
    </svg>
  ),

  "dll-mll": (
    <svg viewBox="0 0 480 210" className="w-full" style={{ maxHeight: 210 }}>
      <rect width="480" height="210" fill="#0d0d0d" rx="8" />
      <text x="20" y="22" fontSize="11" fill="#D4A017" fontWeight="700">DLL vs MLL — Two Separate Rules</text>
      {/* Day axis */}
      <line x1="40" y1="175" x2="460" y2="175" stroke="#333" strokeWidth="1" />
      {/* Account value axis */}
      <line x1="40" y1="30" x2="40" y2="175" stroke="#333" strokeWidth="1" />
      {/* Starting balance label */}
      <line x1="40" y1="100" x2="460" y2="100" stroke="#555" strokeWidth="1" strokeDasharray="4,3" />
      <text x="10" y="103" fontSize="8" fill="#888" textAnchor="middle">Start</text>
      <text x="10" y="112" fontSize="7" fill="#555" textAnchor="middle">$50k</text>
      {/* MLL line */}
      <line x1="40" y1="148" x2="460" y2="148" stroke="#D4A017" strokeWidth="1.5" strokeDasharray="6,3" />
      <text x="463" y="151" fontSize="8" fill="#D4A017" fontWeight="700">MLL</text>
      <text x="463" y="161" fontSize="7" fill="#D4A017">$47.5k</text>
      {/* DLL bar for day 1 */}
      <rect x="70" y="100" width="40" height="38" fill="#1a1a1a" stroke="#444" strokeWidth="1" rx="3" />
      <text x="90" y="92" textAnchor="middle" fontSize="7" fill="#666">Day 1</text>
      <text x="90" y="126" textAnchor="middle" fontSize="7" fill="#888">DLL</text>
      <text x="90" y="135" textAnchor="middle" fontSize="7" fill="#D4A017">-$800</text>
      {/* DLL bar for day 2 */}
      <rect x="140" y="100" width="40" height="25" fill="#1a1a1a" stroke="#444" strokeWidth="1" rx="3" />
      <text x="160" y="92" textAnchor="middle" fontSize="7" fill="#666">Day 2</text>
      <text x="160" y="121" textAnchor="middle" fontSize="7" fill="#D4A017">-$600</text>
      {/* DLL bar for day 3 */}
      <rect x="210" y="100" width="40" height="44" fill="#2a1a00" stroke="#D4A017" strokeWidth="1.5" rx="3" />
      <text x="230" y="92" textAnchor="middle" fontSize="7" fill="#D4A017" fontWeight="700">Day 3</text>
      <text x="230" y="130" textAnchor="middle" fontSize="8" fill="#D4A017" fontWeight="700">MLL!</text>
      {/* Win day */}
      <rect x="280" y="65" width="40" height="35" fill="#1a1a1a" stroke="#555" strokeWidth="1" rx="3" />
      <text x="300" y="58" textAnchor="middle" fontSize="7" fill="#666">Day 4</text>
      <text x="300" y="88" textAnchor="middle" fontSize="7" fill="#888">+$900</text>
      {/* Legend */}
      <line x1="340" y1="50" x2="360" y2="50" stroke="#D4A017" strokeWidth="1.5" strokeDasharray="5,3" />
      <text x="365" y="54" fontSize="8" fill="#D4A017">MLL = permanent floor</text>
      <text x="340" y="70" fontSize="8" fill="#888">DLL = daily, resets each morning</text>
      <text x="20" y="200" fontSize="8" fill="#555">Cumulative losses (Days 1-3): $1,400 of $2,500 MLL used.</text>
    </svg>
  ),

  "trailing-drawdown": (
    <svg viewBox="0 0 480 210" className="w-full" style={{ maxHeight: 210 }}>
      <rect width="480" height="210" fill="#0d0d0d" rx="8" />
      <text x="20" y="22" fontSize="11" fill="#D4A017" fontWeight="700">Trailing Drawdown — Floor Moves Up With You</text>
      {/* Axes */}
      <line x1="40" y1="170" x2="460" y2="170" stroke="#333" strokeWidth="1" />
      <line x1="40" y1="30" x2="40" y2="170" stroke="#333" strokeWidth="1" />
      {/* Price line */}
      <polyline points="40,140 100,110 160,90 220,70 260,80 300,95 340,130 380,145 420,160" fill="none" stroke="#D4A017" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Trailing floor line — moves up, never down */}
      <polyline points="40,160 100,130 160,110 220,90 260,90 300,90 340,90 380,90 420,90" fill="none" stroke="#888" strokeWidth="1.5" strokeLinejoin="round" strokeDasharray="5,3" />
      {/* Labels */}
      <text x="425" y="163" fontSize="8" fill="#D4A017" fontWeight="700">Price</text>
      <text x="425" y="93" fontSize="8" fill="#888">Floor</text>
      {/* Annotations */}
      <line x1="220" y1="70" x2="220" y2="30" stroke="#666" strokeWidth="1" strokeDasharray="3,2" />
      <text x="222" y="28" fontSize="8" fill="#D4A017">Peak: $55k</text>
      <text x="222" y="38" fontSize="7" fill="#888">Floor → $53k</text>
      {/* Danger zone */}
      <rect x="320" y="90" width="100" height="75" fill="#D4A017" fillOpacity="0.04" stroke="#D4A017" strokeWidth="0.5" strokeDasharray="3,3" />
      <text x="370" y="105" textAnchor="middle" fontSize="7" fill="#D4A017">Danger Zone</text>
      <text x="370" y="115" textAnchor="middle" fontSize="6" fill="#888">Floor at $53k</text>
      <text x="370" y="125" textAnchor="middle" fontSize="6" fill="#888">Getting close</text>
      {/* Bottom labels */}
      <text x="20" y="200" fontSize="8" fill="#555">The floor only moves UP as you profit — never back down. Lock in cushion early.</text>
    </svg>
  ),

  "contract-sizing": (
    <svg viewBox="0 0 480 210" className="w-full" style={{ maxHeight: 210 }}>
      <rect width="480" height="210" fill="#0d0d0d" rx="8" />
      <text x="20" y="22" fontSize="11" fill="#D4A017" fontWeight="700">Contract Sizing — ES vs MES</text>
      {/* ES Box */}
      <rect x="20" y="35" width="200" height="120" fill="#1a1a1a" rx="8" stroke="#555" strokeWidth="1" />
      <text x="120" y="58" textAnchor="middle" fontSize="14" fill="#ccc" fontWeight="800">ES</text>
      <text x="120" y="72" textAnchor="middle" fontSize="9" fill="#888">E-mini S&amp;P 500</text>
      <line x1="35" y1="82" x2="205" y2="82" stroke="#333" strokeWidth="1" />
      <text x="120" y="97" textAnchor="middle" fontSize="10" fill="#D4A017" fontWeight="700">$50 / point</text>
      <text x="120" y="112" textAnchor="middle" fontSize="8" fill="#666">10 points = $500</text>
      <text x="120" y="125" textAnchor="middle" fontSize="8" fill="#666">20 points = $1,000</text>
      <text x="120" y="143" textAnchor="middle" fontSize="8" fill="#888">Standard — Higher Risk</text>
      {/* MES Box */}
      <rect x="260" y="35" width="200" height="120" fill="#1a1a1a" rx="8" stroke="#D4A017" strokeWidth="1.5" />
      <text x="360" y="58" textAnchor="middle" fontSize="14" fill="#D4A017" fontWeight="800">MES</text>
      <text x="360" y="72" textAnchor="middle" fontSize="9" fill="#888">Micro E-mini S&amp;P 500</text>
      <line x1="275" y1="82" x2="445" y2="82" stroke="#333" strokeWidth="1" />
      <text x="360" y="97" textAnchor="middle" fontSize="10" fill="#D4A017" fontWeight="700">$5 / point</text>
      <text x="360" y="112" textAnchor="middle" fontSize="8" fill="#888">10 points = $50</text>
      <text x="360" y="125" textAnchor="middle" fontSize="8" fill="#888">20 points = $100</text>
      <text x="360" y="143" textAnchor="middle" fontSize="8" fill="#D4A017">Micro — Combine Friendly</text>
      {/* x10 label */}
      <text x="240" y="100" textAnchor="middle" fontSize="13" fill="#555" fontWeight="800">×10</text>
      {/* Bottom note */}
      <text x="20" y="185" fontSize="9" fill="#555">1 ES = 10 MES in value.</text>
      <text x="20" y="198" fontSize="9" fill="#D4A017">Beginners: Start with 1-3 MES contracts to stay within DLL budget.</text>
    </svg>
  ),

  "combine-mistakes": (
    <svg viewBox="0 0 480 210" className="w-full" style={{ maxHeight: 210 }}>
      <rect width="480" height="210" fill="#0d0d0d" rx="8" />
      <text x="20" y="22" fontSize="11" fill="#D4A017" fontWeight="700">Top Combine Failure Patterns</text>
      {[
        { y: 40, label: "Revenge Trading", pct: 38, desc: "Increasing size after a loss to recover" },
        { y: 75, label: "Overtrading near target", pct: 24, desc: "FOMO + greed at the finish line" },
        { y: 110, label: "News day accidents", pct: 19, desc: "FOMC / CPI / NFP volatile moves" },
        { y: 145, label: "Rule ignorance", pct: 12, desc: "DLL/MLL rules not fully understood" },
        { y: 180, label: "Hope trading (no stop)", pct: 7, desc: "Holding losers without exit plan" },
      ].map(({ y, label, pct, desc }) => (
        <g key={label}>
          <text x="20" y={y + 2} fontSize="9" fill="#888">{label}</text>
          <rect x="175" y={y - 10} width={Math.round(pct * 2.4)} height="14" fill={pct > 25 ? "#D4A017" : "#333"} rx="3" fillOpacity="0.8" />
          <text x={180 + Math.round(pct * 2.4)} y={y + 2} fontSize="9" fill="#D4A017" fontWeight="700">{pct}%</text>
          <text x="20" y={y + 13} fontSize="7" fill="#444">{desc}</text>
        </g>
      ))}
    </svg>
  ),
};

export default function TradingVisual({ type, caption }: TradingVisualProps) {
  const svg = visuals[type];
  if (!svg) return null;
  return (
    <figure className="my-5">
      <div className="bg-neutral-50 border border-neutral-200 rounded-2xl overflow-hidden p-3 sm:p-5">
        {svg}
      </div>
      <figcaption className="text-center text-xs text-neutral-500 mt-2.5 italic">{caption}</figcaption>
    </figure>
  );
}
