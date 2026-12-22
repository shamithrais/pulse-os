"use client";

import React, { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  row: number;
  col: number;
}

export function ReactiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let dpr = window.devicePixelRatio || 1;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const setupCanvas = () => {
      dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };

    setupCanvas();

    const mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      radius: 200,
    };

    let currentScrollY = window.scrollY;
    let targetScrollY = window.scrollY;

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY;
    };

    const handleResize = () => {
      setupCanvas();
      initGrid();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    const spacing = 60;
    let cols = 0;
    let rows = 0;
    let nodes: NodePoint[] = [];
    let gridMap: (NodePoint | null)[][] = [];

    const initGrid = () => {
      cols = Math.ceil(width / spacing) + 1;
      // Extra buffer rows for smooth infinite scrolling emergence
      rows = Math.ceil((height + 300) / spacing) + 2;
      nodes = [];
      gridMap = Array.from({ length: rows }, () => Array(cols).fill(null));

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const point: NodePoint = {
            x: c * spacing,
            y: r * spacing - 100,
            originX: c * spacing,
            originY: r * spacing - 100,
            vx: 0,
            vy: 0,
            row: r,
            col: c,
          };
          nodes.push(point);
          gridMap[r][c] = point;
        }
      }
    };

    initGrid();

    const render = () => {
      // Smooth lerp for mouse and scroll
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;
      currentScrollY += (targetScrollY - currentScrollY) * 0.1;

      ctx.clearRect(0, 0, width, height);

      // Calculate scroll offset modulo spacing for seamless infinite scrolling grid
      const scrollOffsetY = currentScrollY % spacing;

      // Soft ambient background aura near mouse
      if (mouse.x > 0 && mouse.y > 0) {
        const bgGlow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          350
        );
        bgGlow.addColorStop(0, "rgba(0, 87, 255, 0.025)");
        bgGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = bgGlow;
        ctx.fillRect(0, 0, width, height);
      }

      // Update Node Physics with ultra-slow, professional fluid spring response
      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        // Render position accounts for page scroll offset (emerging from below)
        const renderY = p.y - scrollOffsetY;

        const dx = mouse.x - p.x;
        const dy = mouse.y - renderY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Slow magnetic attraction & gentle wave response
        if (dist < mouse.radius) {
          const force = (1 - dist / mouse.radius) ** 2;
          const angle = Math.atan2(dy, dx);
          p.vx += Math.cos(angle) * force * 0.6;
          p.vy += Math.sin(angle) * force * 0.6;
        }

        // Return to origin spring force (very gentle)
        p.vx += (p.originX - p.x) * 0.02;
        p.vy += (p.originY - p.y) * 0.02;

        // Higher friction damping for ultra-smooth fluid movement
        p.vx *= 0.92;
        p.vy *= 0.92;

        p.x += p.vx;
        p.y += p.vy;
      }

      // Draw Grid Connections
      ctx.lineWidth = 0.75;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const current = gridMap[r]?.[c];
          if (!current) continue;

          // Connect Right Neighbor
          const right = gridMap[r]?.[c + 1];
          if (right) {
            drawConnection(ctx, current, right, mouse, scrollOffsetY);
          }

          // Connect Bottom Neighbor
          const bottom = gridMap[r + 1]?.[c];
          if (bottom) {
            drawConnection(ctx, current, bottom, mouse, scrollOffsetY);
          }
        }
      }

      // Draw Micro Grid Intersection Dots
      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        const renderY = p.y - scrollOffsetY;

        const dx = mouse.x - p.x;
        const dy = mouse.y - renderY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        const isActive = dist < mouse.radius;
        const alpha = isActive ? 0.15 + (1 - dist / mouse.radius) * 0.25 : 0.03;
        const radius = isActive ? 1.2 + (1 - dist / mouse.radius) * 0.8 : 1.0;

        ctx.fillStyle = isActive ? `rgba(0, 87, 255, ${alpha})` : `rgba(17, 17, 17, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, renderY, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    function drawConnection(
      context: CanvasRenderingContext2D,
      p1: NodePoint,
      p2: NodePoint,
      m: typeof mouse,
      offsetY: number
    ) {
      const p1Y = p1.y - offsetY;
      const p2Y = p2.y - offsetY;

      const midX = (p1.x + p2.x) / 2;
      const midY = (p1Y + p2Y) / 2;
      const dx = m.x - midX;
      const dy = m.y - midY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < m.radius * 1.1) {
        const intensity = (1 - dist / (m.radius * 1.1)) ** 2;
        const alpha = 0.02 + intensity * 0.08;

        context.strokeStyle = `rgba(0, 87, 255, ${alpha})`;
        context.beginPath();
        context.moveTo(p1.x, p1Y);
        context.lineTo(p2.x, p2Y);
        context.stroke();
      } else {
        context.strokeStyle = "rgba(17, 17, 17, 0.02)";
        context.beginPath();
        context.moveTo(p1.x, p1Y);
        context.lineTo(p2.x, p2Y);
        context.stroke();
      }
    }

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-700 opacity-90"
    />
  );
}
