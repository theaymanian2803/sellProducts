import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import sonyBack from "@/assets/camera-back.png";

const ProductShowcase = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative section-padding overflow-hidden bg-card">
      {/* Accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Camera image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex justify-center"
          >
            <img
              src={sonyBack}
              alt="Sony Alpha 7 II - Back View"
              className="w-full max-w-lg drop-shadow-2xl"
            />
          </motion.div>
          
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-4">
              Intuitive Control
            </p>
            
            <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6">
              Master Your
              <br />
              <span className="text-gradient">Craft</span>
            </h2>
            
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-md mx-auto lg:mx-0">
              The tilting LCD screen and comprehensive button layout puts complete 
              creative control at your fingertips. Review, adjust, and perfect your 
              shots with professional-grade precision.
            </p>
            
            <div className="grid grid-cols-2 gap-6 max-w-sm mx-auto lg:mx-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-center lg:text-left"
              >
                <p className="text-3xl font-display font-semibold text-gradient mb-1">3.0"</p>
                <p className="text-muted-foreground text-sm">Tilting LCD</p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-center lg:text-left"
              >
                <p className="text-3xl font-display font-semibold text-gradient mb-1">1.2M</p>
                <p className="text-muted-foreground text-sm">Dot Resolution</p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-center lg:text-left"
              >
                <p className="text-3xl font-display font-semibold text-gradient mb-1">WiFi</p>
                <p className="text-muted-foreground text-sm">NFC Enabled</p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="text-center lg:text-left"
              >
                <p className="text-3xl font-display font-semibold text-gradient mb-1">Pro</p>
                <p className="text-muted-foreground text-sm">XAVC S Codec</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
