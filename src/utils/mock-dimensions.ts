import { Palette, Music, Theater, Sparkles, Dumbbell, Apple } from "lucide-react"

export const dimensions = [
  { 
    id: "art", 
    name: "Art Therapy", 
    icon: Palette, 
    color: "bg-red-100 border-red-200 text-red-700",
    description: "Express through colors" 
  },
  { 
    id: "music", 
    name: "Music Therapy", 
    icon: Music, 
    color: "bg-blue-100 border-blue-200 text-blue-700",
    description: "Healing through sound" 
  },
  { 
    id: "drama", 
    name: "Drama Therapy", 
    icon: Theater, 
    color: "bg-purple-200 border-purple-200 text-purple-700",
    description: "Explore through roleplay" 
  },
  { 
    id: "spiritual", 
    name: "Spirituality", 
    icon: Sparkles, 
    color: "bg-yellow-100 border-yellow-200 text-yellow-700",
    description: "Inner connection" 
  },
  { 
    id: "physical", 
    name: "Physical Exercise", 
    icon: Dumbbell, 
    color: "bg-green-100 border-green-200 text-green-700",
    description: "Movement and energy" 
  },
  { 
    id: "nutrition", 
    name: "Nutrition", 
    icon: Apple, 
    color: "bg-orange-100 border-orange-200 text-orange-700",
    description: "Mindful eating" 
  }
]