"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import TextAbout from "@/components/sections/about/TextAbout";
import FeatureCardNineteen from "@/components/sections/feature/FeatureCardNineteen";
import MetricCardOne from "@/components/sections/metrics/MetricCardOne";
import TestimonialCardFive from "@/components/sections/testimonial/TestimonialCardFive";
import FeatureCardTen from "@/components/sections/feature/FeatureCardTen";
import ContactText from "@/components/sections/contact/ContactText";
import FooterCard from "@/components/sections/footer/FooterCard";
import { Sparkles, Lightbulb, Zap, TrendingUp, Heart, Briefcase, Star, Award, Users, Target, Brain, Palette, Layout, Code, Rocket, Shield, Twitter, Linkedin, Instagram, Github, Check } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="medium"
      sizing="medium"
      background="circleGradient"
      cardStyle="layered-gradient"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Webild"
          navItems={[
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Work", id: "testimonials" },
            { name: "Contact", id: "contact" },
          ]}
          button={{ text: "Get Started", href: "#contact" }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Creative Solutions That Drive Results"
          description="We craft digital experiences that captivate audiences and transform businesses. From strategic vision to pixel-perfect execution, we deliver innovation at every step."
          tag="Award-Winning Agency"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "glowing-orb" }}
          kpis={[
            { value: "500+", label: "Projects Delivered" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "50M+", label: "Digital Impressions" },
          ]}
          enableKpiAnimation={true}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/a-vibrant-creative-workspace-showing-a-d-1773068075633-6a6571de.png?_wi=1"
          imageAlt="Creative design agency workspace"
          imagePosition="right"
          mediaAnimation="slide-up"
          buttons={[
            { text: "Start Your Project", href: "#contact" },
            { text: "View Our Work", href: "#testimonials" },
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          tag="About Webild"
          tagIcon={Lightbulb}
          tagAnimation="slide-up"
          title="We are a team of visionary creatives dedicated to transforming bold ideas into stunning digital realities that elevate brands and engage audiences worldwide."
          useInvertedBackground={false}
          buttons={[{ text: "Explore Our Story", href: "#" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardNineteen
          title="Our Creative Process"
          description="We follow a proven methodology that ensures every project delivers exceptional results through strategic planning, innovative design, and seamless execution."
          tag="How We Work"
          tagIcon={Zap}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              id: 1,
              tag: "Discovery",              title: "Strategy & Research",              subtitle: "Understanding your vision and market landscape",              description: "We dive deep into your business goals, target audience, and competitive landscape. Through comprehensive research and strategic workshops, we uncover insights that shape the foundation of your project. Our data-driven approach ensures every decision is purposeful and aligned with your objectives.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/a-strategic-consultation-scene-with-team-1773068073372-cac108f3.png?_wi=1",              imageAlt: "Strategy consultation session"
            },
            {
              id: 2,
              tag: "Creation",              title: "Design & Development",              subtitle: "Bringing concepts to life with precision",              description: "Our talented designers and developers collaborate seamlessly to create beautiful, functional digital experiences. We craft every interaction, visual element, and line of code with meticulous attention to detail. The result is a polished product that exceeds expectations and inspires action.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/a-designer-meticulously-executing-a-crea-1773068075374-e116795d.png?_wi=1",              imageAlt: "Design execution on workstation"
            },
            {
              id: 3,
              tag: "Success",              title: "Launch & Optimization",              subtitle: "Delivering excellence and continuous improvement",              description: "We don't just launch—we celebrate milestones and optimize continuously. Post-launch, we monitor performance, gather insights, and refine your digital presence. Our partnership doesn't end at delivery; we're committed to your ongoing success and growth.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/a-celebratory-moment-as-a-new-digital-pr-1773068075912-9f548e67.png?_wi=1",              imageAlt: "Successful project launch celebration"
            },
          ]}
          buttons={[{ text: "Let's Collaborate", href: "#contact" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardOne
          title="The Impact We Create"
          description="Measurable results that showcase the power of strategic creativity and digital innovation."
          tag="Our Achievements"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          gridVariant="uniform-all-items-equal"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          metrics={[
            {
              id: "1",              value: "500",              title: "Projects",              description: "Delivered across diverse industries and markets",              icon: Briefcase,
            },
            {
              id: "2",              value: "98",              title: "Satisfaction Rate",              description: "Our clients consistently rate us excellent",              icon: Star,
            },
            {
              id: "3",              value: "12",              title: "Years Experience",              description: "Building trust and delivering excellence",              icon: Award,
            },
            {
              id: "4",              value: "50",              title: "Team Members",              description: "Talented creatives passionate about innovation",              icon: Users,
            },
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="What Our Clients Say"
          description="Real testimonials from brands and businesses we've had the privilege to work with."
          tag="Client Success Stories"
          tagIcon={Heart}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "1",              name: "Sarah Chen, CEO of TechVenture",              date: "Date: 15 November 2024",              title: "Transformed Our Digital Presence",              quote: "Webild took our vision and delivered beyond expectations. The website they created perfectly captures our brand identity and has significantly increased our conversion rates. Their team's creativity and professionalism are unmatched.",              tag: "Enterprise",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/professional-headshot-of-a-confident-fem-1773068073094-bc8e54f3.png",              avatarAlt: "Sarah Chen",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/a-vibrant-creative-workspace-showing-a-d-1773068075633-6a6571de.png?_wi=2",              imageAlt: "TechVenture digital transformation"
            },
            {
              id: "2",              name: "Marcus Rodriguez, Founder of InnovateLab",              date: "Date: 22 October 2024",              title: "Creative Excellence at Every Turn",              quote: "Working with Webild was a game-changer for our startup. They understood our mission instantly and created a digital experience that resonates with our audience. The attention to detail and innovative approach set them apart from other agencies.",              tag: "Startup",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/professional-headshot-of-a-male-startup--1773068073119-3850dd29.png",              avatarAlt: "Marcus Rodriguez",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/a-strategic-consultation-scene-with-team-1773068073372-cac108f3.png?_wi=2",              imageAlt: "InnovateLab brand launch"
            },
            {
              id: "3",              name: "Jessica Williams, CMO of BrandCorp",              date: "Date: 08 September 2024",              title: "Strategic Partners in Growth",              quote: "Webild isn't just an agency—they're strategic partners who genuinely care about our success. Their insights on digital trends combined with their creative prowess helped us reach new heights. Highly recommended for any brand serious about digital excellence.",              tag: "Growth Stage",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/professional-headshot-of-a-female-market-1773068073299-d4848e62.png",              avatarAlt: "Jessica Williams",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/a-designer-meticulously-executing-a-crea-1773068075374-e116795d.png?_wi=2",              imageAlt: "BrandCorp digital strategy session"
            },
            {
              id: "4",              name: "David Kumar, Product Director at CloudSync",              date: "Date: 30 August 2024",              title: "Exceptional UX and Design Quality",              quote: "The user experience they designed for our platform is intuitive, beautiful, and conversion-focused. Every interaction feels deliberate and thoughtful. Webild's design team has a rare gift for balancing aesthetics with functionality.",              tag: "SaaS",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/professional-headshot-of-a-male-product--1773068075023-5b5d209e.png",              avatarAlt: "David Kumar",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/a-celebratory-moment-as-a-new-digital-pr-1773068075912-9f548e67.png?_wi=2",              imageAlt: "CloudSync platform launch"
            },
            {
              id: "5",              name: "Emma Thompson, Head of Marketing at StyleHub",              date: "Date: 14 July 2024",              title: "Brand Identity Brought to Life",              quote: "Webild captured our brand essence and translated it into a digital experience that speaks to our audience. The design is stunning, the functionality is flawless, and our engagement metrics have never been better. Thank you for elevating our brand!",              tag: "E-Commerce",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/professional-headshot-of-a-female-brand--1773068073585-b59e6c38.png",              avatarAlt: "Emma Thompson",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/a-vibrant-creative-workspace-showing-a-d-1773068075633-6a6571de.png?_wi=3",              imageAlt: "StyleHub brand redesign"
            },
            {
              id: "6",              name: "Robert Mitchell, Executive VP at FutureForward",              date: "Date: 28 June 2024",              title: "Partnership Built on Trust and Results",              quote: "Over the past three years, Webild has been instrumental in our digital transformation journey. From strategy to execution, they deliver consistently. Their team's professionalism and dedication to our success is what makes them truly special.",              tag: "Long-term Partner",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/professional-headshot-of-a-male-design-d-1773068073427-a61975b9.png",              avatarAlt: "Robert Mitchell",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/a-strategic-consultation-scene-with-team-1773068073372-cac108f3.png?_wi=3",              imageAlt: "FutureForward partnership milestone"
            },
          ]}
        />
      </div>

      <div id="advanced-features" data-section="advanced-features">
        <FeatureCardTen
          features={[
            {
              id: "1",              title: "Strategic Innovation",              description: "Every design decision is rooted in research, strategy, and a deep understanding of your business goals. We don't follow trends—we create them.",              media: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/a-strategic-consultation-scene-with-team-1773068073372-cac108f3.png?_wi=4",                imageAlt: "Strategic consultation"
              },
              items: [
                { icon: Target, text: "Goal-oriented strategies" },
                { icon: Brain, text: "Creative problem-solving" },
                { icon: Zap, text: "Data-driven insights" },
              ],
              reverse: false,
            },
            {
              id: "2",              title: "Pixel-Perfect Design",              description: "Our designers craft beautiful, intuitive interfaces that engage users and drive conversions. Every pixel is intentional.",              media: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/a-designer-meticulously-executing-a-crea-1773068075374-e116795d.png?_wi=3",                imageAlt: "Design execution"
              },
              items: [
                { icon: Palette, text: "Visual mastery" },
                { icon: Layout, text: "User-centered design" },
                { icon: Sparkles, text: "Modern aesthetics" },
              ],
              reverse: true,
            },
            {
              id: "3",              title: "Technical Excellence",              description: "We build with cutting-edge technologies that ensure performance, scalability, and longevity. Code quality is non-negotiable.",              media: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AiFq5E5gJWFwCx2xFZzo5KMPAj/a-celebratory-moment-as-a-new-digital-pr-1773068075912-9f548e67.png?_wi=3",                imageAlt: "Launch celebration"
              },
              items: [
                { icon: Code, text: "Clean, efficient code" },
                { icon: Rocket, text: "Performance optimized" },
                { icon: Shield, text: "Security first" },
              ],
              reverse: false,
            },
          ]}
          title="Why Brands Choose Webild"
          description="We combine strategic thinking with creative excellence to deliver digital experiences that drive real business results."
          tag="Our Advantages"
          tagIcon={Zap}
          tagAnimation="slide-up"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to transform your digital presence? Let's create something extraordinary together. Reach out today and let's discuss how Webild can elevate your brand."
          animationType="entrance-slide"
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          buttons={[
            { text: "Schedule a Consultation", href: "mailto:hello@webild.io" },
            { text: "View Our Portfolio", href: "#testimonials" },
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Webild"
          copyrightText="© 2025 Webild Creative Agency. All rights reserved."
          socialLinks={[
            { icon: Twitter, href: "https://twitter.com/webild", ariaLabel: "Twitter" },
            { icon: Linkedin, href: "https://linkedin.com/company/webild", ariaLabel: "LinkedIn" },
            { icon: Instagram, href: "https://instagram.com/webild", ariaLabel: "Instagram" },
            { icon: Github, href: "https://github.com/webild", ariaLabel: "GitHub" },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
