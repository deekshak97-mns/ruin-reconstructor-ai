import { BarChart3, BookOpen, Cpu, Layers } from "lucide-react";
import { motion } from "motion/react";

const METHODS = [
  {
    icon: BookOpen,
    title: "Historical Accuracy",
    description:
      "Cross-references academic archives, archaeological surveys, and historical manuscripts to ensure period-accurate reconstruction.",
  },
  {
    icon: Cpu,
    title: "Structural AI",
    description:
      "Deep learning models trained on thousands of ancient structures analyze load-bearing patterns and architectural grammar.",
  },
  {
    icon: BarChart3,
    title: "Contextual Analysis",
    description:
      "Site topography, climate data, and cultural context inform material choices and spatial organization of the reconstruction.",
  },
  {
    icon: Layers,
    title: "Material Synthesis",
    description:
      "Advanced texture and material generation creates photorealistic stone, marble, and timber surfaces from degraded samples.",
  },
];

export default function MethodologySection() {
  return (
    <section className="py-24 px-6" data-ocid="methodology.section">
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-sans text-copper text-xs font-semibold tracking-[0.3em] uppercase mb-3">
            Our Approach
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-parchment uppercase tracking-wide">
            Reconstruction Methodology
          </h2>
          <div className="mt-4 w-16 h-0.5 bg-copper mx-auto" />
        </motion.div>

        {/* Four-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {METHODS.map((method, index) => {
            const Icon = method.icon;
            return (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 rounded-full border border-copper/30 bg-copper/5 flex items-center justify-center mx-auto mb-5 group-hover:border-copper/60 group-hover:bg-copper/10 transition-all">
                  <Icon className="w-7 h-7 text-copper" />
                </div>
                <h3 className="font-sans text-parchment font-semibold tracking-wide uppercase text-sm mb-3">
                  {method.title}
                </h3>
                <p className="font-sans text-parchment-muted text-sm leading-relaxed">
                  {method.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
