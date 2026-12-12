import {
  useEffect,
  useRef
} from "react";

import {
  ArrowUpRight,
  AudioWaveform,
  Atom,
  MousePointer2,
  Shapes
} from "lucide-react";

const icons = [
  Atom,
  Shapes,
  AudioWaveform,
  MousePointer2
];

function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    const context = canvas.getContext("2d");

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let frame;

    let width = 0;

    let height = 0;

    let particles = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();

      const ratio = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      width = rect.width;

      height = rect.height;

      canvas.width = width * ratio;

      canvas.height = height * ratio;

      context.setTransform(
        ratio,
        0,
        0,
        ratio,
        0,
        0
      );

      particles = Array.from(
        { length: 48 },
        () => ({
          x: Math.random() * width,

          y: Math.random() * height,

          vx: (Math.random() - 0.5) * 0.35,

          vy: (Math.random() - 0.5) * 0.35,

          r: Math.random() * 1.8 + 0.5
        })
      );
    };

    const draw = () => {
      context.clearRect(
        0,
        0,
        width,
        height
      );

      particles.forEach((p, index) => {
        p.x += p.vx;

        p.y += p.vy;

        if (p.x < 0 || p.x > width) {
          p.vx *= -1;
        }

        if (p.y < 0 || p.y > height) {
          p.vy *= -1;
        }

        context.beginPath();

        context.arc(
          p.x,
          p.y,
          p.r,
          0,
          Math.PI * 2
        );

        context.fillStyle =
          "rgba(100, 220, 255, .8)";

        context.fill();

        particles
          .slice(index + 1)
          .forEach((other) => {
            const dx = p.x - other.x;

            const dy = p.y - other.y;

            const distance = Math.hypot(
              dx,
              dy
            );

            if (distance < 95) {
              context.beginPath();

              context.moveTo(p.x, p.y);

              context.lineTo(
                other.x,
                other.y
              );

              context.strokeStyle =
                `rgba(110, 150, 255, ${
                  0.13 * (1 - distance / 95)
                })`;

              context.stroke();
            }
          });
      });

      if (!reduced) {
        frame = requestAnimationFrame(draw);
      }
    };

    resize();

    draw();

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame);

      window.removeEventListener(
        "resize",
        resize
      );
    };

  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas"
      aria-hidden="true"
    />
  );
}

export default function CreativeLab({ t }) {
  return (
    <section
      className="lab-section section-shell"
      id="lab"
    >
      <div
        className="section-heading"
        data-reveal
      >
        <span className="eyebrow">
          {t.labLabel}
        </span>

        <h2>{t.labTitle}</h2>

        <p>{t.labIntro}</p>
      </div>

      <div className="lab-layout">

        <div
          className="lab-visual"
          data-reveal
        >
          <ParticleCanvas />

          <div className="lab-visual-content">

            <span className="lab-live">
              <i />
              INTERACTIVE EXPERIMENT
            </span>

            <div className="lab-equation">
              f(x) = sin(x) · e<sup>−x²</sup>
            </div>

            <span className="lab-caption">
              MATHEMATICS × CODE × MOTION
            </span>

          </div>

          <span className="lab-index">
            LAB / 001
          </span>
        </div>

        <div className="lab-capabilities">

          {t.lab.map((item, index) => {
            const Icon = icons[index];

            return (
              <article
                className="capability-card"
                key={item[0]}
                data-reveal
              >
                <span className="capability-number">
                  {item[0]}
                </span>

                <div className="capability-icon">
                  <Icon size={20} />
                </div>

                <div>
                  <h3>{item[1]}</h3>

                  <p>{item[2]}</p>
                </div>

                <ArrowUpRight
                  size={17}
                  className="capability-arrow"
                />
              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
}
