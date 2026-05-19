import { Image as ImageIcon, Camera, Cpu, Youtube, FileText, Crosshair } from "lucide-react";

interface PlaceholderProps {
  label: string;
  type?: 'video' | 'cad' | 'photo' | 'dvr' | 'log' | 'youtube';
  aspectRatio?: string;
  className?: string;
}

export function Placeholder({ label, type = 'photo', aspectRatio = "aspect-video", className = "" }: PlaceholderProps) {
  const getIcon = () => {
    switch(type) {
      case 'video': return <Crosshair className="w-5 h-5 opacity-40 mb-2" />;
      case 'cad': return <Cpu className="w-5 h-5 opacity-40 mb-2" />;
      case 'dvr': return <ImageIcon className="w-5 h-5 opacity-40 mb-2" />;
      case 'log': return <FileText className="w-5 h-5 opacity-40 mb-2" />;
      case 'youtube': return <Youtube className="w-5 h-5 opacity-40 mb-2" />;
      default: return <Camera className="w-5 h-5 opacity-40 mb-2" />;
    }
  };

  return (
    <div className={`w-full bg-zinc-900/30 flex flex-col items-center justify-center text-zinc-500 rounded-md ${aspectRatio} ${className}`}>
      {getIcon()}
      <span className="text-xs px-4 text-center">{label}</span>
    </div>
  );
}