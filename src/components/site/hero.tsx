"use client";

import { Model } from "@/components/models/model";
import { drawGlobe } from "@/components/models/globe";
import { hero } from "@/content/home";

export function HeroGlobe() {
  return <Model draw={drawGlobe} label={hero.model} className="absolute inset-0" />;
}
