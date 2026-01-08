import { Heart, Share2, ShoppingCart, Eye, ArrowLeft, User } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface ArtworkDetailsProps {
  onNavigate: (page: string) => void;
}

export function ArtworkDetails({ onNavigate }: ArtworkDetailsProps) {
  const relatedArtworks = [
    {
      id: 1,
      title: "Color Symphony",
      image: "https://images.unsplash.com/photo-1713817130945-586eb025c020?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmNvbG9yJTIwcGFpbnRpbmclMjBhcnR3b3JrfGVufDF8fHx8MTc2NzgxOTYyM3ww&ixlib=rb-4.1.0&q=80&w=400",
      price: "$380",
    },
    {
      id: 2,
      title: "Urban Dreams",
      image: "https://images.unsplash.com/photo-1545181824-24c265f8fd48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwaWxsdXN0cmF0aW9uJTIwYXJ0fGVufDF8fHx8MTc2NzgwMTU4NXww&ixlib=rb-4.1.0&q=80&w=400",
      price: "$420",
    },
    {
      id: 3,
      title: "Minimalist Form",
      image: "https://images.unsplash.com/photo-1545830384-3a2061eb44ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY3VscHR1cmUlMjBjb250ZW1wb3JhcnklMjBhcnR8ZW58MXx8fHwxNzY3Nzg1MzY5fDA&ixlib=rb-4.1.0&q=80&w=400",
      price: "$720",
    },
  ];

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <Button
          variant="ghost"
          className="gap-2 mb-6"
          onClick={() => onNavigate("gallery")}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Gallery
        </Button>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Left - Image */}
          <div className="space-y-4">
            <Card className="overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1717769165971-c81dfab13a1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhYnN0cmFjdCUyMGFydHxlbnwxfHx8fDE3Njc4MDgzMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Abstract Emotions"
                className="w-full h-[600px] object-cover"
              />
            </Card>
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <Card
                  key={i}
                  className="overflow-hidden cursor-pointer hover:ring-2 ring-primary transition-all"
                >
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1717769165971-c81dfab13a1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhYnN0cmFjdCUyMGFydHxlbnwxfHx8fDE3Njc4MDgzMDJ8MA&ixlib=rb-4.1.0&q=80&w=200"
                    alt={`View ${i}`}
                    className="w-full h-20 object-cover"
                  />
                </Card>
              ))}
            </div>
          </div>

          {/* Right - Details */}
          <div className="space-y-6">
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl mb-2">Abstract Emotions</h1>
                  <Badge>Abstract Painting</Badge>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon">
                    <Heart className="w-5 h-5" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-3 text-muted-foreground mb-6">
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  <span>124 likes</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  <span>2.3K views</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Artist Info */}
            <Card
              className="p-5 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => onNavigate("artist")}
            >
              <div className="flex items-center gap-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1593382067395-ace3045a1547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwb3J0cmFpdCUyMGNyZWF0aXZlfGVufDF8fHx8MTc2Nzc4NDIyNnww&ixlib=rb-4.1.0&q=80&w=200"
                  alt="Sofia Martinez"
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-lg mb-1">Sofia Martinez</h3>
                  <p className="text-sm text-muted-foreground">Abstract Painter • Barcelona</p>
                </div>
                <Button variant="outline" size="sm">
                  View Profile
                </Button>
              </div>
            </Card>

            <Separator />

            {/* Description */}
            <div>
              <h3 className="text-xl mb-3">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                This captivating abstract painting explores the complex interplay between color and
                emotion. Using bold brushstrokes and a vibrant palette, the piece invites viewers to
                embark on a visual journey through layers of meaning and feeling.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Created with acrylic on canvas, this original artwork showcases contemporary abstract
                expressionism at its finest. Each viewing reveals new details and interpretations,
                making it a perfect centerpiece for collectors who appreciate thought-provoking art.
              </p>
            </div>

            <Separator />

            {/* Details */}
            <div>
              <h3 className="text-xl mb-4">Artwork Details</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2">
                  <span className="text-muted-foreground">Medium</span>
                  <span className="font-medium">Acrylic on Canvas</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-muted-foreground">Dimensions</span>
                  <span className="font-medium">36" × 48"</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-muted-foreground">Year</span>
                  <span className="font-medium">2025</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-muted-foreground">Framing</span>
                  <span className="font-medium">Unframed</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-muted-foreground">Authenticity</span>
                  <span className="font-medium">Certificate Included</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Price and Actions */}
            <div className="sticky bottom-0 bg-card p-6 rounded-xl border border-border">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Price</p>
                  <p className="text-3xl font-semibold text-primary">$450</p>
                </div>
                <Badge variant="secondary" className="text-sm">
                  Available
                </Badge>
              </div>
              <div className="flex gap-3">
                <Button className="flex-1 gap-2" size="lg">
                  <ShoppingCart className="w-5 h-5" />
                  Purchase Artwork
                </Button>
                <Button variant="outline" size="lg">
                  Make Offer
                </Button>
              </div>
              <p className="text-xs text-muted-foreground text-center mt-4">
                Secure checkout • Free shipping • 14-day return policy
              </p>
            </div>
          </div>
        </div>

        {/* Related Artworks */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl">More from this Artist</h2>
            <Button variant="outline" onClick={() => onNavigate("artist")}>
              View All
            </Button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedArtworks.map((artwork) => (
              <Card
                key={artwork.id}
                className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                <ImageWithFallback
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-5">
                  <h3 className="text-lg mb-3">{artwork.title}</h3>
                  <span className="text-xl font-semibold text-primary">{artwork.price}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
