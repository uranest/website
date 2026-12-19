import Ura, { State, withBase } from "ura";
import CodePane from "../../components/CodePane.jsx";
import InstallBox from "../../components/InstallBox.jsx";
import PipeGraph from "../../components/PipeGraph.jsx";
import { HELLO, WHY, PROGRAMS } from "../../services/site-data.js";

function Home() {
  const [copied, setCopied] = State(false);
  const copyHttp = async () => {
    try {
      await navigator.clipboard.writeText("ura install http");
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      /* ignore */
    }
  };
  return (
    <div className="page-in">
      <section className="wrap section" id="ecosystem">
        <p className="kicker">ecosystem</p>
        <h2 className="display" style="font-size:clamp(1.8rem,4vw,2.8rem)">uranest</h2>
        <p className="lede eco-lede">Each library and demo lives in its own repo.</p>
        <div className="eco-cmd">
          <code>ura install http</code>
          <button type="button" className="btn copy-btn" onclick={copyHttp}>{copied() ? "Copied" : "Copy"}</button>
        </div>
        <p className="lede eco-lede">Pac-Man, snake, and tetris are some of the demos.</p>
        <div className="eco-grid">
          <a className="pane eco-card" href="https://github.com/uranest/donut">
            <strong>donut</strong>
            <p>Spinning torus in Ura.</p>
            <div className="eco-media">
              <img src="https://raw.githubusercontent.com/uranest/donut/main/assets/ura-donut.gif" alt="donut" />
            </div>
          </a>
          <a className="pane eco-card" href="https://github.com/uranest/raytracer">
            <strong>raytracer</strong>
            <p>Graphics stack demo.</p>
            <div className="eco-media">
              <video src={withBase("/assets/raytracer.mp4")} autoplay muted loop playsinline></video>
            </div>
          </a>
          <a className="pane eco-card" href="https://github.com/uranest/tetris">
            <strong>tetris</strong>
            <p>Falling blocks in Ura.</p>
            <div className="eco-media">
              <video src={withBase("/assets/tetris.mp4")} autoplay muted loop playsinline></video>
            </div>
          </a>
          <a className="pane eco-card" href="https://github.com/uranest/pacman">
            <strong>pacman</strong>
            <p>Maze chase in Ura.</p>
            <div className="eco-media">
              <video src={withBase("/assets/pacman.mp4")} autoplay muted loop playsinline></video>
            </div>
          </a>
          <a className="pane eco-card" href="https://github.com/uranest/snake">
            <strong>snake</strong>
            <p>Grid snake in Ura.</p>
            <div className="eco-media">
              <video src={withBase("/assets/snake.mp4")} autoplay muted loop playsinline></video>
            </div>
          </a>
        </div>
      </section>

      <section className="wrap section" id="install">
        <p className="kicker">ura 0.0.1 · Mohammed Hrima</p>
        <h1 className="display">Ura</h1>
        <p className="lede">A compiled, statically typed language. Indentation instead of braces. Machine code through LLVM. This site is built with UraJS.</p>
        <PipeGraph />
        <InstallBox />
      </section>

      <section className="wrap section" id="hello">
        <CodePane files={HELLO.files} output={HELLO.output} />
      </section>

      <section className="wrap section" id="why">
        <div className="why-stack">
          <ura-loop on={WHY}>
            {(item) => (
              <article>
                <CodePane files={item.files} output={item.output} />
              </article>
            )}
          </ura-loop>
        </div>
      </section>

      <section className="wrap section" id="walk">
        <div className="why-stack">
          <ura-loop on={PROGRAMS}>
            {(item) => (
              <article>
                <CodePane files={item.files} output={item.output} />
              </article>
            )}
          </ura-loop>
        </div>
      </section>
    </div>
  );
}

export default {
  page: Home,
  title: "Ura",
};
