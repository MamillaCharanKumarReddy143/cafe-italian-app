"use client"

export default function Hero() {
  return (
    <section className="relative h-96 md:h-[500px] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(/placeholder.svg?height=500&width=1200&query=Italian%20cafe%20interior%20with%20warm%20lighting)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        <div className="animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 text-balance drop-shadow-lg">Cafe Italian</h1>
          <p className="text-lg md:text-xl text-gray-100 mb-8 text-balance drop-shadow-md">
            Experience Authentic Italian Cuisine
          </p>
          <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/50 active:scale-95">
            Reserve a Table
          </button>
        </div>
      </div>
    </section>
  )
}
