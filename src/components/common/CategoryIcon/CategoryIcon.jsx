"use client";

import { Globe, Package, Search, Settings } from "lucide-react";

export default function CategoryIcon({ type, size = 20 }) {
  switch (type) {
    case "settings":
      return <Settings size={size} />;
    case "package":
      return <Package size={size} />;
    case "globe":
      return <Globe size={size} />;
    default:
      return <Search size={size} />;
  }
}
