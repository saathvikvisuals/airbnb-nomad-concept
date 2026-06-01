import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import * as THREE from "three";
import { useEffect, useMemo, useRef, useState } from "react";

import logo from "@assets/brand/airbnb-nomad-brand-logo.png";
import icon from "@assets/brand/airbnb-nomad-icon-logo.png";
import skLogo from "@assets/brand/sk-logo.svg";
import bali from "@assets/cities/bali.jpg";
import lisbon from "@assets/cities/lisbon.jpg";
import tokyo from "@assets/cities/tokyo.jpg";
import dubai from "@assets/cities/dubai.jpg";
import barcelona from "@assets/cities/barcelona.jpg";
import coworking from "@assets/lifestyle/coworking.jpg";
import community from "@assets/lifestyle/community.jpg";
import journey from "@assets/lifestyle/journey.jpg";
import adventure from "@assets/lifestyle/adventure.jpg";
import remoteWork from "@assets/lifestyle/remote-work.jpg";
import worldMapImage from "@assets/lifestyle/world-map.jpg";
import nomadCafeVideo from "@assets/lifestyle/nomad-cafe.mp4";

gsap.registerPlugin(ScrollTrigger);

const cities = [
  { name: "Bali", score: 92, image: bali, mood: "Slow mornings, focused afternoons", weather: "29 C", cost: "$1,450/mo", community: 94, metrics: [94, 86, 96, 78, 82, 91] },
  { name: "Lisbon", score: 89, image: lisbon, mood: "Golden cafes and creative circles", weather: "22 C", cost: "$2,050/mo", community: 90, metrics: [91, 74, 90, 88, 86, 84] },
  { name: "Tokyo", score: 84, image: tokyo, mood: "Quiet systems, electric nights", weather: "18 C", cost: "$2,700/mo", community: 77, metrics: [96, 58, 77, 97, 94, 72] },
  { name: "Dubai", score: 81, image: dubai, mood: "Fast networks and polished momentum", weather: "31 C", cost: "$3,100/mo", community: 82, metrics: [98, 52, 82, 75, 93, 68] },
  { name: "Barcelona", score: 88, image: barcelona, mood: "Beach walks, design studios, late dinners", weather: "24 C", cost: "$2,250/mo", community: 89, metrics: [89, 70, 89, 91, 84, 87] },
];

const metricLabels = ["WiFi", "Cost", "Community", "Walkability", "Safety", "Weather"];
const roles = ["Designer", "Developer", "Founder", "Creator", "Writer"];
const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 6.2A3.8 3.8 0 1 0 12 15.8 3.8 3.8 0 0 0 12 8.2Zm5.1-2.1a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    path: "M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v6h4v-6h3.2l.8-4h-4V9c0-.7.3-1 1-1Z",
  },
  {
    name: "X",
    href: "https://x.com/",
    path: "M4 4h4.8l3.7 5 4.4-5H21l-6.5 7.4L21 20h-4.8l-4-5.4L7.5 20H3l7.1-8.1L4 4Zm3.2 2 10.1 12h1.2L8.4 6H7.2Z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    path: "M4.8 8.7H9V20H4.8V8.7ZM6.9 4a2.3 2.3 0 1 1 0 4.6A2.3 2.3 0 0 1 6.9 4Zm4.2 4.7h4v1.5c.6-1 1.8-1.8 3.7-1.8 3 0 4.2 1.8 4.2 5.2V20h-4.2v-5.7c0-1.5-.5-2.4-1.7-2.4-1.3 0-1.9.9-1.9 2.4V20h-4.1V8.7Z",
  },
];
const roleMatches: Record<string, Array<{ name: string; image: string; fit: number }>> = {
  Designer: [
    { name: "Barcelona", image: barcelona, fit: 96 },
    { name: "Lisbon", image: lisbon, fit: 92 },
    { name: "Tokyo", image: tokyo, fit: 88 },
  ],
  Developer: [
    { name: "Tokyo", image: tokyo, fit: 95 },
    { name: "Bali", image: bali, fit: 91 },
    { name: "Dubai", image: dubai, fit: 86 },
  ],
  Founder: [
    { name: "Dubai", image: dubai, fit: 94 },
    { name: "Lisbon", image: lisbon, fit: 90 },
    { name: "Barcelona", image: barcelona, fit: 87 },
  ],
  Creator: [
    { name: "Bali", image: bali, fit: 97 },
    { name: "Barcelona", image: barcelona, fit: 91 },
    { name: "Tokyo", image: tokyo, fit: 86 },
  ],
  Writer: [
    { name: "Lisbon", image: lisbon, fit: 95 },
    { name: "Bali", image: bali, fit: 90 },
    { name: "Barcelona", image: barcelona, fit: 84 },
  ],
};

function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 0.82 });
    const tick = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(tick);
    };
    const frame = requestAnimationFrame(tick);
    lenis.on("scroll", ScrollTrigger.update);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);
}

function CountUp({ value }: { value: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const trigger = ScrollTrigger.create({
      trigger: element,
      start: "top 82%",
      once: true,
      onEnter: () => {
        const state = { value: 0 };
        gsap.to(state, {
          value,
          duration: 1.4,
          ease: "power3.out",
          onUpdate: () => setCount(Math.round(state.value)),
        });
      },
    });
    return () => trigger.kill();
  }, [value]);
  return <span ref={ref}>{count}</span>;
}

function Preloader() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setHidden(true), 2500);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <div className={`preloader ${hidden ? "preloader--hidden" : ""}`}>
      <div className="preload-map">
        <i className="pin pin-a" />
        <i className="pin pin-b" />
        <i className="pin pin-c" />
        <span className="route route-a" />
        <span className="route route-b" />
      </div>
      <img src={icon} alt="" className="preload-icon" />
      <div className="loader-dots">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

function WorldMap() {
  return (
    <div className="world-map" aria-hidden="true">
      <img className="map-image" src={worldMapImage} alt="" />
      {cities.map((city, index) => (
        <span className={`map-city map-city-${index}`} key={city.name}>{city.name}</span>
      ))}
    </div>
  );
}

function Hero() {
  const { scrollYProgress } = useScroll();
  const drift = useTransform(scrollYProgress, [0, 0.18], [0, 80]);
  return (
    <section className="hero" id="top">
      <WorldMap />
      <nav className="nav">
        <img src={logo} alt="Airbnb Nomad" />
        <div>
          <a href="#score">Score</a>
          <a href="#cities">Cities</a>
          <a href="#mobile">Mobile</a>
        </div>
      </nav>
      <motion.div className="hero-copy" style={{ y: drift }} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, duration: 0.8 }}>
        <p className="eyebrow">Airbnb Nomad</p>
        <h1>
          LIVE ANYWHERE.
          <span>BELONG EVERYWHERE.</span>
        </h1>
        <p>A lifestyle-first experience designed for people who work from everywhere.</p>
        <a href="#cities" className="primary-action">Explore Cities</a>
      </motion.div>
      <div className="floating-cards">
        {cities.slice(0, 3).map((city, index) => (
          <motion.article key={city.name} animate={{ y: [0, -14, 0] }} transition={{ duration: 4 + index, repeat: Infinity }}>
            <img src={city.image} alt="" />
            <strong>{city.name}</strong>
            <span>{city.score} Nomad Score</span>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="problem section-grid">
      <div className="problem-media">
        <div className="listing-card">
          <img src={bali} alt="" />
          <span>Entire loft in Bali</span>
          <strong>$84 night</strong>
          <small>4.91 rating</small>
        </div>
        <div className="video-tile">
          <video src={nomadCafeVideo} autoPlay muted loop playsInline preload="metadata" />
          <div>
            <span>Nomad Preview</span>
            <strong>See the rhythm before you arrive.</strong>
          </div>
        </div>
      </div>
      <div className="problem-copy">
        <p className="eyebrow">The shift</p>
        <h2 className="interactive-lines">
          <span>Airbnb helps you</span>
          <span>find a place to stay.</span>
          <span>Nomad helps you</span>
          <span>find a place to live.</span>
        </h2>
        <div className="life-dashboard">
          <article><span>Work zone</span><strong>Canggu Studio</strong></article>
          <article><span>Community</span><strong>14 events this week</strong></article>
          <article><span>Weekend</span><strong>Ubud retreat</strong></article>
        </div>
        <div className="nomad-insights">
          <span>WiFi verified</span>
          <span>4 coworking hubs</span>
          <span>28 people arriving</span>
        </div>
      </div>
    </section>
  );
}

function NomadScore() {
  return (
    <section className="score" id="score">
      <div className="section-heading">
        <p className="eyebrow">Nomad Score</p>
        <h2>Find cities that match your lifestyle.</h2>
      </div>
      <div className="score-grid">
        {cities.slice(0, 3).map((city) => (
          <article className="score-card" key={city.name}>
            <img src={city.image} alt="" />
            <div className="score-body">
              <span>{city.name}</span>
              <strong><CountUp value={city.score} /></strong>
              <small>Nomad Score</small>
              <div className="metrics">
                {metricLabels.map((label, index) => (
                  <p key={label}>
                    <span>{label}</span>
                    <i style={{ width: `${city.metrics[index]}%` }} />
                  </p>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function CityExplorer() {
  const [active, setActive] = useState(cities[0]);
  return (
    <section className="city-explorer" id="cities">
      <div className="section-heading">
        <p className="eyebrow">City explorer</p>
        <h2>Choose the rhythm your life needs next.</h2>
      </div>
      <div className="city-stage">
        <motion.img key={active.name} src={active.image} alt="" initial={{ scale: 1.08, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.55 }} />
        <div className="city-info">
          <span>{active.weather} / {active.cost}</span>
          <strong>{active.name}</strong>
          <p>{active.mood}</p>
          <small>{active.community}% community fit</small>
        </div>
      </div>
      <div className="city-tabs">
        {cities.map((city) => (
          <button className={active.name === city.name ? "active" : ""} key={city.name} onClick={() => setActive(city)} type="button">
            {city.name}
          </button>
        ))}
      </div>
    </section>
  );
}

function LifestyleMatch() {
  const [role, setRole] = useState("Designer");
  const matches = roleMatches[role];
  return (
    <section className="match section-grid">
      <div>
        <p className="eyebrow">Lifestyle match</p>
        <h2>What kind of life are you designing?</h2>
        <div className="role-grid">
          {roles.map((item) => (
            <button className={role === item ? "active" : ""} key={item} onClick={() => setRole(item)} type="button">{item}</button>
          ))}
        </div>
      </div>
      <div className="match-results">
        <span>Perfect matches for a {role}</span>
        {matches.map((match) => (
          <motion.article key={`${role}-${match.name}`} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <img src={match.image} alt="" />
            <strong>{match.name}</strong>
            <small>{match.fit}% fit</small>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Community() {
  return (
    <section className="community section-grid">
      <div>
        <p className="eyebrow">Community</p>
        <h2>Meet people before you arrive.</h2>
        <p className="copy">Events, coworking hubs, coffee shops, and local circles appear around your future neighborhood.</p>
      </div>
      <div className="community-map">
        <img src={community} alt="" />
        {["Coworking", "Coffee", "Dinner", "Founders", "Weekend"].map((pin, index) => (
          <span className={`community-pin pin-${index}`} key={pin}>{pin}</span>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience">
      <div className="experience-copy">
        <p className="eyebrow">The experience</p>
        <h2>THE WORLD BECOMES YOUR NEIGHBORHOOD.</h2>
        <blockquote>Imagine arriving in a new city already knowing where you'll work, who you'll meet, where you'll drink coffee, and where weekends begin.</blockquote>
      </div>
      <div className="story-stack">
        {[coworking, remoteWork, journey, adventure].map((image, index) => (
          <motion.img key={image} src={image} alt="" initial={{ y: 80 }} whileInView={{ y: 0 }} viewport={{ amount: 0.25 }} transition={{ duration: 0.8, delay: index * 0.08 }} />
        ))}
      </div>
    </section>
  );
}

function Globe() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.z = 4.3;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);
    const globe = new THREE.Mesh(
      new THREE.SphereGeometry(1.45, 64, 64),
      new THREE.MeshStandardMaterial({ color: 0xfff2ea, roughness: 0.6, metalness: 0.1, emissive: 0xff5a5f, emissiveIntensity: 0.06 }),
    );
    const wire = new THREE.Mesh(new THREE.SphereGeometry(1.47, 32, 32), new THREE.MeshBasicMaterial({ color: 0xff5a5f, wireframe: true, transparent: true, opacity: 0.14 }));
    scene.add(globe, wire);
    scene.add(new THREE.AmbientLight(0xffffff, 1.8));
    const light = new THREE.PointLight(0xff5a5f, 3, 10);
    light.position.set(3, 2, 4);
    scene.add(light);
    const animate = () => {
      globe.rotation.y += 0.0025;
      wire.rotation.y -= 0.001;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    const frame = requestAnimationFrame(animate);
    const resize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      mount.innerHTML = "";
    };
  }, []);
  return <div ref={mountRef} className="globe-canvas" />;
}

function Philosophy() {
  return (
    <section className="philosophy section-grid">
      <div>
        <p className="eyebrow">Design philosophy</p>
        <h2>Designed Around Freedom.</h2>
      </div>
      <div className="principles">
        {["Community", "Discovery", "Belonging", "Flexibility"].map((item, index) => (
          <article key={item}><span>0{index + 1}</span><strong>{item}</strong></article>
        ))}
      </div>
    </section>
  );
}

function Mobile() {
  const screens = [
    { label: "Discover", image: bali, title: "Bali", meta: "92 score", rows: ["Canggu studios", "Ubud weekend", "29 C"] },
    { label: "Community", image: community, title: "Before arrival", meta: "14 events", rows: ["Coffee circle", "Coworking pass", "Dinner tonight"] },
    { label: "Cities", image: lisbon, title: "Lisbon", meta: "$2,050/mo", rows: ["Walkable", "Creative hubs", "22 C"] },
    { label: "Profile", image: remoteWork, title: "Your rhythm", meta: "Founder", rows: ["Deep work", "Slow mornings", "Founders club"] },
  ];
  return (
    <section className="mobile" id="mobile">
      <p className="eyebrow">Mobile experience</p>
      <h2>Your city, community, and rhythm in one pocket.</h2>
      <div className="phones">
        {screens.map((screen, index) => (
          <motion.article key={screen.label} animate={{ y: [0, -16, 0] }} transition={{ duration: 5 + index, repeat: Infinity }}>
            <div className="phone-bar" />
            <img src={screen.image} alt="" />
            <span>{screen.label}</span>
            <strong>{screen.title}</strong>
            <small>{screen.meta}</small>
            <div className="phone-list">
              {screen.rows.map((row) => <i key={row}>{row}</i>)}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function SocialIcon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={path} />
    </svg>
  );
}

function FinalReveal() {
  return (
    <section className="final">
      <WorldMap />
      <Globe />
      <div>
        <p className="eyebrow">Final reveal</p>
        <h2>THIS ISN'T BOOKING. <span>IT'S DESIGNING A LIFE.</span></h2>
      </div>
    </section>
  );
}

function Footer() {
  const quickLinks = ["Nomad Score", "City Explorer", "Lifestyle Match", "Community", "Mobile"];
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <img src={logo} alt="Airbnb Nomad" />
          <p>Find a place to belong before you ever book the stay.</p>
          <a className="designed-by" href="https://saathvik-kalepu.vercel.app/" target="_blank" rel="noreferrer">
            <span>Designed by</span>
            <img src={skLogo} alt="SK" />
          </a>
        </div>
        <div className="footer-panel">
          <p className="eyebrow">Community CTA</p>
          <h2>Where would you live next?</h2>
          <div className="vote-row">
            {cities.map((city) => <button type="button" key={city.name}>{city.name}</button>)}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div>
          <span>Quick links</span>
          {quickLinks.map((item) => <a href={item === "Nomad Score" ? "#score" : item === "City Explorer" ? "#cities" : item === "Mobile" ? "#mobile" : "#top"} key={item}>{item}</a>)}
        </div>
        <div>
          <span>Social</span>
          {socialLinks.map((item) => (
            <a href={item.href} aria-label={item.name} target="_blank" rel="noreferrer" key={item.name}>
              <SocialIcon path={item.path} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useLenis();

  useEffect(() => {
    const elements = gsap.utils.toArray<HTMLElement>(".section-grid, .section-heading, .score-card, .city-stage, .phones, .principles");
    elements.forEach((element) => {
      gsap.fromTo(element, { opacity: 0, y: 70 }, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 82%" },
      });
    });
    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  const bg = useMemo(() => ({ backgroundImage: "radial-gradient(rgba(18,18,18,.08) 1px, transparent 1px)" }), []);

  return (
    <>
      <Preloader />
      <div className="texture" style={bg} />
      <main>
        <Hero />
        <Problem />
        <NomadScore />
        <CityExplorer />
        <LifestyleMatch />
        <Community />
        <Experience />
        <Philosophy />
        <Mobile />
        <FinalReveal />
        <Footer />
      </main>
    </>
  );
}
