import { MapPin, Users, Heart, Share2, DollarSign, TrendingUp } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Progress } from "../ui/progress";
import { Badge } from "../ui/badge";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface ArtistProfileProps {
  onNavigate: (page: string) => void;
}

export function ArtistProfile({ onNavigate }: ArtistProfileProps) {
  const portfolio = [
    {
      id: 1,
      title: "Abstract Emotions",
      image: "https://images.unsplash.com/photo-1717769165971-c81dfab13a1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhYnN0cmFjdCUyMGFydHxlbnwxfHx8fDE3Njc4MDgzMDJ8MA&ixlib=rb-4.1.0&q=80&w=400",
      price: "$450",
      likes: 124,
    },
    {
      id: 2,
      title: "Urban Dreams",
      image: "https://images.unsplash.com/photo-1545181824-24c265f8fd48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwaWxsdXN0cmF0aW9uJTIwYXJ0fGVufDF8fHx8MTc2NzgwMTU4NXww&ixlib=rb-4.1.0&q=80&w=400",
      price: "$320",
      likes: 98,
    },
    {
      id: 3,
      title: "Color Symphony",
      image: "https://images.unsplash.com/photo-1713817130945-586eb025c020?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmNvbG9yJTIwcGFpbnRpbmclMjBhcnR3b3JrfGVufDF8fHx8MTc2NzgxOTYyM3ww&ixlib=rb-4.1.0&q=80&w=400",
      price: "$280",
      likes: 156,
    },
    {
      id: 4,
      title: "Minimalist Spaces",
      image: "https://images.unsplash.com/photo-1545830384-3a2061eb44ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY3VscHR1cmUlMjBjb250ZW1wb3JhcnklMjBhcnR8ZW58MXx8fHwxNzY3Nzg1MzY5fDA&ixlib=rb-4.1.0&q=80&w=400",
      price: "$520",
      likes: 203,
    },
    {
      id: 5,
      title: "Nature's Palette",
      image: "https://images.unsplash.com/photo-1720217260759-cafa6de4e46b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwYWludGluZyUyMGNhbnZhc3xlbnwxfHx8fDE3Njc4MjA3NjZ8MA&ixlib=rb-4.1.0&q=80&w=400",
      price: "$380",
      likes: 167,
    },
    {
      id: 6,
      title: "Digital Renaissance",
      image: "https://images.unsplash.com/photo-1717769165971-c81dfab13a1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhYnN0cmFjdCUyMGFydHxlbnwxfHx8fDE3Njc4MDgzMDJ8MA&ixlib=rb-4.1.0&q=80&w=400",
      price: "$490",
      likes: 189,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Cover */}
      <div className="relative h-80 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/30">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80" />
      </div>

      {/* Profile Content */}
      <div className="max-w-7xl mx-auto px-4 -mt-32 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Profile Info */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <div className="text-center mb-6">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1593382067395-ace3045a1547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwb3J0cmFpdCUyMGNyZWF0aXZlfGVufDF8fHx8MTc2Nzc4NDIyNnww&ixlib=rb-4.1.0&q=80&w=400"
                  alt="Sofia Martinez"
                  className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-card shadow-lg"
                />
                <h1 className="text-3xl mb-2">Sofia Martinez</h1>
                <Badge className="mb-3">Abstract Painter</Badge>
                <div className="flex items-center justify-center gap-1 text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>Barcelona, Spain</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Followers</span>
                  <span className="font-semibold">2,345</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Artworks</span>
                  <span className="font-semibold">48</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-muted-foreground">Total Likes</span>
                  <span className="font-semibold">8.2K</span>
                </div>
              </div>

              <div className="space-y-3">
                <Button className="w-full gap-2">
                  <Users className="w-4 h-4" />
                  Follow Artist
                </Button>
                <Button variant="outline" className="w-full gap-2">
                  <Share2 className="w-4 h-4" />
                  Share Profile
                </Button>
              </div>

              {/* Bio */}
              <div className="mt-6 pt-6 border-t border-border">
                <h3 className="text-lg mb-3">About</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Contemporary abstract artist exploring the intersection of color, emotion, and
                  form. My work challenges traditional perspectives and invites viewers into a
                  world of vivid imagination.
                </p>
              </div>

              {/* Active Funding */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg">Active Campaign</h3>
                  <Badge variant="secondary" className="gap-1">
                    <TrendingUp className="w-3 h-3" />
                    Live
                  </Badge>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-semibold">$8,400 / $12,000</span>
                    </div>
                    <Progress value={70} className="h-2" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    New Solo Exhibition Project
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => onNavigate("crowdfunding")}
                  >
                    View Campaign
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Content - Portfolio */}
          <div className="lg:col-span-2">
            <Card className="p-6 mb-8">
              <h2 className="text-2xl mb-6">Portfolio</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {portfolio.map((artwork) => (
                  <Card
                    key={artwork.id}
                    className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => onNavigate("artwork")}
                  >
                    <div className="relative">
                      <ImageWithFallback
                        src={artwork.image}
                        alt={artwork.title}
                        className="w-full h-64 object-cover"
                      />
                      <button className="absolute top-3 right-3 w-9 h-9 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center hover:bg-card transition-colors">
                        <Heart className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg mb-3">{artwork.title}</h3>
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-semibold text-primary">
                          {artwork.price}
                        </span>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Heart className="w-4 h-4" />
                          <span>{artwork.likes}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
