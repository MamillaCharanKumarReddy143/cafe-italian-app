"use client"

interface MenuItemProps {
  name: string
  description: string
  price: string
}

export default function MenuItem({ name, description, price }: MenuItemProps) {
  return (
    <div className="group p-4 rounded-lg bg-card hover:bg-card/80 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 cursor-pointer hover:-translate-y-1">
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <h4 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300 group-hover:scale-105 origin-left">
            {name}
          </h4>
          <p className="text-sm text-muted-foreground mt-1 group-hover:text-muted-foreground/80 transition-colors duration-300">
            {description}
          </p>
        </div>
        <span className="text-primary font-bold whitespace-nowrap group-hover:scale-110 transition-transform duration-300">
          {price}
        </span>
      </div>
    </div>
  )
}
