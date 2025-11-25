"use client";

import { 
  Menu, 
  X, 
  Search, 
  Code, 
  Palette, 
  PenTool, 
  Video, 
  Music, 
  Camera, 
  Globe,
  Shield,
  Star,
  Users,
  Award,
  ChevronDown,
  CheckCircle,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Github
} from "lucide-react";

export function IconShowcase() {
  const icons = [
    { name: "Menu", component: <Menu /> },
    { name: "X", component: <X /> },
    { name: "Search", component: <Search /> },
    { name: "Code", component: <Code /> },
    { name: "Palette", component: <Palette /> },
    { name: "PenTool", component: <PenTool /> },
    { name: "Video", component: <Video /> },
    { name: "Music", component: <Music /> },
    { name: "Camera", component: <Camera /> },
    { name: "Globe", component: <Globe /> },
    { name: "Shield", component: <Shield /> },
    { name: "Star", component: <Star /> },
    { name: "Users", component: <Users /> },
    { name: "Award", component: <Award /> },
    { name: "ChevronDown", component: <ChevronDown /> },
    { name: "CheckCircle", component: <CheckCircle /> },
    { name: "Facebook", component: <Facebook /> },
    { name: "Twitter", component: <Twitter /> },
    { name: "Instagram", component: <Instagram /> },
    { name: "Linkedin", component: <Linkedin /> },
    { name: "Github", component: <Github /> },
  ];

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Icon Showcase</h2>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
        {icons.map((icon) => (
          <div 
            key={icon.name} 
            className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow"
          >
            <div className="text-blue-500 dark:text-blue-400 mb-2">
              {icon.component}
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {icon.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}