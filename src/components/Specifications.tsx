import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Camera, Move, Focus, Video } from "lucide-react";

const specs = [
  {
    icon: Camera,
    title: "24.3MP Full-Frame",
    description: "Exmor CMOS sensor delivers stunning detail and dynamic range for exceptional image quality.",
  },
  {
    icon: Move,
    title: "5-Axis Stabilization",
    description: "In-body image stabilization compensates for 5 types of camera shake for sharp handheld shots.",
  },
  {
    icon: Focus,
    title: "Fast Hybrid AF",
    description: "117-point phase-detection and 25-area contrast AF for precise, fast autofocus in any condition.",
  },
  {
    icon: Video,
    title: "Full HD Video",
    description: "Record stunning 1080p video at up to 60fps with professional S-Log2 gamma for grading flexibility.",
  },
];

const Specifications = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section ref={ref} id="specs" className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4">
            Technical Excellence
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6">
            Built for <span className="text-gradient">Professionals</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every component engineered to deliver uncompromising performance 
            when it matters most.
          </p>
        </motion.div>

        {/* Specs grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {specs.map((spec, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="card-premium group cursor-default"
            >
              <div className="mb-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <spec.icon className="w-7 h-7 text-primary" />
                </div>
              </div>
              
              <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                {spec.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed">
                {spec.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Specifications;
