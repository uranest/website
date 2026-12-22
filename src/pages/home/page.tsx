import Ura, { navigate } from "ura";
import InstallBox from "@/components/InstallBox.js";
import PipeGraph from "@/components/PipeGraph.js";
import HeroStage, { HeroCta } from "@/components/HeroStage.js";
import LibGallery from "@/components/LibGallery.js";
import BenchChart from "@/components/BenchChart.js";

function Home() {
  return (
    <div className="page-in">
      <section className="hero py-10 pb-12" id="hero">
        <div className="wrap-code">
          <p className="kicker">Language</p>
          <h1 className="display">Ura</h1>
          <p className="lede hero-lede">Statically typed. Indentation instead of braces. Machine code through LLVM 12. Memory stays explicit.</p>
          <div className="hero-actions mb-6">
            <HeroCta primary label="Install" href="/docs/start/install" go={navigate} />
            <HeroCta label="Read the docs" href="/docs/start/intro" go={navigate} />
          </div>
        </div>
        <div className="wrap-code">
          <HeroStage />
        </div>
      </section>

      <section className="section indent-reveal border-t border-line py-[var(--space-section)]" id="libraries">
        <div className="wrap-code">
          <p className="kicker">Libraries</p>
          <h2 className="display text-[clamp(1.8rem,4vw,2.8rem)]">Libraries</h2>
          <p className="lede eco-lede">The packages that make a program usable: HTTP, JSON, databases, ORM, files, and the compiler tools around them.</p>
        </div>
        <div className="wrap-code">
          <LibGallery gallery="libraries" />
        </div>
      </section>

      <section className="section indent-reveal border-t border-line py-[var(--space-section)]" id="speed">
        <div className="wrap-code">
          <p className="kicker">Benchmark</p>
          <h2 className="display text-[clamp(1.8rem,4vw,2.8rem)]">Backend benchmark</h2>
          <p className="lede eco-lede">The same HTTP and SQLite notes API in Ura, FastAPI, NestJS, Express, Spring, Go, and Rust. Throughput is req/s. Cold start and memory are measured too.</p>
        </div>
        <div className="wrap-code">
          <BenchChart />
        </div>
      </section>

      <section className="section indent-reveal border-t border-line py-[var(--space-section)]" id="projects">
        <div className="wrap-code">
          <p className="kicker">Projects</p>
          <h2 className="display text-[clamp(1.8rem,4vw,2.8rem)]">Projects</h2>
          <p className="lede eco-lede">Programs written in Ura. Open a card for the repo and how to run it.</p>
        </div>
        <div className="wrap-code">
          <LibGallery gallery="projects" />
        </div>
      </section>

      <section className="section indent-reveal border-t border-line py-[var(--space-section)]" id="install">
        <div className="wrap-code">
          <p className="kicker">Install</p>
          <h2 className="display text-[clamp(1.8rem,4vw,2.8rem)]">Get the compiler</h2>
          <p className="lede">Install the binary, then init, install, and run. This site is built with UraJS.</p>
        </div>
        <div className="wrap-code">
          <PipeGraph />
          <InstallBox />
        </div>
      </section>
    </div>
  );
}

export default {
  page: Home,
  title: "Ura",
};
