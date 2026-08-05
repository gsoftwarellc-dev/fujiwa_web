export type FujiwaProduct = {
  id: number;
  name: string;
  permalink: string;
  image: string;
  imageAlt: string;
  description: string;
  on_sale: boolean;
  categorySlug: string;
};

export type FujiwaCategory = {
  slug: string;
  name: string;
  permalink: string;
  count: number;
};

export const fujiwaCategories: FujiwaCategory[] = [
  {
    "slug": "tile-collections",
    "name": "Tile Collections",
    "permalink": "https://www.fujiwatiles.com/product-category/tile-collections/",
    "count": 76
  },
  {
    "slug": "watermark-mosaics",
    "name": "Watermark Mosaics",
    "permalink": "https://www.fujiwatiles.com/product-category/watermark-mosaics/",
    "count": 30
  },
  {
    "slug": "depth-markers",
    "name": "Depth Markers",
    "permalink": "https://www.fujiwatiles.com/product-category/depth-markers/",
    "count": 22
  },
];

export const fujiwaProducts: FujiwaProduct[] = [
  {
    "id": 987509169,
    "name": "METRO Series",
    "permalink": "https://www.fujiwatiles.com/products/metro-series/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2026/04/METRO-362-scaled.jpg",
    "imageAlt": "METRO Series",
    "description": "<p>We are excited to introduce our new 3&#215;6 porcelain tile, a versatile option suitable for pools, bathrooms, and kitchens.<br />\nIt features a smooth satin matte finish in soft, refined tones, offering a clean and modern aesthetic for a wide range of applications. Series Name: METRO</p>",
    "on_sale": false,
    "categorySlug": "tile-collections"
  },
  {
    "id": 987507223,
    "name": "Vigan Series",
    "permalink": "https://www.fujiwatiles.com/products/vigan-series/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2025/01/vigan-river-aqua-1.png",
    "imageAlt": "Vigan Series",
    "description": "<p>The VIGAN Series is crafted with versatility at its core, making it an excellent choice for both indoor and outdoor environments. Whether you&#8217;re designing a sunlit pool area or a cozy bathroom, the tiles&#8217; glossy finish adds a touch of understated elegance. The finish not only enhances the visual appeal but also reflects light beautifully, making any space feel brighter and more inviting.</p>\n<p>The VIGAN Series seamlessly blends durability with sophistication, ensuring it stands up to the elements while maintaining its elegant aesthetic over time.</p>",
    "on_sale": false,
    "categorySlug": "tile-collections"
  },
  {
    "id": 987507216,
    "name": "FLORA Series",
    "permalink": "https://www.fujiwatiles.com/products/flora-series/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2025/01/flora-vera.png",
    "imageAlt": "FLORA Series",
    "description": "<p>The FLORA Series is a perfect choice for a range of applications, from swimming pools and spas to bathrooms, living rooms, kitchens, and backsplashes. Its classic and elegant aesthetic, paired with a glossy finish, elevates any space with a sense of sophistication and luxury. The intricate 3D decoration adds a rich layer of texture, enhancing the graphic motif and infusing life into the room. This level of detail brings character, making it an ideal choice for those looking to make a statement.</p>",
    "on_sale": false,
    "categorySlug": "tile-collections"
  },
  {
    "id": 987506743,
    "name": "PENNY ROUND Series",
    "permalink": "https://www.fujiwatiles.com/products/penny-round-series/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/08/pnr-100.jpg",
    "imageAlt": "PENNY ROUND Series",
    "description": "<p>Penny Round Tiles are a timeless option for any home since they combine style, history, and functionality. These tiles give uniqueness to any area, whether you enjoy their modern or old appeal. They are versatile and go well with practically every type of design, from contemporary to vintage. With our selection of ten colors, you can express your creativity in your designs. Penny Tiles can be utilized in the kitchen, baths, and swimming pools, among other rooms in your house.</p>",
    "on_sale": false,
    "categorySlug": "tile-collections"
  },
  {
    "id": 987506271,
    "name": "NAMI 600 Series",
    "permalink": "https://www.fujiwatiles.com/products/nami-600-series/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/05/nami-652.webp",
    "imageAlt": "NAMI 600 Series",
    "description": "<p>The Nami 600 series bares an impression of a scenic view of the ocean ambiance. The wavy pattern and perfect marine color combination on these tiles is reminiscent to the feeling of being on the beach right in the comfort of your own backyard.</p>",
    "on_sale": false,
    "categorySlug": "tile-collections"
  },
  {
    "id": 987506135,
    "name": "HEX Series",
    "permalink": "https://www.fujiwatiles.com/products/hex-series/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/03/hex-10.jpg",
    "imageAlt": "HEX Series",
    "description": "<p>Introducing the cutting-edge Hex Tile Collection by Fujiwa Tiles! These meticulously crafted 1-inch hexagonal tiles elevate your kitchen, bathroom floors, and walls with a touch of modern elegance. Available in a stunning array of colors &#8211; Crystal Blue, Crystal White, Crystal Green, Black Matte, and White Matte &#8211; they offer endless design possibilities. Pool-rated for lasting durability, Hex tiles ensure beauty and resilience in any space.</p>",
    "on_sale": false,
    "categorySlug": "tile-collections"
  },
  {
    "id": 987509362,
    "name": "DORIS Series",
    "permalink": "https://www.fujiwatiles.com/products/doris-series/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2026/06/Doris-814-French-Grey.png",
    "imageAlt": "DORIS Series",
    "description": "<p>The DORIS Series blends modern sophistication with timeless elegance through its soft textures, natural movement, and refined tones. Designed for a variety of applications including swimming pools, spas, bathrooms, kitchens, and living spaces, this collection brings warmth, depth, and a luxurious aesthetic to any environment. Its subtle detailing and premium finish create a clean yet visually striking appearance perfect for both contemporary and classic designs.</p>",
    "on_sale": false,
    "categorySlug": "tile-collections"
  },
  {
    "id": 987505792,
    "name": "GLOSS SOLID Series",
    "permalink": "https://www.fujiwatiles.com/products/gloss-solid-series/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/02/gs-black.jpg",
    "imageAlt": "GLOSS SOLID Series",
    "description": "<p>Gloss Solid Series is a range of tiles that can be used in swimming pools and other wet areas. They are perfect for modern homes looking to create a clean glossy, and simple look. The solid colors blend in with the surroundings while retaining their original color.</p>",
    "on_sale": false,
    "categorySlug": "tile-collections"
  },
  {
    "id": 987505902,
    "name": "Ball",
    "permalink": "https://www.fujiwatiles.com/products/ball/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/02/Ball.jpg",
    "imageAlt": "Ball",
    "description": "<p>Our pool mosaics are non-frost pool, handmade ceramic tiles and should be used under water. Our mosaics come mounted on a mesh backing ready for easy installation.</p>",
    "on_sale": false,
    "categorySlug": "watermark-mosaics"
  },
  {
    "id": 987505900,
    "name": "Porpoise",
    "permalink": "https://www.fujiwatiles.com/products/porpoise/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/02/PORPOISE-L.jpg",
    "imageAlt": "Porpoise",
    "description": "<p>(Large 34″x23″) &amp; (Small 21″x14″) Our pool mosaics are non-frost pool, handmade ceramic tiles and should be used under water. Our mosaics come mounted on a mesh backing ready for easy installation.</p>",
    "on_sale": false,
    "categorySlug": "watermark-mosaics"
  },
  {
    "id": 987505898,
    "name": "Dolphin",
    "permalink": "https://www.fujiwatiles.com/products/dolphin/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/02/Dolphin-Large.jpg",
    "imageAlt": "Dolphin",
    "description": "<p>(Large 34″x23″) &amp; (Small 21″x14″) Our pool mosaics are non-frost pool, handmade ceramic tiles and should be used under water. Our mosaics come mounted on a mesh backing ready for easy installation.</p>",
    "on_sale": false,
    "categorySlug": "watermark-mosaics"
  },
  {
    "id": 987505896,
    "name": "Mermaid With Dolphin",
    "permalink": "https://www.fujiwatiles.com/products/mermaid-with-dolphin/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/02/Mermaid-with-Dolphin.jpg",
    "imageAlt": "Mermaid With Dolphin",
    "description": "<p>(47″x57″) Our pool mosaics are non-frost pool, handmade ceramic tiles and should be used under water. Our mosaics come mounted on a mesh backing ready for easy installation.</p>",
    "on_sale": false,
    "categorySlug": "watermark-mosaics"
  },
  {
    "id": 987505894,
    "name": "Seahorse Blue",
    "permalink": "https://www.fujiwatiles.com/products/seahorse-blue/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/02/Seahorse-Blue.jpg",
    "imageAlt": "Seahorse Blue",
    "description": "<p>(Medium 10″x20″) Our pool mosaics are non-frost pool, handmade ceramic tiles and should be used under water. Our mosaics come mounted on a mesh backing ready for easy installation.</p>",
    "on_sale": false,
    "categorySlug": "watermark-mosaics"
  },
  {
    "id": 987505892,
    "name": "Seahorse",
    "permalink": "https://www.fujiwatiles.com/products/seahorse/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/02/Seahorse-Medium-Red.jpg",
    "imageAlt": "Seahorse",
    "description": "<p>(Medium 10″x5″) Our pool mosaics are non-frost pool, handmade ceramic tiles and should be used under water. Our mosaics come mounted on a mesh backing ready for easy installation.</p>",
    "on_sale": false,
    "categorySlug": "watermark-mosaics"
  },
  {
    "id": 987505890,
    "name": "Starfish Orange",
    "permalink": "https://www.fujiwatiles.com/products/starfish-orange/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/02/ORANGE-PEACH-STARFISH.jpg",
    "imageAlt": "Starfish Orange",
    "description": "<p>Our pool mosaics are non-frost pool, handmade ceramic tiles and should be used under water. Our mosaics come mounted on a mesh backing ready for easy installation.</p>",
    "on_sale": false,
    "categorySlug": "watermark-mosaics"
  },
  {
    "id": 987505888,
    "name": "Starfish Yellow",
    "permalink": "https://www.fujiwatiles.com/products/starfish-yellow/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/02/RED-ORANGE-STARFISH.jpg",
    "imageAlt": "Starfish Yellow",
    "description": "<p>(8″x4″) Our pool mosaics are non-frost pool, handmade ceramic tiles and should be used under water. Our mosaics come mounted on a mesh backing ready for easy installation.</p>",
    "on_sale": false,
    "categorySlug": "watermark-mosaics"
  },
  {
    "id": 987505843,
    "name": "No Dive Marker",
    "permalink": "https://www.fujiwatiles.com/products/no-dive-marker/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/02/no-diving-marker.jpg",
    "imageAlt": "No Dive Marker",
    "description": "<p>Black writing in White 6×6 tile. Available in Smooth &amp; Abrasive Finish</p>",
    "on_sale": false,
    "categorySlug": "depth-markers"
  },
  {
    "id": 987505841,
    "name": "Depth Marker Feet",
    "permalink": "https://www.fujiwatiles.com/products/depth-marker-feet/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/02/ft.jpg",
    "imageAlt": "Depth Marker Feet",
    "description": "<p>Black writing in White 6×6 tile. Available in Smooth &amp; Abrasive Finish</p>",
    "on_sale": false,
    "categorySlug": "depth-markers"
  },
  {
    "id": 987505839,
    "name": "Depth Marker 4 1/2 Feet",
    "permalink": "https://www.fujiwatiles.com/products/depth-marker-4-1-2-feet/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/02/Depth-4-and-a-half-FT.jpg",
    "imageAlt": "Depth Marker 4 1/2 Feet",
    "description": "<p>Black writing in White 6×6 tile. Available in Smooth &amp; Abrasive Finish</p>",
    "on_sale": false,
    "categorySlug": "depth-markers"
  },
  {
    "id": 987505837,
    "name": "Depth Marker 3 1/2 Feet",
    "permalink": "https://www.fujiwatiles.com/products/depth-marker-3-1-2-feet/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/02/depth-3-and-a-half-ft.jpg",
    "imageAlt": "Depth Marker 3 1/2 Feet",
    "description": "<p>Black writing in White 6×6 tile. Available in Smooth &amp; Abrasive Finish</p>",
    "on_sale": false,
    "categorySlug": "depth-markers"
  },
  {
    "id": 987505835,
    "name": "Depth Marker 4 1/2",
    "permalink": "https://www.fujiwatiles.com/products/depth-marker-4-1-2/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/02/4.5.jpg",
    "imageAlt": "Depth Marker 4 1/2",
    "description": "<p>Black writing in White 6×6 tile. Available in Smooth &amp; Abrasive Finish</p>",
    "on_sale": false,
    "categorySlug": "depth-markers"
  },
  {
    "id": 987505833,
    "name": "Depth Marker 3 1/2",
    "permalink": "https://www.fujiwatiles.com/products/depth-marker-3-1-2/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/02/3.5.jpg",
    "imageAlt": "Depth Marker 3 1/2",
    "description": "<p>Black writing in White 6×6 tile. Available in Smooth &amp; Abrasive Finish</p>",
    "on_sale": false,
    "categorySlug": "depth-markers"
  },
  {
    "id": 987505831,
    "name": "Depth Marker 1/2",
    "permalink": "https://www.fujiwatiles.com/products/depth-marker-1-2/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/02/half.jpg",
    "imageAlt": "Depth Marker 1/2",
    "description": "<p>Black writing in White 6×6 tile. Available in Smooth &amp; Abrasive Finish</p>",
    "on_sale": false,
    "categorySlug": "depth-markers"
  },
  {
    "id": 987505829,
    "name": "Depth Marker 9 Feet",
    "permalink": "https://www.fujiwatiles.com/products/depth-marker-9-feet/",
    "image": "https://www.fujiwatiles.com/wp-content/uploads/2024/02/depth-9ft.jpg",
    "imageAlt": "Depth Marker 9 Feet",
    "description": "<p>Black writing in White 6×6 tile. Available in Smooth &amp; Abrasive Finish</p>",
    "on_sale": false,
    "categorySlug": "depth-markers"
  },
];

