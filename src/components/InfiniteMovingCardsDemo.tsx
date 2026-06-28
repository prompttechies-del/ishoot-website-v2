"use client";

import React from "react";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";

export default function InfiniteMovingCardsDemo() {
  return (
    <div className="py-16 sm:py-20 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground text-center mb-4">
          What Our <span className="text-primary">Clients Say</span>
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-foreground/80 text-center max-w-2xl mx-auto">
          Hear from creators and brands who've transformed their content with us
        </p>
      </div>

      {/* First Row - Moving Right */}
      <div className="mb-6 sm:mb-8">
        <InfiniteMovingCards
          items={testimonialsRow1}
          direction="right"
          speed="slow"
        />
      </div>

      {/* Second Row - Moving Left */}
      <div>
        <InfiniteMovingCards
          items={testimonialsRow2}
          direction="left"
          speed="slow"
        />
      </div>
    </div>
  );
}

const testimonialsRow1 = [
  {
    quote:
      "ishoot transformed our Instagram presence completely. Their reel production quality is unmatched, and our engagement skyrocketed by 300% within just two months.",
    name: "Riya Kapoor",
    title: "Lifestyle Creator",
  },
  {
    quote:
      "Working with ishoot was a game-changer for our brand. The attention to detail and creative storytelling in every reel captured our audience perfectly.",
    name: "Rahul Verma",
    title: "Startup Founder",
  },
  {
    quote:
      "The team's professionalism and creativity exceeded all expectations. Every video they produced went viral, bringing us thousands of new followers.",
    name: "Ananya Patel",
    title: "Fashion Influencer",
  },
  {
    quote:
      "From concept to delivery, ishoot delivered excellence. Their understanding of social media trends and algorithm optimization is phenomenal.",
    name: "Vikram Singh",
    title: "Digital Marketing Director",
  },
];

const testimonialsRow2 = [
  {
    quote:
      "I've worked with many production teams, but ishoot stands out. Their ability to capture authentic moments while maintaining cinematic quality is impressive.",
    name: "Neha Gupta",
    title: "Travel Vlogger",
  },
  {
    quote:
      "The ROI on our investment with ishoot was incredible. Not only did our content quality improve, but we also saw a direct increase in conversions.",
    name: "Rohan Desai",
    title: "E-commerce Brand Owner",
  },
  {
    quote:
      "Certified creators who truly understand what works on Instagram. Every reel they create is optimized for maximum reach and engagement.",
    name: "Anjali Singh",
    title: "Beauty Creator",
  },
  {
    quote:
      "Fast turnaround, exceptional quality, and creative brilliance. ishoot is our go-to partner for all short-form video content.",
    name: "Aditya Kumar",
    title: "Food & Beverage Brand Manager",
  },
];
