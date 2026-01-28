import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Product } from '@/lib/models';

const mockProducts = [
  {
    _id: '1',
    name: 'Midnight Black Premium Tee',
    description: 'Premium quality black t-shirt with sleek midnight black color perfect for casual wear',
    price: 499,
    category: "Men's Collection",
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Midnight Black (#0F0F12)', 'Charcoal', 'Deep Navy'],
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'],
    countInStock: 50,
    isFeatured: true,
  },
  {
    _id: '2',
    name: 'Neon Electric Blue Edition',
    description: 'Eye-catching neon electric blue t-shirt with modern design',
    price: 549,
    category: "Women's Collection",
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Neon Electric Blue (#00E5FF)', 'Sky Blue', 'Cyan'],
    images: ['https://images.unsplash.com/photo-1502716216588-48f0fb7d33ca?w=500'],
    countInStock: 35,
    isFeatured: true,
  },
  {
    _id: '3',
    name: 'Hot Magenta Statement Tee',
    description: 'Bold hot magenta t-shirt for those who stand out',
    price: 459,
    category: "Men's Collection",
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Hot Magenta (#FF2E88)', 'Vibrant Pink', 'Deep Rose'],
    images: ['https://images.unsplash.com/photo-1518022357321-c6428e26594b?w=500'],
    countInStock: 45,
    isFeatured: false,
  },
  {
    _id: '4',
    name: 'Midnight & Neon Fusion Tee',
    description: 'Premium tri-color design featuring all three brand colors',
    price: 599,
    category: 'Limited Edition',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Midnight Black (#0F0F12)', 'Neon Electric Blue (#00E5FF)', 'Hot Magenta (#FF2E88)'],
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'],
    countInStock: 25,
    isFeatured: true,
  },
];

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const keyword = searchParams.get('keyword');

    try {
      await connectDB();
      const query = keyword ? {
        name: { $regex: keyword, $options: 'i' }
      } : {};
      
      const products = await Product.find(query);
      return NextResponse.json(products);
    } catch (dbError) {
      console.log('DB query failed, using mock data:', dbError);
      let products = mockProducts;
      if (keyword) {
        products = products.filter(p =>
          p.name.toLowerCase().includes(keyword.toLowerCase())
        );
      }
      return NextResponse.json(products);
    }
  } catch (error: any) {
    console.error('Products fetch error:', error.message);
    return NextResponse.json(
      { message: 'Products fetch failed', error: error.message },
      { status: 500 }
    );
  }
}
