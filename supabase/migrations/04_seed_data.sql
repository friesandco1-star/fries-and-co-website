-- Fries & Co Supabase Schema Migration: 04_seed_data.sql
-- Seeds initial restaurant products across all 6 categories:
-- Fries, Loaded Fries, Sandwiches, Combos, Beverages, Dips & Extras.

INSERT INTO public.products (name, description, price, category, sku, image_url, is_active, is_featured, stock_quantity, low_stock_threshold)
VALUES
-- Combos
(
    'Fries & Fizz',
    'Crispy Peri-Peri seasoned fries paired with an ice-cold refreshing beverage.',
    230.00,
    'Combos',
    'FC-COM-001',
    'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=800&q=85',
    true,
    true,
    35,
    5
),
(
    'Snack Pair',
    'Freshly toasted Corn Cheese Sandwich + Golden Classic Salted Fries + Chilled Cold Drink.',
    360.00,
    'Combos',
    'FC-COM-002',
    'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=85',
    true,
    true,
    22,
    5
),
(
    'Loaded Meal',
    'Signature Paneer Tikka Loaded Fries + Chilled Drink + Extra Garlic Aioli Dip.',
    400.00,
    'Combos',
    'FC-COM-003',
    'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=800&q=85',
    true,
    true,
    18,
    4
),
(
    'Share Box for 2',
    'Double loaded fries + Cheesy fries + Corn Cheese Sandwich + 2 Chilled Cold Drinks.',
    550.00,
    'Combos',
    'FC-COM-004',
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=85',
    true,
    true,
    12,
    3
),

-- Fries
(
    'Classic Salted Fries',
    'Crispy golden french fries freshly fried to perfection and lightly seasoned with sea salt.',
    120.00,
    'Fries',
    'FC-FRY-001',
    'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=85',
    true,
    false,
    50,
    10
),
(
    'Peri-Peri Fries',
    'Hot golden crispy fries generously tossed in our signature tangy African peri-peri spice blend.',
    150.00,
    'Fries',
    'FC-FRY-002',
    'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=800&q=85',
    true,
    true,
    45,
    10
),
(
    'Cheesy Jalapeño Fries',
    'Crispy golden fries smothered in warm cheddar cheese sauce and fiery sliced jalapeños.',
    190.00,
    'Fries',
    'FC-FRY-003',
    'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=85',
    true,
    false,
    28,
    6
),

-- Loaded Fries
(
    'Paneer Tikka Loaded Fries',
    'Crispy fries piled high with smoky marinated paneer tikka, spicy tandoori drizzle, onions and mint herbs.',
    240.00,
    'Loaded Fries',
    'FC-LFR-001',
    'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=800&q=85',
    true,
    true,
    20,
    5
),
(
    'Mexican Salsa & Sour Cream Loaded',
    'Loaded fries topped with zesty Mexican tomato salsa, black beans, jalapeños, sour cream and crushed nacho chips.',
    230.00,
    'Loaded Fries',
    'FC-LFR-002',
    'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=800&q=85',
    true,
    false,
    4, -- Low stock demonstration
    5
),
(
    'BBQ Cheddar Loaded Fries',
    'Crisp fries drenched in smoky sweet hickory BBQ sauce, melted sharp cheddar, and scallions.',
    220.00,
    'Loaded Fries',
    'FC-LFR-003',
    'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=85',
    true,
    false,
    16,
    5
),

-- Sandwiches
(
    'Corn Cheese Grilled Sandwich',
    'Golden-grilled white or brown bread stuffed with tender sweet corn, herbs and gooey mozzarella cheese.',
    160.00,
    'Sandwiches',
    'FC-SND-001',
    'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=85',
    true,
    true,
    25,
    6
),
(
    'Paneer Tikka Club Sandwich',
    'Triple-decker toasted sandwich packed with spiced grilled paneer, cucumber, tomatoes and mint mayo.',
    210.00,
    'Sandwiches',
    'FC-SND-002',
    'https://images.unsplash.com/photo-1567234669003-dce7a7a88821?auto=format&fit=crop&w=800&q=85',
    true,
    false,
    0, -- Out of stock demonstration
    5
),
(
    'Veggie Supreme Cheese Melt',
    'Toasted bread layered with crisp capsicum, onions, sweet corn, melted cheddar and house secret spices.',
    170.00,
    'Sandwiches',
    'FC-SND-003',
    'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=800&q=85',
    true,
    false,
    14,
    4
),

-- Beverages
(
    'Chilled Cola (330ml Can)',
    'Refreshing fizzy cold beverage, served chilled.',
    50.00,
    'Beverages',
    'FC-BEV-001',
    'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=85',
    true,
    false,
    60,
    12
),
(
    'Lemon Mint Sparkler',
    'Zesty freshly squeezed lemon juice with crushed mint leaves and sparkling soda.',
    85.00,
    'Beverages',
    'FC-BEV-002',
    'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=85',
    true,
    false,
    30,
    8
),
(
    'Classic Cold Coffee',
    'Creamy, blended iced cold coffee with a rich roasted aroma and chocolate dusting.',
    110.00,
    'Beverages',
    'FC-BEV-003',
    'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=85',
    true,
    false,
    19,
    5
),

-- Dips & Extras
(
    'Signature Garlic Aioli Dip',
    'Rich, silky and creamy roasted garlic dip crafted in-house to pair perfectly with our hot fries.',
    40.00,
    'Dips & Extras',
    'FC-DIP-001',
    'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85',
    true,
    false,
    40,
    10
),
(
    'Spicy Peri-Peri Mayo Dip',
    'Fiery, zesty mayonnaise dip with a bold kick of peri-peri herbs.',
    40.00,
    'Dips & Extras',
    'FC-DIP-002',
    'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=800&q=85',
    true,
    false,
    35,
    10
),
(
    'Warm Cheesy Jalapeño Dip',
    'Velvety melted cheese sauce spiked with pickled jalapeño bits.',
    45.00,
    'Dips & Extras',
    'FC-DIP-003',
    'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=800&q=85',
    true,
    false,
    28,
    8
)
ON CONFLICT (sku) DO NOTHING;
