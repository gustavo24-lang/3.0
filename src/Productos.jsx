import { Search } from "lucide-react"
import React, { useState } from "react"

const products = [
  {
    id: 1,
    name: "Te Verde Organico",
    category: "Hierbas Medicinales",
    description: "Te verde de cultivo organico, rico en antioxidantes",
    image: "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dGUlMjB2ZXJkZXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 2,
    name: "Aceite de Lavanda",
    category: "Aceites Esenciales",
    description: "Aceite esencial puro de lavanda para relajacion",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?q=80&w=718&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    name: "Vitamina C Natural",
    category: "Suplementos",
    description: "Suplemento de vitamina C extraida de acerola",
    image: "https://images.unsplash.com/photo-1648139347040-857f024f8da4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    name: "Crema Facial de Aloe",
    category: "Cosmetica Natural",
    description: "Crema hidratante con aloe vera organico",
    image: "https://images.unsplash.com/photo-1736752346246-61f4daedfde0?q=80&w=683&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 5,
    name: "Manzanilla Orgánica",
    category: "hierbas medicinales",
    description: "flores de manzanilla para infusiones relajantes",
    image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dGV8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 6,
    name: "Aceite de eucalipto",
    category: "aceites esenciales",
    description: "Aceite esencial de eucalipto para vias respiratorias",
    image: "https://images.unsplash.com/photo-1624454002302-36b824d7bd0a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 7,
    name: "Omega 3 Vegetal",
    category: "Suplementos",
    description: "Omega 3 de origen vegetal de algas marinas",
    image: "https://images.unsplash.com/photo-1624362772755-4d5843e67047?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 8,
    name: "Jabon de Calendula",
    category: "Cosmetica Natural",
    description: "Jabon artesanal con extracto de calendula",
    image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8amFib258ZW58MHx8MHx8fDA%3D",
  },
]

const categories = ["Todas", ...Array.from(new Set(products.map((p) => p.category)))]

export function ProductGrid() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Todas")

  const filteredProducts = products.filter((product) => {
    const lowerCaseSearchTerm = searchTerm.toLowerCase()
    const matchesSearch =
      product.name.toLowerCase().includes(lowerCaseSearchTerm) ||
      product.description.toLowerCase().includes(lowerCaseSearchTerm) || 
      product.category.toLowerCase().includes(lowerCaseSearchTerm)

    const matchesCategory = selectedCategory === "Todas" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <section className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12 "
            />
          </div>

          <div className="flex flex-wrap gap-4">
            {categories.map((category) => (
              <button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="rounded-full p-1 hover:scale-105 hover:bg-amber-700 hover:text-amber-50 transition-all duration-75"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">No se encontraron productos que coincidan con tu búsqueda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow rounded-2xl bg-amber-50">
                <div className="aspect-square overflow-hidden bg-muted">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover p-1.5 hover:scale-105 transition-transform rounded-2xl duration-300"
                  />
                </div>
                <div className="p-1.5">
                  <span variant="secondary" className="w-fit mb-2">
                    {product.category}
                  </span>
                  <h2 className="text-lg">{product.name}</h2>
                  <p>{product.description}</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-primary">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}