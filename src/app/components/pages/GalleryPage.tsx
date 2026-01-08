import { useState } from "react";
import { Search, SlidersHorizontal, Heart, Eye } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface GalleryPageProps {
  onNavigate: (page: string) => void;
}

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSort, setSelectedSort] = useState("popular");

  const categories = [
    { id: "all", label: "All Artworks" },
    { id: "painting", label: "Painting" },
    { id: "digital", label: "Digital Art" },
    { id: "sculpture", label: "Sculpture" },
    { id: "photography", label: "Photography" },
    { id: "mixed", label: "Mixed Media" },
  ];

  const sortOptions = [
    { id: "popular", label: "Most Popular" },
    { id: "recent", label: "Most Recent" },
    { id: "price-low", label: "Price: Low to High" },
    { id: "price-high", label: "Price: High to Low" },
  ];

  const artworks = [
    {
      id: 1,
      title: "Abstract Emotions",
      artist: "Sofia Martinez",
      category: "painting",
      image: "https://images.unsplash.com/photo-1717769165971-c81dfab13a1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhYnN0cmFjdCUyMGFydHxlbnwxfHx8fDE3Njc4MDgzMDJ8MA&ixlib=rb-4.1.0&q=80&w=600",
      price: "$450",
      likes: 124,
      views: "2.3K",
    },
    {
      id: 2,
      title: "Digital Horizons",
      artist: "James Chen",
      category: "digital",
      image: "https://images.unsplash.com/photo-1545181824-24c265f8fd48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwaWxsdXN0cmF0aW9uJTIwYXJ0fGVufDF8fHx8MTc2NzgwMTU4NXww&ixlib=rb-4.1.0&q=80&w=600",
      price: "$320",
      likes: 98,
      views: "1.8K",
    },
    {
      id: 3,
      title: "Watercolor Dreams",
      artist: "Emma Taylor",
      category: "painting",
      image: "https://images.unsplash.com/photo-1713817130945-586eb025c020?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmNvbG9yJTIwcGFpbnRpbmclMjBhcnR3b3JrfGVufDF8fHx8MTc2NzgxOTYyM3ww&ixlib=rb-4.1.0&q=80&w=600",
      price: "$280",
      likes: 156,
      views: "3.1K",
    },
    {
      id: 4,
      title: "Sculptural Form",
      artist: "Maya Williams",
      category: "sculpture",
      image: "https://images.unsplash.com/photo-1545830384-3a2061eb44ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY3VscHR1cmUlMjBjb250ZW1wb3JhcnklMjBhcnR8ZW58MXx8fHwxNzY3Nzg1MzY5fDA&ixlib=rb-4.1.0&q=80&w=600",
      price: "$890",
      likes: 203,
      views: "4.5K",
    },
    {
      id: 5,
      title: "Canvas Study",
      artist: "Sofia Martinez",
      category: "painting",
      image: "https://images.unsplash.com/photo-1720217260759-cafa6de4e46b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwYWludGluZyUyMGNhbnZhc3xlbnwxfHx8fDE3Njc4MjA3NjZ8MA&ixlib=rb-4.1.0&q=80&w=600",
      price: "$520",
      likes: 187,
      views: "2.7K",
    },
    {
      id: 6,
      title: "Modern Fusion",
      artist: "James Chen",
      category: "digital",
      image: "https://images.unsplash.com/photo-1717769165971-c81dfab13a1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhYnN0cmFjdCUyMGFydHxlbnwxfHx8fDE3Njc4MDgzMDJ8MA&ixlib=rb-4.1.0&q=80&w=600",
      price: "$420",
      likes: 142,
      views: "2.1K",
    },
    {
      id: 7,
      title: "Chromatic Waves",
      artist: "Emma Taylor",
      category: "painting",
      image: "https://images.unsplash.com/photo-1713817130945-586eb025c020?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmNvbG9yJTIwcGFpbnRpbmclMjBhcnR3b3JrfGVufDF8fHx8MTc2NzgxOTYyM3ww&ixlib=rb-4.1.0&q=80&w=600",
      price: "$380",
      likes: 169,
      views: "2.9K",
    },
    {
      id: 8,
      title: "Urban Expression",
      artist: "David Park",
      category: "mixed",
      image: "https://images.unsplash.com/photo-1545181824-24c265f8fd48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwaWxsdXN0cmF0aW9uJTIwYXJ0fGVufDF8fHx8MTc2NzgwMTU4NXww&ixlib=rb-4.1.0&q=80&w=600",
      price: "$550",
      likes: 195,
      views: "3.4K",
    },
    {
      id: 9,
      title: "Minimalist Vision",
      artist: "Maya Williams",
      category: "sculpture",
      image: "https://images.unsplash.com/photo-1545830384-3a2061eb44ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY3VscHR1cmUlMjBjb250ZW1wb3JhcnklMjBhcnR8ZW58MXx8fHwxNzY3Nzg1MzY5fDA&ixlib=rb-4.1.0&q=80&w=600",
      price: "$720",
      likes: 211,
      views: "3.8K",
    },
  ];

  const filteredArtworks =
    selectedCategory === "all"
      ? artworks
      : artworks.filter((art) => art.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl mb-2">Artwork Gallery</h1>
          <p className="text-xl text-muted-foreground">
            Discover unique pieces from emerging artists around the world
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="p-6 mb-8">
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search artworks, artists..."
                className="pl-10"
              />
            </div>
            <div className="flex gap-3">
              <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className="flex-1 px-4 py-2 rounded-lg border border-border bg-input-background"
              >
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
              <Button variant="outline" className="gap-2">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </Button>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                className="cursor-pointer px-4 py-2 hover:bg-primary/10 transition-colors"
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.label}
              </Badge>
            ))}
          </div>
        </Card>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredArtworks.length} artwork{filteredArtworks.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredArtworks.map((artwork) => (
            <Card
              key={artwork.id}
              className="group overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => onNavigate("artwork")}
            >
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <Button size="sm" variant="secondary" className="gap-2">
                      <Eye className="w-4 h-4" />
                      View
                    </Button>
                    <Button size="sm" variant="secondary">
                      Buy Now
                    </Button>
                  </div>
                </div>
                <button className="absolute top-3 right-3 w-9 h-9 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center hover:bg-card transition-colors">
                  <Heart className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5">
                <h3 className="text-lg mb-1 group-hover:text-primary transition-colors">
                  {artwork.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">by {artwork.artist}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-semibold text-primary">{artwork.price}</span>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      <span>{artwork.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{artwork.views}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center">
          <Button variant="outline" size="lg">
            Load More Artworks
          </Button>
        </div>
      </div>
    </div>
  );
}
