import DressUpBooth from "../components/DressUpBooth";
import Guestbook from "../components/Guestbook";
import RealWieners from "../components/RealWieners";
import { STARS } from "../lib/stars";
import manifest from "../public/real-dogs/manifest.json";

export default function Home() {
  // Seed with the locally-saved real dogs so the page is instant & always works;
  // the "Fetch fresh wieners!" button then pulls live from the Dog CEO API.
  const real = ((manifest as { file: string }[]) || []).map((m) => m.file);

  return (
    <>
      <div className="marquee">
        <div className="marquee__track">
          ✨ WELCOME TO PEEWEEDOGS ✨ the wieniest website on the world wide web ✨
          NEW costumes added never, they were always here ✨ pet a wiener today ✨
          you are visitor #1,000,001 ✨ sign the guestbook!! ✨ 🌭🌭🌭
        </div>
      </div>

      <div className="wrap">
        <header className="titlebox">
          <h1 className="wordart">PeeWeeDogs</h1>
          <div className="tagline">
            ~*~ the wieniest website on the web{" "}
            <span className="blink">_</span> ~*~
          </div>
          <div className="dogparade">
            <span>🌭</span>
            <span>🐶</span>
            <span>🌭</span>
            <span>🐶</span>
            <span>🌭</span>
          </div>
        </header>

        <nav className="nav">
          <a href="#booth">👗 Dress-Up Booth</a>
          <a href="#fame">🏆 Hall of Fame</a>
          <a href="#real">📷 Real Wieners</a>
          <a href="#guestbook">📖 Guestbook</a>
        </nav>

        <div className="window">
          <div className="window__bar">
            <span>welcome.txt</span>
            <span className="dots">_ ▢ ✕</span>
          </div>
          <div className="window__body">
            <p style={{ margin: 0 }}>
              <span className="sparkle">✨</span> Greetings, traveler of the
              information superhighway! You have stumbled upon{" "}
              <b>PeeWeeDogs</b> — a humble shrine to the noblest of creatures:
              the <b>dachshund</b> (a.k.a. the wiener dog, the sausage hound, the
              long boy). Browse our Hall of Fame, gawk at real wieners spotted in
              the wild, and — best of all —{" "}
              <a href="#booth">
                <b>dress up YOUR own dachshund</b>
              </a>{" "}
              in a fancy costume with the magic of A.I.{" "}
              <span className="sparkle">✨</span>
            </p>
          </div>
        </div>

        {/* ============ DRESS-UP BOOTH ============ */}
        <h2 className="section">👗 The Dress-Up Booth 👗</h2>
        <p className="section-sub">where your wiener becomes a STAR</p>
        <DressUpBooth />

        {/* ============ HALL OF FAME ============ */}
        <h2 className="section" id="fame">
          🏆 The Wiener Hall of Fame 🏆
        </h2>
        <p className="section-sub">
          our finest A.I.-conjured celebrities (no real dogs were bothered)
        </p>
        <div className="grid">
          {STARS.map((s) => (
            <div className="card" key={s.id}>
              <img src={`/gallery/${s.id}.jpg`} alt={s.name} loading="lazy" />
              <div className="name">{s.name}</div>
              <div className="title">{s.title}</div>
              <div className="bio">{s.bio}</div>
            </div>
          ))}
        </div>

        {/* ============ REAL WIENERS ============ */}
        <h2 className="section" id="real">
          📷 Real Wieners of the Web 📷
        </h2>
        <p className="section-sub">
          genuine 100% real dachshunds, live from the public record · hit the
          button for more!
        </p>
        <RealWieners initial={real} />

        {/* ============ GUESTBOOK ============ */}
        <h2 className="section" id="guestbook">
          📖 Guestbook 📖
        </h2>
        <Guestbook />

        {/* ============ FOOTER ============ */}
        <div className="construction" title="under construction!" />
        <footer className="footer">
          <div>
            🚧 this site is eternally <b>UNDER CONSTRUCTION</b> 🚧
          </div>
          <div style={{ marginTop: 6 }}>
            you are visitor number
            <span className="counter">
              {"1000001".split("").map((d, i) => (
                <b key={i}>{d}</b>
              ))}
            </span>
          </div>

          <div className="webring">
            <div style={{ color: "#fff", marginBottom: 4 }}>
              🔗 The Long Boy Webring 🔗
            </div>
            <a href="#">← Prev</a> &nbsp;|&nbsp;{" "}
            <a href="#booth">Random Wiener</a> &nbsp;|&nbsp; <a href="#">Next →</a>
          </div>

          <div className="netscape">
            Best viewed in Netscape Navigator 4.0 at 800×600 · Made with 🌭 and
            way too much HTML · © forever, PeeWeeDogs
          </div>
          <div style={{ marginTop: 6 }}>
            <span className="sparkle">✨</span>{" "}
            <a href="#">add us to your favorites!</a>{" "}
            <span className="sparkle">✨</span>
          </div>
        </footer>
      </div>
    </>
  );
}
