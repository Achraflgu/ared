import { ArrowRight, Users, TrendingUp, DollarSign, Sparkles, Heart, Eye } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredArtists = [
    {
      id: 1,
      name: "Sofia Martinez",
      category: "Abstract Painter",
      image: "https://images.unsplash.com/photo-1593382067395-ace3045a1547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwb3J0cmFpdCUyMGNyZWF0aXZlfGVufDF8fHx8MTc2Nzc4NDIyNnww&ixlib=rb-4.1.0&q=80&w=400",
      followers: "2.3K",
    },
    {
      id: 2,
      name: "James Chen",
      category: "Digital Artist",
      image: "https://images.unsplash.com/photo-1720217260759-cafa6de4e46b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwYWludGluZyUyMGNhbnZhc3xlbnwxfHx8fDE3Njc4MjA3NjZ8MA&ixlib=rb-4.1.0&q=80&w=400",
      followers: "1.8K",
    },
    {
      id: 3,
      name: "Maya Williams",
      category: "Sculptor",
      image: "https://images.unsplash.com/photo-1545830384-3a2061eb44ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY3VscHR1cmUlMjBjb250ZW1wb3JhcnklMjBhcnR8ZW58MXx8fHwxNzY3Nzg1MzY5fDA&ixlib=rb-4.1.0&q=80&w=400",
      followers: "3.1K",
    },
  ];

  const featuredArtworks = [
    {
      id: 1,
      title: "Sunset Dreams",
      artist: "Sofia Martinez",
      image: "https://images.unsplash.com/photo-1717769165971-c81dfab13a1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhYnN0cmFjdCUyMGFydHxlbnwxfHx8fDE3Njc4MDgzMDJ8MA&ixlib=rb-4.1.0&q=80&w=600",
      price: "$450",
      likes: 124,
    },
    {
      id: 2,
      title: "Digital Horizons",
      artist: "James Chen",
      image: "https://images.unsplash.com/photo-1545181824-24c265f8fd48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwaWxsdXN0cmF0aW9uJTIwYXJ0fGVufDF8fHx8MTc2NzgwMTU4NXww&ixlib=rb-4.1.0&q=80&w=600",
      price: "$320",
      likes: 98,
    },
    {
      id: 3,
      title: "Watercolor Serenity",
      artist: "Emma Taylor",
      image: "https://images.unsplash.com/photo-1713817130945-586eb025c020?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmNvbG9yJTIwcGFpbnRpbmclMjBhcnR3b3JrfGVufDF8fHx8MTc2NzgxOTYyM3ww&ixlib=rb-4.1.0&q=80&w=600",
      price: "$280",
      likes: 156,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/20 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent">
                <Sparkles className="w-4 h-4 text-accent-foreground" />
                <span className="text-sm text-accent-foreground">Platform for Emerging Artists</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Empowering Emerging Artists
              </h1>
              <p className="text-xl text-muted-foreground">
                ARED combines social networking, e-commerce, and crowdfunding to help artists gain
                visibility, build a community, and finance their creative projects.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="gap-2" onClick={() => onNavigate("gallery")}>
                  Join as Artist
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => onNavigate("gallery")}
                >
                  Discover Art
                </Button>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1720217260759-cafa6de4e46b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwYWludGluZyUyMGNhbnZhc3xlbnwxfHx8fDE3Njc4MjA3NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Artist painting"
                className="w-full h-[500px] object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section className="py-16 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="p-8 border-2 border-destructive/20 bg-destructive/5">
              <h3 className="text-2xl mb-4 text-destructive">The Challenge</h3>
              <p className="text-muted-foreground">
                Emerging artists struggle to gain visibility, connect with collectors, and secure
                funding for their projects. Traditional art markets are often inaccessible and
                exclusive.
              </p>
            </Card>
            <Card className="p-8 border-2 border-primary bg-primary/5">
              <h3 className="text-2xl mb-4 text-primary">Our Solution</h3>
              <p className="text-muted-foreground">
                ARED provides a unified platform where artists can showcase their work, connect with
                a global community, sell directly to collectors, and crowdfund ambitious projects.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Why Choose ARED?</h2>
            <p className="text-xl text-muted-foreground">
              Three powerful features in one platform
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl mb-3">Visibility</h3>
              <p className="text-muted-foreground">
                Showcase your portfolio to a global audience. Get discovered by collectors, galleries,
                and art enthusiasts.
              </p>
            </Card>
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-accent-foreground" />
              </div>
              <h3 className="text-2xl mb-3">Community</h3>
              <p className="text-muted-foreground">
                Build meaningful connections with fellow artists and supporters. Share your creative
                journey through live streams and social feeds.
              </p>
            </Card>
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-6">
                <DollarSign className="w-7 h-7 text-secondary-foreground" />
              </div>
              <h3 className="text-2xl mb-3">Funding</h3>
              <p className="text-muted-foreground">
                Sell your artwork directly and launch crowdfunding campaigns for ambitious projects.
                Keep more of what you earn.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Artists */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl mb-2">Featured Artists</h2>
              <p className="text-xl text-muted-foreground">Discover talented emerging creators</p>
            </div>
            <Button variant="outline" onClick={() => onNavigate("artists")}>
              View All Artists
            </Button>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredArtists.map((artist) => (
              <Card
                key={artist.id}
                className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => onNavigate("artist")}
              >
                <ImageWithFallback
                  src={artist.image}
                  alt={artist.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl mb-1">{artist.name}</h3>
                  <p className="text-muted-foreground mb-3">{artist.category}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{artist.followers} followers</span>
                    </div>
                    <Button size="sm" variant="outline">
                      Follow
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Artworks */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl mb-2">Featured Artworks</h2>
              <p className="text-xl text-muted-foreground">Explore unique pieces from our artists</p>
            </div>
            <Button variant="outline" onClick={() => onNavigate("gallery")}>
              View Gallery
            </Button>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredArtworks.map((artwork) => (
              <Card
                key={artwork.id}
                className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => onNavigate("artwork")}
              >
                <div className="relative">
                  <ImageWithFallback
                    src={artwork.image}
                    alt={artwork.title}
                    className="w-full h-72 object-cover"
                  />
                  <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center hover:bg-card transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-6">
                  <h3 className="text-xl mb-1">{artwork.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">by {artwork.artist}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-semibold text-primary">{artwork.price}</span>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Heart className="w-4 h-4" />
                      <span>{artwork.likes}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary to-primary/80">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl text-white mb-6">
            Ready to Start Your Artistic Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of emerging artists who are building their careers on ARED
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              variant="secondary"
              className="gap-2"
              onClick={() => onNavigate("pricing")}
            >
              Join as Artist
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 text-white border-white/30 hover:bg-white/20"
              onClick={() => onNavigate("gallery")}
            >
              Explore Artworks
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
