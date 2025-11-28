import React, { useEffect, useRef } from 'react';
import { ArrowRight, Zap } from 'lucide-react';

const NeuralBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const nodes: any[] = [];
    const connections: any[] = [];
    const packets: any[] = [];

    // Configuration - Slowed Down
    const NODE_COUNT = 50;
    const CONNECTION_DISTANCE = 250;
    const PACKET_CHANCE = 0.005; // Lower chance for less chaotic flow

    class Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        // Much slower movement
        this.vx = (Math.random() - 0.5) * 0.2; 
        this.vy = (Math.random() - 0.5) * 0.2;
        this.size = Math.random() * 2 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        // Arknights style rhombus
        ctx.moveTo(this.x, this.y - this.size);
        ctx.lineTo(this.x + this.size, this.y);
        ctx.lineTo(this.x, this.y + this.size);
        ctx.lineTo(this.x - this.size, this.y);
        ctx.fillStyle = '#00f0ff';
        ctx.fill();
        ctx.closePath();
      }
    }

    class Packet {
      x: number;
      y: number;
      targetX: number;
      targetY: number;
      speed: number;
      progress: number;
      finished: boolean;

      constructor(n1: Node, n2: Node) {
        this.x = n1.x;
        this.y = n1.y;
        this.targetX = n2.x;
        this.targetY = n2.y;
        // Slower packet speed for "flow" feel
        this.speed = 0.005 + Math.random() * 0.005;
        this.progress = 0;
        this.finished = false;
      }

      update() {
        this.progress += this.speed;
        if (this.progress >= 1) {
          this.finished = true;
        }
        this.x = this.x + (this.targetX - this.x) * this.speed;
        this.y = this.y + (this.targetY - this.y) * this.speed;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffe600'; // Yellow packets
        ctx.fill();
        ctx.shadowBlur = 5;
        ctx.shadowColor = '#ffe600';
        ctx.closePath();
        ctx.shadowBlur = 0;
      }
    }

    // Initialize Nodes
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push(new Node());
    }

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      
      // Update Nodes
      nodes.forEach(node => {
        node.update();
        node.draw();
      });

      // Draw Connections & Spawn Packets
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.05)'; // Lower opacity
      ctx.lineWidth = 1;
      
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_DISTANCE) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();

            // Randomly spawn a packet
            if (Math.random() < PACKET_CHANCE) {
              packets.push(new Packet(nodes[i], nodes[j]));
            }
          }
        }
      }

      // Update Packets
      for (let i = packets.length - 1; i >= 0; i--) {
        packets[i].update();
        packets[i].draw();
        if (packets[i].finished) {
          packets.splice(i, 1);
        }
      }

      requestAnimationFrame(animate);
    };

    const handleResize = () => {
       width = window.innerWidth;
       height = window.innerHeight;
       canvas.width = width;
       canvas.height = height;
    };

    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-40 mix-blend-screen" />;
};

export const Hero: React.FC<{ onEnter: () => void }> = ({ onEnter }) => {
  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Dark Sci-Fi Texture Background */}
      <div className="absolute inset-0 z-[-1] opacity-20 pointer-events-none" 
           style={{
             backgroundImage: `
               linear-gradient(rgba(10, 10, 10, 0.9), rgba(10, 10, 10, 0.9)),
               url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231a202c' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")
             `
           }}
      />
      
      {/* Dynamic Neural Background */}
      <NeuralBackground />
      
      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#0a0a0a]/50 to-[#0a0a0a] z-0 pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl w-full px-8 flex flex-col md:flex-row items-center justify-between">
        
        <div className="flex-1 space-y-8 animate-[slideInRight_1s_ease-out]">
          <div className="flex items-center gap-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-rhodes-cyan/50 bg-rhodes-cyan/10 text-rhodes-cyan text-xs font-mono tracking-widest backdrop-blur-md">
              <Zap size={12} />
              <span>NEURAL_LINK_ESTABLISHED</span>
            </div>
            <div className="h-[1px] w-20 bg-rhodes-cyan/30"></div>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-display font-bold text-white leading-none tracking-tighter">
            提示词<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rhodes-cyan to-blue-600">档案馆</span>
          </h1>
          
          <div className="flex items-start gap-4 max-w-xl">
             <div className="w-1 h-24 bg-rhodes-yellow mt-2"></div>
             <div>
                <p className="text-gray-300 font-sans text-lg leading-relaxed">
                  解码 AIGC 的底层逻辑。这里是通往生成式艺术的终极指南。
                  <br />
                  <span className="text-rhodes-subtext text-sm mt-2 block">
                    Decode the syntax of neural networks. A comprehensive database for Stable Diffusion, Midjourney, and Sora.
                  </span>
                </p>
             </div>
          </div>
          
          <div className="pt-8 flex gap-6">
             <button 
              onClick={onEnter}
              className="group relative px-10 py-4 bg-white text-black font-bold font-display text-xl tracking-widest overflow-hidden hover:text-white transition-colors"
            >
              <span className="relative z-10 flex items-center gap-3">
                ENTER ARCHIVE <ArrowRight size={20} />
              </span>
              <div className="absolute inset-0 bg-rhodes-cyan transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 z-0" />
             </button>

             <div className="hidden md:flex items-center gap-2 text-xs font-mono text-gray-500">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                SYSTEM ONLINE
             </div>
          </div>
        </div>

        {/* Decorative HUD Elements */}
        <div className="hidden md:flex flex-col gap-12 text-right relative">
           <div className="absolute right-[-20px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-rhodes-cyan to-transparent opacity-30"></div>
           
           {[
             { num: '01', title: 'SYNTAX', sub: '词法结构' },
             { num: '02', title: 'VISUAL', sub: '视觉反推' },
             { num: '03', title: 'MATRIX', sub: '色彩矩阵' }
           ].map((item, i) => (
             <div key={i} className="group cursor-default relative pr-8">
                <div className="absolute right-0 top-1/2 w-4 h-[1px] bg-rhodes-cyan/50 group-hover:w-8 transition-all duration-300"></div>
                <h2 className="text-5xl font-display text-white/10 group-hover:text-rhodes-cyan transition-colors duration-300">{item.num}</h2>
                <p className="font-bold text-white">{item.title}</p>
                <p className="font-mono text-xs text-rhodes-subtext">{item.sub}</p>
             </div>
           ))}
        </div>
      </div>

      {/* Bottom Data Stream Decor */}
      <div className="absolute bottom-10 left-0 w-full px-8 flex justify-between font-mono text-[10px] text-rhodes-cyan/40">
        <span>// NEURAL_PATHWAY_VISUALIZATION</span>
        <span>COORD: {Math.random().toFixed(4)}, {Math.random().toFixed(4)}</span>
      </div>
    </div>
  );
};