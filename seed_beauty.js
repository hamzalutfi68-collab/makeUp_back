const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

// Load env vars
dotenv.config({ path: path.join(__dirname, ".env") });

const Category = require("./models/category");
const Product = require("./models/product");
const User = require("./models/user");

const beautyCategories = [
  {
    name: "أحمر الشفاه",
    slug: "أحمر-الشفاه",
    description: "ألوان شفاه مخملية وجريئة بتركيبة مرطبة تدوم طويلاً.",
    displayOrder: 1,
  },
  {
    name: "كريمات الأساس",
    slug: "كريمات-الأساس",
    description: "تغطية مثالية وطبيعية تناسب جميع درجات وأنواع البشرة.",
    displayOrder: 2,
  },
  {
    name: "ظلال العيون والماسكارا",
    slug: "ظلال-العيون-والماسكارا",
    description: "لوحات ألوان دافئة وماسكارا لتطويل وتكثيف الرموش لسحر خاص.",
    displayOrder: 3,
  },
  {
    name: "العناية بالبشرة",
    slug: "العناية-بالبشرة",
    description: "مرطبات وسيروم مغذٍّ ومستخلصات طبيعية لنضارة مستمرة وصحية.",
    displayOrder: 4,
  },
];

const seedBeauty = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`Connected to MongoDB: ${conn.connection.host}`);

    // 1. Get Admin User
    const admin = await User.findOne({ role: "admin" });
    if (!admin) {
      console.error("No admin user found! Please run node seed_admin.js first.");
      process.exit(1);
    }
    console.log(`Using admin account: ${admin.email} (ID: ${admin._id})`);

    // 2. Clean Database
    await Category.deleteMany({});
    await Product.deleteMany({});
    console.log("Cleared existing categories and products.");

    // 3. Create Categories
    const categoryMap = {};
    for (const cat of beautyCategories) {
      const createdCat = await Category.create(cat);
      categoryMap[createdCat.name] = createdCat._id;
      console.log(`Created Category: ${createdCat.name} (ID: ${createdCat._id})`);
    }

    // 4. Create Products
    const productsData = [
      {
        name: "أحمر شفاه كلاسيكي مطفي (Velvet Red)",
        summary: "أحمر شفاه كريمي مطفي بلون أحمر كلاسيكي ساحر.",
        description: "تركيبة غنية تدوم حتى 12 ساعة تمنح شفتيكِ تغطية كاملة ومظهراً مخملياً جذاباً دون أن تتسبب في جفافهما. تحتوي على فيتامين E وزبدة الشيا للترطيب العميق.",
        price: 75,
        category: categoryMap["أحمر الشفاه"],
        productType: "physical",
        createdBy: admin._id,
        images: [
          {
            url: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&auto=format&fit=crop",
            alt: "Velvet Red Lipstick",
            isPrimary: true,
          },
        ],
        inventory: { quantity: 120 },
      },
      {
        name: "ملمع شفاه مرطب ومغذي (Glossy Peach)",
        summary: "ملمع شفاه خفيف بنكهة الدراق المنعشة ولمعان ساحر.",
        description: "تركيبة مرطبة غير لزجة تمنح شفتيكِ لمعاناً فائقاً وامتلاءً طبيعياً. يمكن استخدامه بمفرده أو فوق أحمر الشفاه المفضل لديكِ لإضافة لمسة نهائية متألقة.",
        price: 45,
        category: categoryMap["أحمر الشفاه"],
        productType: "physical",
        createdBy: admin._id,
        images: [
          {
            url: "https://images.unsplash.com/photo-1617897903246-719242758050?w=500&auto=format&fit=crop",
            alt: "Glossy Peach Lip Gloss",
            isPrimary: true,
          },
        ],
        inventory: { quantity: 80 },
      },
      {
        name: "كريم أساس سائل لترطيب ونضارة البشرة",
        summary: "كريم أساس سائل بتغطية متوسطة إلى كاملة لمظهر نضر ومشرق.",
        description: "ينساب هذا الكريم بسلاسة على البشرة ليوحد لونها ويخفي العيوب تماماً، مع تركيبة غنية بحمض الهيالورونيك لترطيب مستمر وحماية من أشعة الشمس SPF 15.",
        price: 150,
        category: categoryMap["كريمات الأساس"],
        productType: "physical",
        createdBy: admin._id,
        images: [
          {
            url: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop",
            alt: "Liquid Foundation",
            isPrimary: true,
          },
        ],
        inventory: { quantity: 50 },
      },
      {
        name: "بودرة أساس مطفية للتحكم باللمعان",
        summary: "بودرة أساس مضغوطة لتغطية مطفية تدوم طوال اليوم.",
        description: "مثالية للبشرة المختلطة والدهنية، تتحكم باللمعان وتخفي المسام الواسعة دون إثقال البشرة. تأتي مع مرآة وإسفنجة لتعديل المكياج في أي وقت.",
        price: 95,
        category: categoryMap["كريمات الأساس"],
        productType: "physical",
        createdBy: admin._id,
        images: [
          {
            url: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&auto=format&fit=crop",
            alt: "Matte Powder Foundation",
            isPrimary: true,
          },
        ],
        inventory: { quantity: 60 },
      },
      {
        name: "لوحة ظلال العيون الترابية اللامعة (12 لون)",
        summary: "لوحة تحتوي على 12 لوناً ترابياً دافئاً بين المطفي واللامع.",
        description: "تمزج هذه اللوحة بين درجات النيود والبرونز والذهبي بتركيبة غنية بالأصباغ وسهلة الدمج لتمنحكِ إطلالات يومية ناعمة أو مكياج سهرة لافت ومميز.",
        price: 180,
        category: categoryMap["ظلال العيون والماسكارا"],
        productType: "physical",
        createdBy: admin._id,
        images: [
          {
            url: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&auto=format&fit=crop",
            alt: "Nude Eyeshadow Palette",
            isPrimary: true,
          },
        ],
        inventory: { quantity: 45 },
      },
      {
        name: "ماسكارا سوداء فاحمة لتكثيف وتطويل الرموش",
        summary: "ماسكارا مقاومة للماء لتأثير رموش اصطناعية مذهل.",
        description: "تتميز بفرشاة سيليكون مرنة تصل لأصغر الرموش لتمنحها كثافة مضاعفة وطولاً خيالياً دون تكتل. تدوم طوال اليوم ومقاومة للرطوبة والدموع.",
        price: 60,
        category: categoryMap["ظلال العيون والماسكارا"],
        productType: "physical",
        createdBy: admin._id,
        images: [
          {
            url: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&auto=format&fit=crop",
            alt: "Volume Mascara Black",
            isPrimary: true,
          },
        ],
        inventory: { quantity: 150 },
      },
      {
        name: "سيروم حمض الهيالورونيك لترطيب عميق",
        summary: "سيروم مركز بحمض الهيالورونيك النقي لترطيب ونضارة فائقة.",
        description: "يعمل على ملء الخطوط الدقيقة وترطيب طبقات الجلد العميقة ليمنح بشرتكِ مرونة ونعومة لا مثيل لها. يوضع صباحاً ومساءً قبل الكريم المرطب.",
        price: 130,
        category: categoryMap["العناية بالبشرة"],
        productType: "physical",
        createdBy: admin._id,
        images: [
          {
            url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&auto=format&fit=crop",
            alt: "Hyaluronic Acid Serum",
            isPrimary: true,
          },
        ],
        inventory: { quantity: 70 },
      },
      {
        name: "كريم مرطب يومي غني بفيتامين سي للبشرة",
        summary: "كريم مرطب خفيف الوزن لتفتيح البشرة وحمايتها.",
        description: "يحتوي على فيتامين سي المستخلص من الحمضيات العضوية ليعمل على تفتيح البقع الداكنة وتوحيد لون البشرة، مع ترطيب غني يترك بشرتكِ ناعمة ومشرقة.",
        price: 90,
        category: categoryMap["العناية بالبشرة"],
        productType: "physical",
        createdBy: admin._id,
        images: [
          {
            url: "https://images.unsplash.com/photo-1608248597481-496100c80836?w=500&auto=format&fit=crop",
            alt: "Vitamin C Cream",
            isPrimary: true,
          },
        ],
        inventory: { quantity: 95 },
      },
    ];

    for (const prod of productsData) {
      prod.slug = await Product.generateUniqueSlug(prod.name);
      await Product.create(prod);
      console.log(`Created Product: ${prod.name}`);
    }

    console.log("Seeding beauty products completed successfully!");
    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
    process.exit(1);
  }
};

seedBeauty();
