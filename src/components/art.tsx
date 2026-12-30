import type { ArtId, Content } from "@/lib/content";

type Words = Content["work"]["art"];

/** QR-style pattern: three finder squares plus fixed pseudo-random cells. Decorative, not scannable. */
const qr = Array.from({ length: 21 * 21 }, (_, i) => [i % 21, Math.floor(i / 21)] as const).filter(([x, y]) => {
  const corner = (cx: number, cy: number) => x >= cx && x < cx + 8 && y >= cy && y < cy + 8;
  return !corner(0, 0) && !corner(13, 0) && !corner(0, 13) && (x * 7 + y * 13 + x * y * 3) % 5 < 2;
});

function Chat({ w }: { w: Words }) {
  return (
    <div className="chat">
      <time>{w.chat.time}</time>
      <p className="me">{w.chat.q}</p>
      <p className="bot">{w.chat.a}</p>
      <p className="me">{w.chat.q2}</p>
    </div>
  );
}

function Kitchen({ w }: { w: Words }) {
  return (
    <div className="kitchen">
      {w.kitchen.map((name, column) => (
        <div key={name}>
          <b>{name}</b>
          {[0, 1].map((n) => (
            <div className="order" key={n} style={{ "--d": column * 2 + n } as React.CSSProperties}>
              <span>{w.table} {[4, 9, 2, 7, 11, 5][column * 2 + n]}</span>
              {w.dishes[column * 2 + n]}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Agencies({ w }: { w: Words }) {
  return (
    <div className="agencies">
      {w.agencies.map((name, i) => (
        <div key={name} style={{ "--d": i } as React.CSSProperties}>
          <svg viewBox="0 0 100 150" aria-hidden="true">
            <path className="roof" d={["M8 52 50 16 92 52Z", "M14 30H86V52H14Z", "M8 52V34L50 18V52L50 34 92 18V52Z"][i]} />
            <path className="wall" d="M14 52H86V146H14Z" />
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <rect key={n} className="window" x={24 + (n % 2) * 32} y={62 + Math.floor(n / 2) * 27} width="20" height="17" style={{ "--n": (n * 5 + i * 2) % 6 } as React.CSSProperties} />
            ))}
          </svg>
          <b>{name}</b>
        </div>
      ))}
    </div>
  );
}

function Ticket({ w }: { w: Words }) {
  return (
    <div className="gate">
      <div className="stub">
        <b>{w.ticket.event}</b>
        <svg viewBox="0 0 21 21" shapeRendering="crispEdges" aria-hidden="true">
          {[[0, 0], [14, 0], [0, 14]].map(([x, y]) => (
            <path key={`${x}-${y}`} fillRule="evenodd" d={`M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`} />
          ))}
          {qr.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />)}
        </svg>
      </div>
      <div className="phone"><span>{w.ticket.admit}</span></div>
    </div>
  );
}

function Lanes({ w }: { w: Words }) {
  return (
    <div className="lanes">
      <div className="tracks">
        {w.lanes.map((name, i) => (
          <div key={name} style={{ "--d": i } as React.CSSProperties}>
            <b>{name}</b>
            <span><i /></span>
          </div>
        ))}
      </div>
      <p>{w.gate}</p>
    </div>
  );
}

const pictures: Record<ArtId, (props: { w: Words }) => React.ReactNode> = {
  chat: Chat,
  kitchen: Kitchen,
  agencies: Agencies,
  ticket: Ticket,
  lanes: Lanes,
};

export function Art({ id, words }: { id: ArtId; words: Words }) {
  const Picture = pictures[id];
  return <div className="art" aria-hidden="true"><Picture w={words} /></div>;
}
