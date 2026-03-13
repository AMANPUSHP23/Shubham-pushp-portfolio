import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

interface Node {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export default function MolecularBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [nodes, setNodes] = useState<Node[]>([]);
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });

  useEffect(() => {
    if (!containerRef.current) return;
    
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight
        });
      }
    };
    
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    
    // Initialize nodes
    const initialNodes: Node[] = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * (containerRef.current?.offsetWidth || 1200),
      y: Math.random() * (containerRef.current?.offsetHeight || 800),
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 3 + 1
    }));
    
    setNodes(initialNodes);

    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  useEffect(() => {
    let animationFrameId: number;
    
    const animate = () => {
      setNodes((prevNodes) => 
        prevNodes.map(node => {
          let newX = node.x + node.vx;
          let newY = node.y + node.vy;
          let newVx = node.vx;
          let newVy = node.vy;

          if (newX <= 0 || newX >= dimensions.width) newVx *= -1;
          if (newY <= 0 || newY >= dimensions.height) newVy *= -1;

          // Keep within bounds
          newX = Math.max(0, Math.min(newX, dimensions.width));
          newY = Math.max(0, Math.min(newY, dimensions.height));

          return { ...node, x: newX, y: newY, vx: newVx, vy: newVy };
        })
      );
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [dimensions]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40">
      <svg className="w-full h-full">
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(190 100% 50%)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="hsl(190 100% 50%)" stopOpacity="0" />
          </radialGradient>
        </defs>
        
        {/* Draw connections */}
        {nodes.map((node, i) => (
          nodes.slice(i + 1).map(otherNode => {
            const dx = node.x - otherNode.x;
            const dy = node.y - otherNode.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 150) {
              const opacity = 1 - distance / 150;
              return (
                <line
                  key={`${node.id}-${otherNode.id}`}
                  x1={node.x}
                  y1={node.y}
                  x2={otherNode.x}
                  y2={otherNode.y}
                  stroke="hsl(190 100% 50%)"
                  strokeWidth={0.5}
                  strokeOpacity={opacity * 0.5}
                />
              );
            }
            return null;
          })
        ))}

        {/* Draw atoms */}
        {nodes.map(node => (
          <g key={node.id}>
            <circle
              cx={node.x}
              cy={node.y}
              r={node.radius * 3}
              fill="url(#glow)"
            />
            <circle
              cx={node.x}
              cy={node.y}
              r={node.radius}
              fill="#fff"
              opacity={0.8}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
