/**
 * SkyLith — Database Seeder
 * Run: node backend/seeder.js          → seed
 * Run: node backend/seeder.js --destroy → clear all data
 */

const mongoose = require('mongoose')
const dotenv   = require('dotenv')
const bcrypt   = require('bcryptjs')

dotenv.config({ path: './backend/.env' })

const User     = require('./models/User')
const Category = require('./models/Category')
const Product  = require('./models/Product')
const Order    = require('./models/Order')

// ── Sample Data ───────────────────────────────────────────

const categories = [
  { name: "Men's Collection", slug: 'mens',        icon: '👔', bgClass: 'bg-mens',  tag: 'Fresh Arrivals',      sortOrder: 1 },
  { name: "Women's Fashion",  slug: 'women',       icon: '👗', bgClass: 'bg-women', tag: 'Trending Now',        sortOrder: 2 },
  { name: 'Footwear',         slug: 'footwear',    icon: '👟', bgClass: 'bg-foot',  tag: 'Step Up',             sortOrder: 3 },
  { name: 'Accessories',      slug: 'accessories', icon: '👜', bgClass: 'bg-acc',   tag: 'Complete The Look',   sortOrder: 4 },
  { name: 'Kids Wear',        slug: 'kids',        icon: '🧒', bgClass: 'bg-kids',  tag: 'Little Ones',         sortOrder: 5 },
]

const buildProducts = (categoryMap) => [
  // Men
  { name: 'Obsidian Wool Overcoat',      brand: 'SkyLith Men',      category: categoryMap['mens'],        price: 4299, originalPrice: 6500, icon: '🧥', badge: 'Sale',  badgeType: 'sale', isFeatured: true,  stock: 45, sizes: ['S','M','L','XL','XXL'], colors: ['Black','Navy'] },
  { name: 'Celestial Linen Shirt',       brand: 'SkyLith Men',      category: categoryMap['mens'],        price: 1899, originalPrice: 2500, icon: '👕', badge: 'Sale',  badgeType: 'sale', isFeatured: false, stock: 80, sizes: ['S','M','L','XL'],      colors: ['White','Sky Blue','Beige'] },
  { name: 'Midnight Slim Chinos',        brand: 'SkyLith Men',      category: categoryMap['mens'],        price: 2299, originalPrice: null, icon: '👖', badge: null,    badgeType: null,   isFeatured: false, stock: 60, sizes: ['28','30','32','34','36'], colors: ['Charcoal','Khaki'] },
  { name: 'Atlas Puffer Jacket',         brand: 'SkyLith Men',      category: categoryMap['mens'],        price: 3999, originalPrice: 5200, icon: '🧥', badge: 'Hot',   badgeType: 'hot',  isFeatured: true,  stock: 30, sizes: ['S','M','L','XL'],       colors: ['Olive','Black'] },
  // Women
  { name: 'Aurora Silk Midi Dress',      brand: 'SkyLith Women',    category: categoryMap['women'],       price: 3799, originalPrice: null, icon: '👘', badge: 'New',   badgeType: 'new',  isFeatured: true,  stock: 55, sizes: ['XS','S','M','L'],       colors: ['Blush','Ivory'] },
  { name: 'Nebula Pleated Skirt',        brand: 'SkyLith Women',    category: categoryMap['women'],       price: 2499, originalPrice: null, icon: '🩱', badge: 'New',   badgeType: 'new',  isFeatured: true,  stock: 40, sizes: ['XS','S','M','L','XL'],  colors: ['Dusty Rose','Sage'] },
  { name: 'Solstice Blazer',             brand: 'SkyLith Women',    category: categoryMap['women'],       price: 4599, originalPrice: 6000, icon: '🥼', badge: 'Sale',  badgeType: 'sale', isFeatured: false, stock: 25, sizes: ['S','M','L'],            colors: ['Camel','White'] },
  { name: 'Drift Knit Cardigan',         brand: 'SkyLith Women',    category: categoryMap['women'],       price: 1699, originalPrice: null, icon: '🧶', badge: null,    badgeType: null,   isFeatured: false, stock: 70, sizes: ['S','M','L','XL'],       colors: ['Oat','Charcoal'] },
  // Footwear
  { name: 'Zenith Leather Derby',        brand: 'SkyLith Footwear', category: categoryMap['footwear'],    price: 5499, originalPrice: null, icon: '👞', badge: null,    badgeType: null,   isFeatured: true,  stock: 35, sizes: ['6','7','8','9','10','11'], colors: ['Tan','Black'] },
  { name: 'Eclipse Sneaker Hi',          brand: 'SkyLith Footwear', category: categoryMap['footwear'],    price: 3299, originalPrice: null, icon: '👟', badge: null,    badgeType: null,   isFeatured: true,  stock: 90, sizes: ['6','7','8','9','10'],    colors: ['White','Triple Black'] },
  { name: 'Horizon Suede Chelsea Boot',  brand: 'SkyLith Footwear', category: categoryMap['footwear'],    price: 4799, originalPrice: 5800, icon: '🥾', badge: 'Sale',  badgeType: 'sale', isFeatured: false, stock: 28, sizes: ['7','8','9','10','11'],   colors: ['Tan','Dark Brown'] },
  { name: 'Luna Strappy Sandal',         brand: 'SkyLith Footwear', category: categoryMap['footwear'],    price: 1899, originalPrice: null, icon: '👡', badge: 'New',   badgeType: 'new',  isFeatured: false, stock: 50, sizes: ['5','6','7','8','9'],     colors: ['Gold','Nude','Black'] },
  // Accessories
  { name: 'Meridian Crossbody Bag',      brand: 'SkyLith Acc.',     category: categoryMap['accessories'], price: 2199, originalPrice: 3000, icon: '👜', badge: 'Hot',   badgeType: 'hot',  isFeatured: true,  stock: 42, sizes: [],                       colors: ['Tan','Black','Olive'] },
  { name: 'Solstice Silk Scarf',         brand: 'SkyLith Acc.',     category: categoryMap['accessories'], price: 899,  originalPrice: 1400, icon: '🧣', badge: 'Sale',  badgeType: 'sale', isFeatured: true,  stock: 65, sizes: [],                       colors: ['Ivory','Navy','Rust'] },
  { name: 'Apex Leather Wallet',         brand: 'SkyLith Acc.',     category: categoryMap['accessories'], price: 1299, originalPrice: null, icon: '👛', badge: null,    badgeType: null,   isFeatured: false, stock: 55, sizes: [],                       colors: ['Black','Tan'] },
  { name: 'Zenith Sunglasses',           brand: 'SkyLith Acc.',     category: categoryMap['accessories'], price: 2499, originalPrice: null, icon: '🕶️', badge: 'New',  badgeType: 'new',  isFeatured: false, stock: 38, sizes: [],                       colors: ['Gold','Silver','Black'] },
  // Kids
  { name: 'Cloud Hooded Sweatshirt',     brand: 'SkyLith Kids',     category: categoryMap['kids'],        price: 999,  originalPrice: null, icon: '🧒', badge: 'New',   badgeType: 'new',  isFeatured: false, stock: 75, sizes: ['2Y','4Y','6Y','8Y','10Y'], colors: ['Sky Blue','Pink','Yellow'] },
  { name: 'Tiny Trekker Sneaker',        brand: 'SkyLith Kids',     category: categoryMap['kids'],        price: 1299, originalPrice: null, icon: '👟', badge: null,    badgeType: null,   isFeatured: false, stock: 45, sizes: ['1','2','3','4','5'],     colors: ['White','Blue'] },
]

// ── Seeder Functions ──────────────────────────────────────

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✅ MongoDB connected')

    // Clear existing data
    await Promise.all([
      User.deleteMany(),
      Category.deleteMany(),
      Product.deleteMany(),
      Order.deleteMany(),
    ])
    console.log('🗑️  Cleared existing data')

    // Seed categories
    const createdCategories = await Category.insertMany(categories)
    const categoryMap = {}
    createdCategories.forEach((c) => { categoryMap[c.slug] = c._id })
    console.log(`✅ Seeded ${createdCategories.length} categories`)

    // Seed products
    const productData = buildProducts(categoryMap)
    const createdProducts = await Product.insertMany(
      productData.map((p) => ({
        ...p,
        description: `Premium quality ${p.name} from ${p.brand}. Crafted with care for the modern wardrobe. Available in multiple sizes and colours.`,
        tags: [p.brand.toLowerCase(), p.icon],
        rating: +(3.8 + Math.random() * 1.2).toFixed(1),
        numReviews: Math.floor(20 + Math.random() * 400),
      }))
    )
    console.log(`✅ Seeded ${createdProducts.length} products`)

    // Seed users
    const adminPass  = await bcrypt.hash('admin123', 10)
    const userPass   = await bcrypt.hash('user1234', 10)

    await User.insertMany([
      { name: 'Admin SkyLith', email: 'admin@skylith.com', password: adminPass, role: 'admin', phone: '9000000001' },
      { name: 'Arjun Mehta',   email: 'arjun@example.com', password: userPass,  role: 'user',  phone: '9000000002' },
      { name: 'Priya Sharma',  email: 'priya@example.com', password: userPass,  role: 'user',  phone: '9000000003' },
    ])
    console.log('✅ Seeded 3 users  (admin@skylith.com / admin123)')

    console.log('\n🎉 Database seeded successfully!\n')
    process.exit(0)
  } catch (err) {
    console.error('❌ Seeder error:', err)
    process.exit(1)
  }
}

const destroyDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    await Promise.all([
      User.deleteMany(),
      Category.deleteMany(),
      Product.deleteMany(),
      Order.deleteMany(),
    ])
    console.log('🗑️  All data destroyed')
    process.exit(0)
  } catch (err) {
    console.error('❌ Destroy error:', err)
    process.exit(1)
  }
}

if (process.argv[2] === '--destroy') {
  destroyDB()
} else {
  seedDB()
}
