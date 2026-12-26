"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowDown, ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";
import EnquiryForm from "./EnquiryForm";
import AcademyPhotoCarousel from "./AcademyPhotoCarousel";
import { academy, approach, branches } from "@/data/academy";

gsap.registerPlugin(ScrollTrigger);

export default function HomeExperience() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", { y: 100, opacity: 0, rotate: 2, duration: 1.05, stagger: 0.12, ease: "power4.out" });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, { y: 70, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 82%", once: true } });
      });
      gsap.to(".water-ring", { rotation: 20, y: -25, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 1.2 } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="experience">
      <section className="hero">
        <div className="hero-grain" />
        <div className="water-ring ring-one" /><div className="water-ring ring-two" />
        <div className="hero-content">
          <p className="hero-kicker">Dolphin Academy · Gota</p>
          <h1 aria-label="Learn deeper. Dream bigger. Go further.">
            <span className="hero-line">LEARN DEEPER.</span>
            <span className="hero-line">DREAM BIGGER.</span>
            <span className="hero-line coral">GO FURTHER.</span>
          </h1>
          <p className="hero-copy">Discover a learning experience designed to build knowledge, confidence and a brighter future.</p>
          <div className="hero-actions">
            <Link href="/about" className="action-primary">EXPLORE DOLPHIN ACADEMY <ArrowRight size={17} /></Link>
            <Link href="/contact" className="action-ghost">ENQUIRE NOW</Link>
          </div>
        </div>
        <a href="#discover" className="scroll-cue"><span>SCROLL TO DISCOVER</span><ArrowDown size={16} /></a>
      </section>

      <section className="discover" id="discover">
        <div className="container-main">
          <div className="discover-heading" data-reveal>
            <p className="ocean-label">Discover Dolphin</p>
            <h2>MORE THAN<br /><em>JUST</em> LEARNING.</h2>
          </div>
          <div className="discover-editorial">
            <div data-reveal><AcademyPhotoCarousel /></div>
            <div className="editorial-copy" data-reveal>
              <p className="large-copy">A place to ask, understand and keep moving forward.</p>
              <p>Dolphin Academy brings school-level tuition and academic guidance to Gota, Ahmedabad, with a learning environment centred on clarity and steady progress.</p>
              <Link href="/about" className="text-link">ABOUT DOLPHIN <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="branch-network" id="branches">
        <div className="branch-heading container-main" data-reveal>
          <p className="ocean-label">Dolphin Academy · Ahmedabad</p>
          <h2>LEARNING,<br /><em>CLOSER TO YOU.</em></h2>
          <p>Official Dolphin Academy posts list locations across Ahmedabad. Ask us to confirm the current address and availability at the branch you have in mind.</p>
        </div>
        <div className="branch-map container-main" data-reveal>
          <svg className="branch-lines" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
            <path d="M500 250 C390 170 280 120 150 100" />
            <path d="M500 250 C450 155 450 100 430 75" />
            <path d="M500 250 C625 165 740 105 850 110" />
            <path d="M500 250 C650 320 740 370 845 395" />
            <path d="M500 250 C410 330 300 380 175 400" />
          </svg>
          <div className="branch-center">
            <span className="branch-pin"><MapPin size={24} /></span>
            <span className="branch-tag">KNOWN ADDRESS</span>
            <h3>Vandematram<br />· Gota</h3>
            <p>{academy.address}</p>
            <a href={academy.mapsUrl} target="_blank" rel="noopener noreferrer">GET DIRECTIONS <ArrowRight size={14} /></a>
          </div>
          {branches.filter((branch) => !branch.featured).map((branch, index) => (
            <a
              className={`branch-node branch-node-${index + 1}`}
              key={branch.name}
              href={`https://wa.me/${academy.phone}?text=${encodeURIComponent(`Hello Dolphin Academy, I would like to enquire about the ${branch.name} branch.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ask Dolphin Academy about the ${branch.name} branch on WhatsApp`}
            >
              <MapPin size={16} />
              <span><strong>{branch.name}</strong><small>{branch.area} · ask for details</small></span>
              <ArrowRight size={14} className="branch-node-arrow" />
            </a>
          ))}
        </div>
        <div className="branch-foot container-main">
          <span>Branch locations listed in official Facebook posts</span>
          <a href={academy.facebookUrl} target="_blank" rel="noopener noreferrer">VIEW FACEBOOK <ArrowRight size={14} /></a>
        </div>
      </section>

      <section className="journey">
        <div className="journey-title container-main" data-reveal>
          <p className="ocean-label">The learning journey</p>
          <h2>LEARNING THAT<br />BUILDS <em>CONFIDENCE.</em></h2>
        </div>
        <div className="journey-track container-main">
          {approach.map((step, index) => (
            <article className="journey-step" key={step.number} data-reveal>
              <div className={`step-mark step-${index + 1}`}><span>{step.number}</span></div>
              <div><h3>{step.title}</h3><p>{step.text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="people-experience">
        <div className="people-word" aria-hidden="true">PEOPLE</div>
        <div className="container-main people-grid">
          <div className="people-copy" data-reveal>
            <p className="ocean-label">The faculty experience</p>
            <h2>GREAT TEACHERS.<br />STRONGER<br /><em>FOUNDATIONS.</em></h2>
          </div>
          <div className="faculty-placeholder" data-reveal>
            <div className="silhouette"><span /></div>
            <div>
              <p>More than just explanations.</p>
              <h3>THE PEOPLE BEHIND THE LEARNING.</h3>
              <span>Behind every understood concept is the guidance that makes it clear. From Science to Social Science, discover an approach to teaching that puts understanding, curiosity and academic development first.</span>
              <p className="faculty-subheading">Meet the educators who guide students through their academic journey.</p>
              <span>Faculty names, qualifications and subject expertise will be published after confirmation.</span>
              <Link href="/faculty">MEET THE FACULTY <ArrowRight size={15} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="milestone">
        <div className="milestone-panel" data-reveal>
          <p className="ocean-label">Achievements</p>
          <h2>EVERY CONCEPT<br />LEARNED IS A<br /><em>STEP FORWARD.</em></h2>
          <p>At Dolphin Academy, progress begins with understanding. From mastering challenging Science concepts to developing stronger academic foundations in Social Science, every step forward deserves recognition.</p>
          <p className="milestone-subtitle">Academic highlights</p>
          <ul className="milestone-highlights">
            <li>Student achievements</li>
            <li>Academic milestones</li>
            <li>Learning progress</li>
            <li>Examination accomplishments</li>
          </ul>
          <h3 className="milestone-verification">REAL STUDENTS. REAL PROGRESS. REAL ACHIEVEMENTS.</h3>
          <p>Only verified academic achievements and student accomplishments will be showcased here.</p>
          <Link href="/achievements" className="light-link">VIEW ACHIEVEMENTS <ArrowRight size={16} /></Link>
        </div>
        <div className="milestone-art" aria-hidden="true"><div className="sun-disc" /><div className="achievement-arc" /></div>
      </section>

      <section className="gallery-experience">
        <div className="container-main">
          <div className="gallery-heading" data-reveal>
            <p className="ocean-label">Inside Dolphin</p>
            <h2>MORE THAN<br />A CLASSROOM.<br />A PLACE TO <em>GROW.</em></h2>
            <p className="gallery-intro">Get a glimpse into the learning environment at Dolphin Academy. Explore the classrooms, teaching sessions, academic activities and everyday moments that make up the Dolphin Academy experience.</p>
          </div>
          <div className="gallery-canvas" data-reveal>
            <div className="gallery-panel panel-one">
              <span>01</span>
              <div><h3>The Learning Space</h3><p>A closer look at the academy and its learning environment.</p></div>
            </div>
            <div className="gallery-panel panel-two">
              <span>02</span>
              <div><h3>Teaching in Action</h3><p>Discover how academic concepts come to life through classroom learning.</p></div>
            </div>
            <div className="gallery-panel panel-three">
              <span>03</span>
              <div><h3>Everyday Moments</h3><p>The people, activities and experiences behind the Dolphin Academy journey.</p></div>
            </div>
          </div>
          <p className="gallery-note">Every frame tells a story. Real academy photographs and learning moments will be featured here.</p>
          <Link href="/gallery" className="text-link gallery-link">ENTER THE GALLERY <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="admission">
        <div className="admission-orbit" aria-hidden="true" />
        <div className="container-main admission-grid">
          <div data-reveal><p className="ocean-label">Your next move</p><h2>READY TO<br />MAKE YOUR<br /><em>NEXT MOVE?</em></h2></div>
          <div className="admission-form" data-reveal>
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section className="contact-ribbon">
        <div className="container-main">
          <p>Dolphin Academy · Gota, Ahmedabad</p>
          <a href={`tel:+${academy.phone}`}><Phone size={18} /> {academy.phoneDisplay}</a>
          <a href={academy.mapsUrl} target="_blank" rel="noopener noreferrer">ELITE ONE13 · GET DIRECTIONS <ArrowRight size={15} /></a>
        </div>
      </section>

      <a href={`https://wa.me/${academy.phone}`} target="_blank" rel="noopener noreferrer" aria-label="Enquire on WhatsApp" className="whatsapp-orb"><MessageCircle size={24} /></a>
    </div>
  );
}
