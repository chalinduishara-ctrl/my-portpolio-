import { ScrollSectionHeader } from "./ScrollReveal";
import { Portfolio3DHub } from "./Portfolio3DHub";

export function Interactive3DLabSection() {
  return (
    <section
      id="three-lab"
      className="no-print mx-auto max-w-6xl px-4 py-14 sm:px-6"
    >
      <ScrollSectionHeader
        kicker="03. Interactive 3D Systems Lab"
        title="Spatial Systems & Architecture Hub"
        subtitle="Hardware-accelerated 3D orbital hub showcasing core production architectures, live metrics, and interactive project inspection."
      />

      <Portfolio3DHub />
    </section>
  );
}
