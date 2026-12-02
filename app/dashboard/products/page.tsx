import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const products = [
  {
    sku: "SAL001",
    name: "Keratin Hair Treatment",
    altNames: ["Keratin Treatment", "Hair Smoothing Treatment"],
    description:
      "Professional keratin hair treatment designed to reduce frizz, smooth hair, and improve shine.",
    stock: 25,
    status: "ACTIVE",
    price: 8500,
    compareAt: 10000,
    brand: "L'Oreal",
    model: "Keratin Smooth",
    media: [
      {
        url: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800",
        type: "IMAGE",
      },
      {
        url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800",
        type: "IMAGE",
      },
      {
        url: "https://videos.pexels.com/video-files/3997383/3997383-hd_1920_1080_25fps.mp4",
        type: "VIDEO",
      },
    ],
  },

  {
    sku: "SAL002",
    name: "Argan Hair Oil",
    altNames: ["Hair Oil", "Moroccan Argan Oil"],
    description:
      "Nourishing argan hair oil that helps repair dry and damaged hair while adding a natural shine.",
    stock: 40,
    status: "ACTIVE",
    price: 3500,
    compareAt: 4200,
    brand: "Moroccanoil",
    model: "Treatment Original",
    media: [
      {
        url: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800",
        type: "IMAGE",
      },
      {
        url: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800",
        type: "IMAGE",
      },
    ],
  },

  {
    sku: "SAL003",
    name: "Professional Hair Dryer",
    altNames: ["Hair Dryer", "Blow Dryer"],
    description:
      "High-performance professional hair dryer with multiple heat and speed settings for salon and home use.",
    stock: 15,
    status: "ACTIVE",
    price: 12500,
    compareAt: 15000,
    brand: "Philips",
    model: "HP8108",
    media: [
      {
        url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800",
        type: "IMAGE",
      },
      {
        url: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=800",
        type: "IMAGE",
      },
    ],
  },

  {
    sku: "SAL004",
    name: "Hair Repair Shampoo",
    altNames: ["Repair Shampoo", "Damage Repair Shampoo"],
    description:
      "Gentle cleansing shampoo formulated to strengthen damaged hair and restore moisture.",
    stock: 50,
    status: "ACTIVE",
    price: 2800,
    compareAt: 3200,
    brand: "L'Oreal",
    model: "Total Repair 5",
    media: [
      {
        url: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800",
        type: "IMAGE",
      },
    ],
  },

  {
    sku: "SAL005",
    name: "Professional Hair Straightener",
    altNames: ["Hair Straightener", "Flat Iron"],
    description:
      "Professional ceramic hair straightener designed for smooth styling and long-lasting results.",
    stock: 12,
    status: "ACTIVE",
    price: 9500,
    compareAt: 11500,
    brand: "Philips",
    model: "HP8321",
    media: [
      {
        url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800",
        type: "IMAGE",
      },
      {
        url: "https://videos.pexels.com/video-files/3997383/3997383-hd_1920_1080_25fps.mp4",
        type: "VIDEO",
      },
    ],
  },

  {
    sku: "SAL006",
    name: "Hydrating Face Serum",
    altNames: ["Face Serum", "Hydration Serum"],
    description:
      "Lightweight hydrating face serum designed to improve skin moisture and leave skin feeling refreshed.",
    stock: 30,
    status: "ACTIVE",
    price: 4500,
    compareAt: 5500,
    brand: "The Ordinary",
    model: "Hyaluronic Acid 2% + B5",
    media: [
      {
        url: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800",
        type: "IMAGE",
      },
      {
        url: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800",
        type: "IMAGE",
      },
    ],
  },

  {
    sku: "SAL007",
    name: "Hair Styling Gel",
    altNames: ["Styling Gel", "Hair Gel"],
    description:
      "Long-lasting hair styling gel providing strong hold and a natural-looking finish.",
    stock: 0,
    status: "INACTIVE",
    price: 1800,
    compareAt: null,
    brand: "Gatsby",
    model: "Moving Rubber",
    media: [
      {
        url: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800",
        type: "IMAGE",
      },
    ],
  },

  {
    sku: "SAL008",
    name: "Professional Hair Brush",
    altNames: ["Hair Brush", "Styling Brush"],
    description:
      "Professional salon hair brush suitable for detangling, blow drying, and everyday styling.",
    stock: 35,
    status: "ACTIVE",
    price: 2200,
    compareAt: 2700,
    brand: "Tangle Teezer",
    model: "Professional Brush",
    media: [
      {
        url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800",
        type: "IMAGE",
      },
    ],
  },
]

// export default products



export default function DashboardProducts(){

    return(
        <div className="w-full h-full">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead></TableHead>
                        <TableHead>SKU</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Stock</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Compare At</TableHead>
                        <TableHead>Brand</TableHead>
                        <TableHead>Model</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {
                        products.map(
                            (item,index)=>{
                                return(
                                    <TableRow key={index}>
                                        <TableCell><img src={item.media[0].url} alt={item.name} className="w-12 aspect-square rounded-full"/></TableCell>
                                        <TableCell>{item.sku}</TableCell>
                                        <TableCell>{item.name}</TableCell>
                                        <TableCell>{item.stock}</TableCell>
                                        <TableCell>{item.status}</TableCell>
                                        <TableCell>{item.price}</TableCell>
                                        <TableCell>{item.compareAt}</TableCell>
                                        <TableCell>{item.brand}</TableCell>
                                        <TableCell>{item.model}</TableCell>
                                    </TableRow>
                                )
                            }
                        )
                    }
                </TableBody>

            </Table>
            
        </div>
    )

}