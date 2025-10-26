"use client"

import MenuItem from "./menu-item"

const menuCategories = [
  {
    title: "Appetizers",
    items: [
      { name: "Bruschetta al Pomodoro", description: "Toasted bread with tomatoes and basil", price: "$8" },
      { name: "Calamari Fritti", description: "Crispy fried squid with marinara sauce", price: "$12" },
      { name: "Caprese Salad", description: "Fresh mozzarella, tomatoes, and basil", price: "$10" },
      { name: "Arancini", description: "Golden fried risotto balls", price: "$9" },
    ],
  },
  {
    title: "Main Courses",
    items: [
      { name: "Pasta Carbonara", description: "Classic Roman pasta with eggs and pancetta", price: "$16" },
      { name: "Risotto ai Funghi", description: "Creamy mushroom risotto", price: "$18" },
      { name: "Osso Buco", description: "Braised veal shanks in white wine", price: "$28" },
      { name: "Branzino al Forno", description: "Baked Mediterranean sea bass", price: "$24" },
    ],
  },
  {
    title: "Desserts",
    items: [
      { name: "Tiramisu", description: "Classic Italian dessert with mascarpone", price: "$7" },
      { name: "Panna Cotta", description: "Silky vanilla cream with berry compote", price: "$8" },
      { name: "Gelato", description: "Authentic Italian ice cream", price: "$6" },
      { name: "Cannoli", description: "Crispy pastry with ricotta filling", price: "$6" },
    ],
  },
  {
    title: "Beverages",
    items: [
      { name: "Espresso", description: "Strong Italian coffee", price: "$3" },
      { name: "Cappuccino", description: "Espresso with steamed milk", price: "$4" },
      { name: "Italian Wine", description: "Selection of premium wines", price: "$8+" },
      { name: "Limoncello", description: "Traditional lemon liqueur", price: "$5" },
    ],
  },
]

export default function MenuSection() {
  return (
    <section id="menu" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Menu</h2>
          <p className="text-muted-foreground text-lg">Discover authentic Italian flavors</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {menuCategories.map((category, idx) => (
            <div key={idx} className="animate-fade-in-up" style={{ animationDelay: `${idx * 0.1}s` }}>
              <h3 className="text-2xl font-bold text-primary mb-6 group hover:text-primary/80 transition-colors duration-300">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.items.map((item, itemIdx) => (
                  <MenuItem key={itemIdx} {...item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
