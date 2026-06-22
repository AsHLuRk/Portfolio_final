import React from 'react';

const Node = ({ x, y, w = 88, h = 40, label, sub, accent = false }) => (
  <g>
    <rect
      x={x} y={y} width={w} height={h} rx={8}
      fill={accent ? 'rgba(234,88,12,0.12)' : 'rgba(255,255,255,0.04)'}
      stroke={accent ? '#ea580c' : '#3f3f46'}
      strokeWidth="1.5"
    />
    <text
      x={x + w / 2} y={y + h / 2 - (sub ? 4 : 0)}
      textAnchor="middle"
      fill={accent ? '#fb923c' : '#e4e4e7'}
      fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700"
    >
      {label}
    </text>
    {sub && (
      <text x={x + w / 2} y={y + h / 2 + 10} textAnchor="middle" fill="#71717a" fontSize="7" fontFamily="JetBrains Mono, monospace">
        {sub}
      </text>
    )}
  </g>
);

const Arrow = ({ x1, y1, x2, y2 }) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#52525b" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
);

const ArrowDefs = () => (
  <defs>
    <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#52525b" />
    </marker>
  </defs>
);

export const AuthFlowVisual = () => (
  <div className="w-full h-full flex items-center justify-center bg-[#0a0a0c] p-6">
    <svg viewBox="0 0 400 200" className="w-full h-full max-w-[380px]">
      <ArrowDefs />
      <Node x={10} y={20} label="CLIENT" sub="react" />
      <Node x={10} y={140} label="REGISTER" sub="bcrypt hash" />
      <Node x={150} y={80} label="JWTAuthFilter" sub="spring security" accent />
      <Node x={290} y={20} label="ACCESS_TOKEN" sub="short-lived" />
      <Node x={290} y={140} label="REFRESH_TOKEN" sub="rotates" />
      <Arrow x1={98} y1={45} x2={155} y2={85} />
      <Arrow x1={98} y1={155} x2={155} y2={115} />
      <Arrow x1={238} y1={88} x2={288} y2={45} />
      <Arrow x1={238} y1={112} x2={288} y2={155} />
      <text x={200} y="190" textAnchor="middle" fill="#3f3f46" fontSize="7" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        STATELESS · ROLE-BASED ACCESS CONTROL
      </text>
    </svg>
  </div>
);

export const EventPipelineVisual = () => (
  <div className="w-full h-full flex items-center justify-center bg-[#0a0a0c] p-6">
    <svg viewBox="0 0 440 200" className="w-full h-full max-w-[400px]">
      <ArrowDefs />
      <Node x={5} y={80} w={80} label="REACT" sub="frontend" />
      <Node x={105} y={80} w={80} label="PRODUCER" sub="spring boot" accent />
      <Node x={205} y={20} w={80} label="KAFKA" sub="topic" accent />
      <Node x={205} y={140} w={80} label="CONSUMER" sub="spring boot" accent />
      <Node x={325} y={20} w={100} label="PROMETHEUS" sub="15s scrape" />
      <Node x={325} y={140} w={100} label="GRAFANA" sub="promQL" />
      <Arrow x1={85} y1={100} x2={103} y2={100} />
      <Arrow x1={185} y1={92} x2={207} y2={55} />
      <Arrow x1={185} y1={108} x2={207} y2={155} />
      <Arrow x1={285} y1={40} x2={323} y2={40} />
      <Arrow x1={285} y1={160} x2={323} y2={160} />
      <text x={220} y="195" textAnchor="middle" fill="#3f3f46" fontSize="7" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        DEPLOYED ON AWS LIGHTSAIL VPS
      </text>
    </svg>
  </div>
);

export const BookingTerminalVisual = () => (
  <div className="w-full h-full bg-black p-5 flex flex-col justify-center font-mono text-[11px] leading-relaxed">
    <p className="text-zinc-500">$ java -jar train-booking.jar</p>
    <p className="text-green-500">{'>'} Welcome to RailBook CLI v1.0</p>
    <p className="text-zinc-400 mt-2">1. Register&nbsp;&nbsp;2. Login&nbsp;&nbsp;3. Book Seat</p>
    <p className="text-zinc-400">4. Cancel&nbsp;&nbsp;&nbsp;&nbsp;5. History&nbsp;&nbsp;6. Exit</p>
    <p className="text-zinc-500 mt-2">{'>'} select: <span className="text-white">3</span></p>
    <p className="text-orange-400">{'>'} Searching available seats...</p>
    <p className="text-green-500">{'>'} Seat 14B confirmed. Booking ID #4471</p>
    <p className="text-zinc-600 mt-2">{'>'} _<span className="caret-blink">|</span></p>
  </div>
);

export default { AuthFlowVisual, EventPipelineVisual, BookingTerminalVisual };
