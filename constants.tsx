
import React from 'react';
import { 
  Home, 
  Building2, 
  Sparkles, 
  Truck, 
  HardHat, 
  Layers, 
  Grid, 
  Layout,
  Phone,
  MessageSquare,
  Clock,
  MapPin,
  Star
} from 'lucide-react';
import { Service, Review, GalleryItem } from './types';

export const BUSINESS_INFO = {
  name: "A.D Facility and Logistics Management",
  phone: "+233 24 712 8098",
  phoneRaw: "233247128098",
  address: "Close to Excel Community School, 18 Junction Road, Accra, Ghana",
  areasServed: "Accra",
  hours: "Closed · Opens 7:00 AM",
  rating: 4.8,
  reviewCount: 10,
};

export const SERVICES: Service[] = [
  {
    id: 'res',
    title: 'Residential Cleaning',
    description: 'Dusting, vacuuming, mopping, kitchen & bathroom sanitization for your home.',
    icon: 'home'
  },
  {
    id: 'comm',
    title: 'Commercial & Office Cleaning',
    description: 'Professional cleaning for offices, retail spaces, and commercial buildings.',
    icon: 'building'
  },
  {
    id: 'deep',
    title: 'Deep Cleaning',
    description: 'Intensive cleaning for baseboards, behind appliances, ovens, and refrigerators.',
    icon: 'sparkles'
  },
  {
    id: 'move',
    title: 'Move-In / Move-Out',
    description: 'Thorough cleaning before or after tenant changes to ensure a fresh start.',
    icon: 'truck'
  },
  {
    id: 'post',
    title: 'Post-Construction',
    description: 'Specialized removal of dust, debris, and construction residue.',
    icon: 'hardhat'
  },
  {
    id: 'carpet',
    title: 'Carpet & Upholstery',
    description: 'Fabric-safe and professional deep cleaning methods for all textiles.',
    icon: 'layers'
  },
  {
    id: 'floor',
    title: 'Floor Scrubbing',
    description: 'Restorative floor cleaning and scrubbing for various surface types.',
    icon: 'grid'
  },
  {
    id: 'window',
    title: 'High-Rise Window Cleaning',
    description: 'Safe and professional exterior window cleaning for tall buildings.',
    icon: 'window'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Samuel Mensah',
    rating: 5,
    comment: 'They clean well and work within their time range. Very efficient team!',
    date: '2 months ago'
  },
  {
    id: '2',
    name: 'Efua Appiah',
    rating: 5,
    comment: 'Very good in what they do, professional cleaning. Highly recommended.',
    date: '1 month ago'
  },
  {
    id: '3',
    name: 'David Boateng',
    rating: 4.8,
    comment: 'Very excellent and respectful… they leave your home and office looking beautiful with a nice smell.',
    date: '3 weeks ago'
  }
];

export const GALLERY: GalleryItem[] = [
  { id: 'g1', url: 'https://picsum.photos/seed/cleaning1/800/600', category: 'Residential', title: 'Living Room Deep Clean' },
  { id: 'g2', url: 'https://picsum.photos/seed/cleaning2/800/600', category: 'Commercial', title: 'Office Space Sanitization' },
  { id: 'g3', url: 'https://picsum.photos/seed/cleaning3/800/600', category: 'Post-Construction', title: 'Post-Renovation Cleanup' },
  { id: 'g4', url: 'https://picsum.photos/seed/cleaning4/800/600', category: 'Carpet', title: 'Sofa Steam Cleaning' },
  { id: 'g5', url: 'https://picsum.photos/seed/cleaning5/800/600', category: 'Commercial', title: 'Retail Floor Scrubbing' },
  { id: 'g6', url: 'https://picsum.photos/seed/cleaning6/800/600', category: 'Residential', title: 'Kitchen Sanitization' }
];

export const getIcon = (name: string, className?: string) => {
  switch (name) {
    case 'home': return <Home className={className} />;
    case 'building': return <Building2 className={className} />;
    case 'sparkles': return <Sparkles className={className} />;
    case 'truck': return <Truck className={className} />;
    case 'hardhat': return <HardHat className={className} />;
    case 'layers': return <Layers className={className} />;
    case 'grid': return <Grid className={className} />;
    case 'window': return <Layout className={className} />;
    case 'phone': return <Phone className={className} />;
    case 'whatsapp': return <MessageSquare className={className} />;
    case 'clock': return <Clock className={className} />;
    case 'map': return <MapPin className={className} />;
    case 'star': return <Star className={className} />;
    default: return <Sparkles className={className} />;
  }
};
