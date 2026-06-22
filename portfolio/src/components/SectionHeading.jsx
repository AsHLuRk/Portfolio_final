import React from 'react';
import { motion } from 'framer-motion';

const SectionHeading = ({ index, title }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.5 }}
    className="flex items-center gap-6 mb-16"
  >
    {index && <span className="font-mono text-orange-500 text-sm tracking-widest">{index}</span>}
    <h2 className="text-5xl md:text-6xl font-black text-white italic uppercase tracking-tighter">
      {title}
    </h2>
    <div className="h-[1px] flex-grow bg-gradient-to-r from-zinc-800 to-transparent" />
  </motion.div>
);

export default SectionHeading;
