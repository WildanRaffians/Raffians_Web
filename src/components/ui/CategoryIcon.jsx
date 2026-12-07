import {
  Code2,
  Database,
  Layers,
  Wrench,
  Cpu,
  Globe,
  Smartphone,
  Terminal,
  Sparkles,
  Palette,
} from "lucide-react";

export default function CategoryIcon({ iconKey, className = "w-4 h-4" }) {
  switch (iconKey) {
    case "code":
      return <Code2 className={className} />;
    case "database":
      return <Database className={className} />;
    case "wrench":
      return <Wrench className={className} />;
    case "cpu":
      return <Cpu className={className} />;
    case "globe":
      return <Globe className={className} />;
    case "smartphone":
      return <Smartphone className={className} />;
    case "terminal":
      return <Terminal className={className} />;
    case "sparkles":
      return <Sparkles className={className} />;
    case "palette":
      return <Palette className={className} />;
    case "layers":
    default:
      return <Layers className={className} />;
  }
}
