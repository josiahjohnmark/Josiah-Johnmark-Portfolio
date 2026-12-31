import { useEffect, useState } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import MotionWork from "./components/MotionWork";
import Nav from "./components/Nav";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Tools from "./components/Tools";
import VideoViewer from "./components/VideoViewer";
import { introPiece, motionPieces, type MotionPiece } from "./data/motion";

export default function App() {
  const [viewer, setViewer] = useState<{ list: MotionPiece[]; index: number | null }>({
    list: motionPieces,
    index: null,
  });

  const openVideo = (list: MotionPiece[], index: number) => setViewer({ list, index });

  /* Visitor analytics: loaded once the page is idle so it never competes
     with the first paint. */
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    const start = () =>
      import("./lib/tracker").then((m) => {
        cleanup = m.initVisitorTracker();
      });
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(start);
    else setTimeout(start, 1500);
    return () => cleanup?.();
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero onOpen={(slug) => openVideo(motionPieces, motionPieces.findIndex((p) => p.slug === slug))} />
        <MotionWork onOpen={openVideo} />
        <Projects />
        <Testimonials />
        <Services />
        <Tools />
        <About onPlayIntro={() => openVideo([introPiece], 0)} />
      </main>
      <Contact />
      <VideoViewer
        list={viewer.list}
        index={viewer.index}
        onChange={(index) => setViewer((v) => ({ ...v, index }))}
      />
    </>
  );
}
