<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;

class SubcategorySeeder extends Seeder
{
    public function run()
    {
        $megaMenus = [
            'men' => [
                [
                    'title' => 'Topwear',
                    'items' => [
                        't-shirts',
                        'casual-shirts',
                        'formal-shirts',
                        'sweatshirts',
                        'sweaters',
                        'jackets',
                        'blazers-coats'
                    ]
                ],
                [
                    'title' => 'Bottomwear',
                    'items' => [
                        'jeans',
                        'casual-trousers',
                        'formal-trousers',
                        'shorts',
                        'track-pants-joggers'
                    ]
                ],
                [
                    'title' => 'Innerwear & Sleepwear',
                    'items' => [
                        'briefs-trunks',
                        'boxers',
                        'vests',
                        'sleepwear-loungewear',
                        'thermals'
                    ]
                ],
                [
                    'title' => 'Plus Size',
                    'items' => []
                ],
                [
                    'title' => 'Footwear',
                    'items' => [
                        'casual-shoes',
                        'sports-shoes',
                        'formal-shoes',
                        'sneakers',
                        'sandals-floaters',
                        'flip-flops',
                        'socks'
                    ]
                ],
                [
                    'title' => 'Personal Care & Grooming',
                    'items' => []
                ],
                [
                    'title' => 'Sunglasses & Frames',
                    'items' => []
                ],
                [
                    'title' => 'Watches',
                    'items' => []
                ],
                [
                    'title' => 'Sports & Active Wear',
                    'items' => [
                        'sports-shoes',
                        'sports-sandals',
                        'active-t-shirts',
                        'track-pants-shorts',
                        'tracksuits',
                        'jackets-sweatshirts',
                        'sports-accessories',
                        'swimwear'
                    ]
                ],
                [
                    'title' => 'Gadgets',
                    'items' => [
                        'smart-wearables',
                        'fitness-gadgets',
                        'headphones',
                        'speakers'
                    ]
                ],
                [
                    'title' => 'Fashion Accessories',
                    'items' => [
                        'wallets',
                        'belts',
                        'perfumes-body-mists',
                        'trimmers',
                        'deodorants',
                        'ties-cufflinks-pocket-squares',
                        'accessory-gift-sets',
                        'caps-hats'
                    ]
                ],
                [
                    'title' => 'Indian & Festive Wear',
                    'items' => [
                        'kurtas-kurta-sets',
                        'sherwanis',
                        'nehru-jackets',
                        'dhotis'
                    ]
                ],
                [
                    'title' => 'Bags & Backpacks',
                    'items' => []
                ],
                [
                    'title' => 'Luggages & Trolleys',
                    'items' => []
                ]
            ],

            'women' => [
                [
                    'title' => 'Indian & Fusion Wear',
                    'items' => [
                        'kurtas-suits',
                        'kurtis-tunics-tops',
                        'sarees',
                        'ethnic-wear',
                        'leggings-salwars-churidars',
                        'skirts-palazzos',
                        'dress-materials',
                        'lehenga-cholis',
                        'dupattas-shawls',
                        'jackets'
                    ]
                ],
                [
                    'title' => 'Western Wear',
                    'items' => [
                        'dresses',
                        'tops',
                        't-shirts',
                        'jeans',
                        'trousers-capris',
                        'shorts-skirts',
                        'co-ords',
                        'playsuits',
                        'jumpsuits',
                        'shrugs'
                    ]
                ],
                [
                    'title' => 'Footwear',
                    'items' => [
                        'flats',
                        'casual-shoes',
                        'heels',
                        'boots',
                        'sports-shoes-floaters'
                    ]
                ],
                [
                    'title' => 'Beauty & Personal Care',
                    'items' => [
                        'makeup',
                        'skincare',
                        'haircare',
                        'fragrances'
                    ]
                ],
                [
                    'title' => 'Belts, Scarves & More',
                    'items' => []
                ],
                [
                    'title' => 'Watches & Wearables',
                    'items' => []
                ],
                [
                    'title' => 'Plus Size',
                    'items' => []
                ],
                [
                    'title' => 'Maternity',
                    'items' => []
                ],
                [
                    'title' => 'Sunglasses & Frames',
                    'items' => []
                ],
                [
                    'title' => 'Lingerie & Sleepwear',
                    'items' => [
                        'bra',
                        'briefs',
                        'shapewear',
                        'sleepwear-loungewear',
                        'swimwear',
                        'camisoles-thermals'
                    ]
                ],
                [
                    'title' => 'Gadgets',
                    'items' => [
                        'smart-wearables',
                        'fitness-gadgets',
                        'headphones',
                        'speakers'
                    ]
                ],
                [
                    'title' => 'Jewellery',
                    'items' => [
                        'fashion-jewellery',
                        'fine-jewellery',
                        'earrings'
                    ]
                ],
                [
                    'title' => 'Backpacks',
                    'items' => []
                ],
                [
                    'title' => 'Handbags, Bags & Wallets',
                    'items' => []
                ]
            ],

            'kids' => [
                [
                    'title' => 'Boys Clothing',
                    'items' => [
                        't-shirts',
                        'shirts',
                        'shorts',
                        'jeans',
                        'trousers',
                        'clothing-sets',
                        'ethnic-wear',
                        'track-pants-pyjamas',
                        'jacket-sweater-sweatshirts',
                        'party-wear'
                    ]
                ],
                [
                    'title' => 'Girls Clothing',
                    'items' => [
                        'dresses',
                        'tops',
                        'tshirts',
                        'clothing-sets',
                        'lehenga-choli',
                        'kurta-sets',
                        'party-wear',
                        'dungarees-jumpsuits',
                        'skirts-shorts',
                        'tights-leggings'
                    ]
                ],
                [
                    'title' => 'Infants',
                    'items' => [
                        'bodysuits',
                        'rompers-sleepsuits',
                        'clothing-sets',
                        'tshirts-tops',
                        'dresses',
                        'bottom-wear',
                        'winter-wear',
                        'innerwear-sleepwear',
                        'infant-care'
                    ]
                ],
                [
                    'title' => 'Home & Bath',
                    'items' => []
                ],
                [
                    'title' => 'Personal Care',
                    'items' => []
                ],
                [
                    'title' => 'Kids Accessories',
                    'items' => [
                        'bags-backpacks',
                        'watches',
                        'jewellery-hair-accessory',
                        'sunglasses',
                        'masks-protective-gears',
                        'caps-hats'
                    ]
                ],
                [
                    'title' => 'Brands',
                    'items' => [
                        'h-m',
                        'max-kids',
                        'pantaloons',
                        'united-colors-of-benetton-kids',
                        'yk',
                        'u-s-polo-assn-kids',
                        'mothercare',
                        'hrx'
                    ]
                ]
            ],

            'home' => [
                [
                    'title' => 'Bed Linen & Furnishing',
                    'items' => [
                        'bed-runners',
                        'mattress-protectors',
                        'bedsheets',
                        'bedding-sets',
                        'blankets-quilts-dohars',
                        'pillows-pillow-covers',
                        'bed-covers',
                        'diwan-sets',
                        'chair-pads-covers',
                        'sofa-covers'
                    ]
                ],
                [
                    'title' => 'Flooring',
                    'items' => [
                        'floor-runners',
                        'carpets',
                        'floor-mats-dhurries',
                        'door-mats'
                    ]
                ],
                [
                    'title' => 'Bath',
                    'items' => [
                        'bath-towels',
                        'hand-face-towels',
                        'beach-towels',
                        'towels-set',
                        'bath-rugs',
                        'bath-robes',
                        'bathroom-accessories',
                        'shower-curtains'
                    ]
                ],
                [
                    'title' => 'Lamps & Lighting',
                    'items' => [
                        'floor-lamps',
                        'ceiling-lamps',
                        'table-lamps',
                        'wall-lamps',
                        'outdoor-lamps',
                        'string-lights'
                    ]
                ],
                [
                    'title' => 'Home Décor',
                    'items' => [
                        'plants-planters',
                        'aromas-candles',
                        'clocks',
                        'mirrors',
                        'wall-décor',
                        'festive-decor',
                        'pooja-essentials',
                        'wall-shelves',
                        'fountains',
                        'showpieces-vases'
                    ]
                ],
                [
                    'title' => 'Kitchen & Table',
                    'items' => [
                        'table-runners',
                        'dinnerware-serveware',
                        'cups-and-mugs',
                        'bakeware-cookware',
                        'kitchen-storage-tools',
                        'bar-drinkware',
                        'table-covers-furnishings'
                    ]
                ],
                [
                    'title' => 'Storage',
                    'items' => [
                        'bins',
                        'hangers',
                        'organisers',
                        'hooks-holders',
                        'laundry-bags'
                    ]
                ]
            ],

            'beauty' => [
                [
                    'title' => 'Makeup',
                    'items' => [
                        'lipstick',
                        'lip-gloss',
                        'lip-liner',
                        'mascara',
                        'eyeliner',
                        'kajal',
                        'eyeshadow',
                        'foundation',
                        'primer'
                    ]
                ],
                [
                    'title' => 'Skincare, Bath & Body',
                    'items' => [
                        'face-moisturiser',
                        'cleanser',
                        'masks-peel',
                        'sunscreen',
                        'serum',
                        'face-wash',
                        'eye-cream',
                        'lip-balm',
                        'body-lotion'
                    ]
                ],
                [
                    'title' => 'Haircare',
                    'items' => [
                        'shampoo',
                        'conditioner',
                        'hair-cream',
                        'hair-oil',
                        'hair-gel',
                        'hair-color',
                        'hair-serum',
                        'hair-accessory'
                    ]
                ],
                [
                    'title' => 'Fragrances',
                    'items' => [
                        'perfume',
                        'deodorant',
                        'body-mist'
                    ]
                ],
                [
                    'title' => 'Appliances',
                    'items' => [
                        'hair-straightener',
                        'hair-dryer',
                        'epilator'
                    ]
                ],
                [
                    'title' => 'Men\'s Grooming',
                    'items' => [
                        'trimmers',
                        'beard-oil',
                        'hair-wax'
                    ]
                ],
                [
                    'title' => 'Beauty Gift & Makeup Set',
                    'items' => [
                        'beauty-gift',
                        'makeup-kit'
                    ]
                ],
                [
                    'title' => 'Premium Beauty',
                    'items' => []
                ],
                [
                    'title' => 'Wellness & Hygiene',
                    'items' => []
                ],
                [
                    'title' => 'Top Brands',
                    'items' => [
                        'lakme',
                        'maybelline',
                        'loreal',
                        'philips',
                        'bath-body-works',
                        'the-body-shop',
                        'biotique',
                        'mamaearth',
                        'mcaffeine'
                    ]
                ]
            ],

            'genz' => [
                [
                    'title' => 'Women\'s Western Wear',
                    'items' => [
                        'dresses-under-599',
                        'tops-under-399',
                        'jeans-under-599',
                        'trousers-under-699',
                        't-shirts-under-299',
                        'shirts-under-499'
                    ]
                ],
                [
                    'title' => 'Women\'s Ethnic Wear',
                    'items' => [
                        'kurtas-under-399',
                        'kurtis-under-499',
                        'kurta-sets-under-499',
                        'ethnic-dresses-under-999',
                        'palazzos-under-799'
                    ]
                ],
                [
                    'title' => 'Lingerie & Loungewear',
                    'items' => [
                        'bras-under-399',
                        'night-suits-under-799',
                        'nightdresses-under-999',
                        'lounge-pants-under-999',
                        'briefs-under-599'
                    ]
                ],
                [
                    'title' => 'Men\'s Casual Wear',
                    'items' => [
                        't-shirts-under-299',
                        'shirts-under-499',
                        'jeans-under-599',
                        'trousers-under-699',
                        'shorts-under-599',
                        'track-pants-under-699'
                    ]
                ],
                [
                    'title' => 'Men\'s Occasion Wear',
                    'items' => [
                        'kurtas-under-799',
                        'kurta-sets-under-999'
                    ]
                ],
                [
                    'title' => 'Women\'s Footwear',
                    'items' => [
                        'heels-under-599',
                        'flats-under-499',
                        'casual-shoes-under-699',
                        'sports-shoes-under-999',
                        'flip-flops-under-799',
                        'boots-under-999',
                        'ballerinas-under-799'
                    ]
                ],
                [
                    'title' => 'Men\'s Footwear',
                    'items' => [
                        'casual-shoes-under-799',
                        'sports-shoes-under-999',
                        'formal-shoes-under-999',
                        'sandals-under-799',
                        'flip-flops-under-499',
                        'boots-under-999'
                    ]
                ],
                [
                    'title' => 'Beauty & Grooming',
                    'items' => [
                        'skincare-under-299',
                        'haircare-under-399',
                        'bath-body-under-399',
                        'makeup-under-299',
                        'fragrances-under-399',
                        'appliances-under-999'
                    ]
                ],
                [
                    'title' => 'Accessories',
                    'items' => [
                        'jewellery-under-299',
                        'handbags-under-499',
                        'clutches-under-999',
                        'backpacks-under-699',
                        'wallets-under-499',
                        'sunglasses-under-699'
                    ]
                ]
            ]
        ];

        // First, make sure categories exist
        $categories = [
            ['title' => 'Men', 'slug' => 'men'],
            ['title' => 'Women', 'slug' => 'women'],
            ['title' => 'Kids', 'slug' => 'kids'],
            ['title' => 'Home', 'slug' => 'home'],
            ['title' => 'Beauty', 'slug' => 'beauty'],
            ['title' => 'Genz', 'slug' => 'genz'],
            ['title' => 'Studio', 'slug' => 'studio'],
        ];

        foreach ($categories as $category) {
            // Check if category already exists, if not insert it
            $existingCategory = DB::table('myntracategory')
                ->where('slug', $category['slug'])
                ->first();
            
            if (!$existingCategory) {
                DB::table('myntracategory')->insert([
                    'title' => $category['title'],
                    'slug' => $category['slug'],
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }

        // Now seed subcategories and their menus
        foreach ($megaMenus as $categorySlug => $subCategories) {
            // Get category_id for this top-level category
            $category = DB::table('myntracategory')->where('slug', $categorySlug)->first();
            if (!$category) continue;

            foreach ($subCategories as $subCategoryData) {
                $subCategoryTitle = $subCategoryData['title'];
                $subCategorySlug = Str::slug($subCategoryTitle);
                
                // Check if subcategory already exists
                $existingSubcategory = DB::table('myntrasubcategory')
                    ->where('slug', $subCategorySlug)
                    ->first();

                if (!$existingSubcategory) {
                    // Insert into myntrasubcategory table
                    $subcategoryId = DB::table('myntrasubcategory')->insertGetId([
                        'category_id' => $category->id,
                        'title' => $subCategoryTitle,
                        'slug' => $subCategorySlug,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                } else {
                    $subcategoryId = $existingSubcategory->id;
                }

                // Insert items into myntrasubcategorymenu table if they exist
                if (!empty($subCategoryData['items'])) {
                    foreach ($subCategoryData['items'] as $itemTitle) {
                        $itemSlug = $itemTitle; // Already formatted with hyphens
                        
                        // Check if menu item already exists
                        $existingMenuItem = DB::table('myntrasubcategorymenu')
                            ->where('slug', $itemSlug)
                            ->first();

                        if (!$existingMenuItem) {
                            DB::table('myntrasubcategorymenu')->insert([
                                'subcategory_id' => $subcategoryId,
                                'title' => $itemSlug,
                                'slug' => $itemSlug,
                                'created_at' => now(),
                                'updated_at' => now(),
                            ]);
                        }
                    }
                }
            }
        }
    }
}