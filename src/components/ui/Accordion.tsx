import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

export function Accordion({ items, className }: AccordionProps) {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenItem((prev) => (prev === id ? null : id));
  };

  return (
    <div className={cn("w-full divide-y divide-warm-200 border border-warm-200 rounded-2xl overflow-hidden bg-card shadow-md", className)}>
      {items.map((item) => (
        <div key={item.id} className="w-full">
          <button
            onClick={() => toggleItem(item.id)}
            className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-warm-100"
          >
            <span className="text-sm font-medium text-foreground">{item.title}</span>
            <ChevronDown
              className={cn("h-4 w-4 text-muted-foreground transition-transform duration-200", {
                "rotate-180 text-primary": openItem === item.id,
              })}
            />
          </button>
          <AnimatePresence>
            {openItem === item.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-4 pt-0 text-sm text-zinc-600">
                  {item.content}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
