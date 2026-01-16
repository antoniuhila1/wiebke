
import React from 'react';
import { 
  Hand, WifiOff, Zap, User, Heart, Home, Users, 
  Activity, Droplets, Moon, Compass, Coffee, FastForward, MessageCircle, Wind,
  Instagram, MapPin, Gift, Map, Building2
} from 'lucide-react';

const icons = {
  Hand, WifiOff, Zap, User, Heart, Home, Users,
  Activity, Droplets, Moon, Compass, Coffee, FastForward, MessageCircle, Wind,
  Instagram, MapPin, Gift, Map, Building2
};

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

const Icon: React.FC<IconProps> = ({ name, className, size = 24 }) => {
  const LucideIcon = (icons as any)[name];
  if (!LucideIcon) return null;
  return <LucideIcon className={className} size={size} />;
};

export default Icon;
