"use client"

const galleryImages = [
  { id: 1, query: "Italian pasta dish with fresh basil" },
  { id: 2, query: "Risotto with mushrooms and truffle" },
  { id: 3, query: "Fresh mozzarella and tomato salad" },
  { id: 4, query: "Tiramisu Italian dessert" },
  { id: 5, query: "Grilled fish with lemon" },
  { id: 6, query: "Italian wine and cheese board" },
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 md:py-24 bg-card/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Gallery</h2>
          <p className="text-muted-foreground text-lg">Feast your eyes on our culinary creations</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, idx) => (
            <div
              key={image.id}
              className="group relative h-64 rounded-lg overflow-hidden animate-scale-in"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <img
                src={`/.jpg?height=300&width=400&query=${encodeURIComponent(image.query)}`}
                alt={image.query}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
