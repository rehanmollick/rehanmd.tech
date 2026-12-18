import Nav from "@/components/layout/Nav";
import HeroScene from "@/components/three/HeroScene";
import ScrollCue from "@/components/hero/ScrollCue";
import BottomGlow from "@/components/hero/BottomGlow";
import AboutSection from "@/components/about/AboutSection";
import DispatchesSection from "@/components/dispatches/DispatchesSection";
import LineSection from "@/components/line/LineSection";
import Footer from "@/components/layout/Footer";
import { getAllPosts } from "@/lib/mdx";
import { getAllProjects } from "@/lib/projects";
import { parseLineTop } from "@/lib/lineTop";
import { getWork, parseWorkVariant } from "@/lib/work";

// Page composition follows the original design spec:
// - <div className="train-stage"> is sticky at the top of the viewport.
//   It contains the R3F Canvas + three HTML overlays (marquee, panel, cue).
// - <main className="below-train"> scrolls over the sticky train, with an
//   opaque background so the train is fully covered by section bodies below.
//
// Sections inside <main> get appended in Phase B (about, dispatches, line, footer).

// ?work=a1|a2|a3|b|c picks the work design at the top of the Line so the
// variants can be compared on a preview; a is the pick among the pinboards.
// No param: the default in lib/workShared. ?top=1|2|3|4 does the same for the
// Line's heading (lib/lineTop).
export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { work: workParam, top } = await searchParams;
  const posts = getAllPosts();
  const projects = getAllProjects();
  const work = getWork();
  const workVariant = parseWorkVariant(workParam);
  return (
    <>
      <Nav />
      <BottomGlow />

      {/* Height lives in globals.css (.train-stage) so it can use 100svh on
          mobile — 100vh there measures the tallest URL-bar state and leaves a
          gap under the hero as the bar collapses. */}
      <div
        className="train-stage relative"
        style={{ position: "sticky", top: 0, zIndex: 0 }}
      >
        <HeroScene />
        <ScrollCue />
      </div>

      <main
        className="below-train relative"
        style={{ zIndex: 10, background: "var(--bg-primary)" }}
      >
        <AboutSection />
        <DispatchesSection posts={posts} />
        <LineSection projects={projects} work={work} workVariant={workVariant} topVariant={parseLineTop(top)} />
        <Footer />
      </main>
    </>
  );
}
