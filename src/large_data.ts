const list_data = [
  {
    "id": 1,
    "title": "Laptop",
    "name": "Sony",
    "description": "Top-rated in its category.",
    "category": "Electronics",
    "price": 54.01,
    "rating": 3.9
  },
  {
    "id": 2,
    "title": "Design Patterns",
    "name": "Samsung",
    "description": "Affordable and reliable product.",
    "category": "Books",
    "price": 335.04,
    "rating": 4.5
  },
  {
    "id": 3,
    "title": "Design Patterns",
    "name": "Samsung",
    "description": "Affordable and reliable product.",
    "category": "Books",
    "price": 221.49,
    "rating": 4.2
  },
  {
    "id": 4,
    "title": "Hoodie",
    "name": "H&M",
    "description": "Designed for comfort and style.",
    "category": "Clothing",
    "price": 413.69,
    "rating": 3.9
  },
  {
    "id": 5,
    "title": "Jacket",
    "name": "Logitech",
    "description": "Best in class performance.",
    "category": "Clothing",
    "price": 12.54,
    "rating": 3.7
  },
  {
    "id": 6,
    "title": "Denim Jeans",
    "name": "Dell",
    "description": "Top-rated in its category.",
    "category": "Clothing",
    "price": 66.57,
    "rating": 4.4
  },
  {
    "id": 7,
    "title": "Clean Code",
    "name": "Puma",
    "description": "Affordable and reliable product.",
    "category": "Books",
    "price": 398.08,
    "rating": 4.1
  },
  {
    "id": 8,
    "title": "Python Cookbook",
    "name": "HP",
    "description": "Best in class performance.",
    "category": "Books",
    "price": 331.05,
    "rating": 4.5
  },
  {
    "id": 9,
    "title": "Lamp",
    "name": "Apple",
    "description": "High quality and durable.",
    "category": "Home",
    "price": 283.17,
    "rating": 3.7
  },
  {
    "id": 10,
    "title": "Smartwatch",
    "name": "Nike",
    "description": "High quality and durable.",
    "category": "Electronics",
    "price": 28.02,
    "rating": 5.0
  },
  {
    "id": 11,
    "title": "Gym Bag",
    "name": "Levi's",
    "description": "High quality and durable.",
    "category": "Sports",
    "price": 146.29,
    "rating": 4.9
  },
  {
    "id": 12,
    "title": "Board Game",
    "name": "Reebok",
    "description": "Top-rated in its category.",
    "category": "Toys",
    "price": 114.14,
    "rating": 4.2
  },
  {
    "id": 13,
    "title": "Tennis Racket",
    "name": "Adidas",
    "description": "High quality and durable.",
    "category": "Sports",
    "price": 302.34,
    "rating": 4.5
  },
  {
    "id": 14,
    "title": "Design Patterns",
    "name": "Apple",
    "description": "Affordable and reliable product.",
    "category": "Books",
    "price": 412.85,
    "rating": 4.5
  },
  {
    "id": 15,
    "title": "Puzzle",
    "name": "Nike",
    "description": "Customer favorite with great reviews.",
    "category": "Toys",
    "price": 46.61,
    "rating": 5.0
  },
  {
    "id": 16,
    "title": "Running Shoes",
    "name": "Puma",
    "description": "Top-rated in its category.",
    "category": "Sports",
    "price": 23.22,
    "rating": 3.6
  },
  {
    "id": 17,
    "title": "Chair",
    "name": "Logitech",
    "description": "Designed for comfort and style.",
    "category": "Home",
    "price": 47.44,
    "rating": 4.9
  },
  {
    "id": 18,
    "title": "Bed",
    "name": "Apple",
    "description": "Designed for comfort and style.",
    "category": "Home",
    "price": 144.12,
    "rating": 4.6
  },
  {
    "id": 19,
    "title": "Cricket Bat",
    "name": "Dell",
    "description": "Top-rated in its category.",
    "category": "Sports",
    "price": 358.35,
    "rating": 3.7
  },
  {
    "id": 20,
    "title": "Lamp",
    "name": "Logitech",
    "description": "Designed for comfort and style.",
    "category": "Home",
    "price": 39.74,
    "rating": 4.4
  },
  {
    "id": 21,
    "title": "Cotton T-Shirt",
    "name": "Nike",
    "description": "Designed for comfort and style.",
    "category": "Clothing",
    "price": 32.2,
    "rating": 3.5
  },
  {
    "id": 22,
    "title": "Smartwatch",
    "name": "Dell",
    "description": "High quality and durable.",
    "category": "Electronics",
    "price": 73.6,
    "rating": 3.9
  },
  {
    "id": 23,
    "title": "Chair",
    "name": "Adidas",
    "description": "Affordable and reliable product.",
    "category": "Home",
    "price": 251.74,
    "rating": 3.6
  },
  {
    "id": 24,
    "title": "Lamp",
    "name": "Levi's",
    "description": "Designed for comfort and style.",
    "category": "Home",
    "price": 456.01,
    "rating": 3.8
  },
  {
    "id": 25,
    "title": "Lamp",
    "name": "Dell",
    "description": "Customer favorite with great reviews.",
    "category": "Home",
    "price": 98.47,
    "rating": 4.2
  },
  {
    "id": 26,
    "title": "Laptop",
    "name": "HP",
    "description": "Best in class performance.",
    "category": "Electronics",
    "price": 438.05,
    "rating": 4.2
  },
  {
    "id": 27,
    "title": "Cotton T-Shirt",
    "name": "Sony",
    "description": "Affordable and reliable product.",
    "category": "Clothing",
    "price": 139.34,
    "rating": 4.4
  },
  {
    "id": 28,
    "title": "Cricket Bat",
    "name": "Apple",
    "description": "Designed for comfort and style.",
    "category": "Sports",
    "price": 185.8,
    "rating": 4.6
  },
  {
    "id": 29,
    "title": "Sofa",
    "name": "Reebok",
    "description": "Top-rated in its category.",
    "category": "Home",
    "price": 470.54,
    "rating": 4.1
  },
  {
    "id": 30,
    "title": "Hoodie",
    "name": "Logitech",
    "description": "Designed for comfort and style.",
    "category": "Clothing",
    "price": 78.27,
    "rating": 4.3
  },
  {
    "id": 31,
    "title": "Smartwatch",
    "name": "Dell",
    "description": "Customer favorite with great reviews.",
    "category": "Electronics",
    "price": 417.73,
    "rating": 3.6
  },
  {
    "id": 32,
    "title": "Sofa",
    "name": "Reebok",
    "description": "Affordable and reliable product.",
    "category": "Home",
    "price": 276.48,
    "rating": 4.0
  },
  {
    "id": 33,
    "title": "Design Patterns",
    "name": "Puma",
    "description": "Designed for comfort and style.",
    "category": "Books",
    "price": 348.09,
    "rating": 4.5
  },
  {
    "id": 34,
    "title": "Doll",
    "name": "Dell",
    "description": "Affordable and reliable product.",
    "category": "Toys",
    "price": 260.57,
    "rating": 4.9
  },
  {
    "id": 35,
    "title": "Jacket",
    "name": "Adidas",
    "description": "Designed for comfort and style.",
    "category": "Clothing",
    "price": 190.85,
    "rating": 3.8
  },
  {
    "id": 36,
    "title": "Puzzle",
    "name": "Dell",
    "description": "Best in class performance.",
    "category": "Toys",
    "price": 208.16,
    "rating": 4.4
  },
  {
    "id": 37,
    "title": "Bed",
    "name": "Adidas",
    "description": "Customer favorite with great reviews.",
    "category": "Home",
    "price": 488.2,
    "rating": 4.8
  },
  {
    "id": 38,
    "title": "Jacket",
    "name": "Nike",
    "description": "Designed for comfort and style.",
    "category": "Clothing",
    "price": 272.94,
    "rating": 5.0
  },
  {
    "id": 39,
    "title": "Curtains",
    "name": "Sony",
    "description": "High quality and durable.",
    "category": "Home",
    "price": 383.15,
    "rating": 4.4
  },
  {
    "id": 40,
    "title": "Curtains",
    "name": "Levi's",
    "description": "Affordable and reliable product.",
    "category": "Home",
    "price": 49.7,
    "rating": 4.0
  },
  {
    "id": 41,
    "title": "Gym Bag",
    "name": "Apple",
    "description": "High quality and durable.",
    "category": "Sports",
    "price": 449.58,
    "rating": 4.7
  },
  {
    "id": 42,
    "title": "Football",
    "name": "Sony",
    "description": "Designed for comfort and style.",
    "category": "Sports",
    "price": 213.16,
    "rating": 4.8
  },
  {
    "id": 43,
    "title": "Denim Jeans",
    "name": "Logitech",
    "description": "Designed for comfort and style.",
    "category": "Clothing",
    "price": 288.12,
    "rating": 4.9
  },
  {
    "id": 44,
    "title": "Wireless Mouse",
    "name": "Levi's",
    "description": "Designed for comfort and style.",
    "category": "Electronics",
    "price": 234.62,
    "rating": 4.4
  },
  {
    "id": 45,
    "title": "Wireless Mouse",
    "name": "Samsung",
    "description": "Top-rated in its category.",
    "category": "Electronics",
    "price": 176.54,
    "rating": 4.4
  },
  {
    "id": 46,
    "title": "Mechanical Keyboard",
    "name": "Reebok",
    "description": "Designed for comfort and style.",
    "category": "Electronics",
    "price": 20.24,
    "rating": 4.4
  },
  {
    "id": 47,
    "title": "Wireless Mouse",
    "name": "Levi's",
    "description": "Affordable and reliable product.",
    "category": "Electronics",
    "price": 215.75,
    "rating": 3.9
  },
  {
    "id": 48,
    "title": "Action Figure",
    "name": "H&M",
    "description": "High quality and durable.",
    "category": "Toys",
    "price": 222.54,
    "rating": 3.6
  },
  {
    "id": 49,
    "title": "AI Fundamentals",
    "name": "Reebok",
    "description": "Affordable and reliable product.",
    "category": "Books",
    "price": 351.29,
    "rating": 4.1
  },
  {
    "id": 50,
    "title": "Bluetooth Speaker",
    "name": "Dell",
    "description": "High quality and durable.",
    "category": "Electronics",
    "price": 48.06,
    "rating": 4.3
  },
  {
    "id": 51,
    "title": "Smartwatch",
    "name": "Puma",
    "description": "Designed for comfort and style.",
    "category": "Electronics",
    "price": 89.6,
    "rating": 5.0
  },
  {
    "id": 52,
    "title": "Mechanical Keyboard",
    "name": "H&M",
    "description": "Customer favorite with great reviews.",
    "category": "Electronics",
    "price": 29.54,
    "rating": 5.0
  },
  {
    "id": 53,
    "title": "Board Game",
    "name": "H&M",
    "description": "Top-rated in its category.",
    "category": "Toys",
    "price": 260.41,
    "rating": 3.7
  },
  {
    "id": 54,
    "title": "Board Game",
    "name": "Adidas",
    "description": "Affordable and reliable product.",
    "category": "Toys",
    "price": 414.04,
    "rating": 4.3
  },
  {
    "id": 55,
    "title": "AI Fundamentals",
    "name": "Levi's",
    "description": "Designed for comfort and style.",
    "category": "Books",
    "price": 306.96,
    "rating": 4.5
  },
  {
    "id": 56,
    "title": "Bluetooth Speaker",
    "name": "H&M",
    "description": "Designed for comfort and style.",
    "category": "Electronics",
    "price": 454.2,
    "rating": 3.8
  },
  {
    "id": 57,
    "title": "Mechanical Keyboard",
    "name": "Apple",
    "description": "Best in class performance.",
    "category": "Electronics",
    "price": 251.26,
    "rating": 4.7
  },
  {
    "id": 58,
    "title": "Cap",
    "name": "Reebok",
    "description": "Top-rated in its category.",
    "category": "Clothing",
    "price": 356.55,
    "rating": 3.8
  },
  {
    "id": 59,
    "title": "Sneakers",
    "name": "Nike",
    "description": "High quality and durable.",
    "category": "Clothing",
    "price": 279.57,
    "rating": 4.4
  },
  {
    "id": 60,
    "title": "React.js Guide",
    "name": "Puma",
    "description": "Customer favorite with great reviews.",
    "category": "Books",
    "price": 230.25,
    "rating": 4.3
  },
  {
    "id": 61,
    "title": "Wireless Mouse",
    "name": "H&M",
    "description": "Affordable and reliable product.",
    "category": "Electronics",
    "price": 125.51,
    "rating": 4.5
  },
  {
    "id": 62,
    "title": "Cotton T-Shirt",
    "name": "Apple",
    "description": "Top-rated in its category.",
    "category": "Clothing",
    "price": 377.48,
    "rating": 5.0
  },
  {
    "id": 63,
    "title": "LEGO Set",
    "name": "Apple",
    "description": "High quality and durable.",
    "category": "Toys",
    "price": 395.98,
    "rating": 4.1
  },
  {
    "id": 64,
    "title": "Gym Bag",
    "name": "Levi's",
    "description": "Best in class performance.",
    "category": "Sports",
    "price": 185.31,
    "rating": 4.5
  },
  {
    "id": 65,
    "title": "Design Patterns",
    "name": "Apple",
    "description": "Designed for comfort and style.",
    "category": "Books",
    "price": 132.45,
    "rating": 4.8
  },
  {
    "id": 66,
    "title": "Tennis Racket",
    "name": "Sony",
    "description": "Designed for comfort and style.",
    "category": "Sports",
    "price": 99.93,
    "rating": 4.6
  },
  {
    "id": 67,
    "title": "Smartwatch",
    "name": "Sony",
    "description": "Top-rated in its category.",
    "category": "Electronics",
    "price": 448.57,
    "rating": 3.7
  },
  {
    "id": 68,
    "title": "React.js Guide",
    "name": "Nike",
    "description": "Best in class performance.",
    "category": "Books",
    "price": 87.3,
    "rating": 3.9
  },
  {
    "id": 69,
    "title": "Doll",
    "name": "Adidas",
    "description": "Top-rated in its category.",
    "category": "Toys",
    "price": 352.97,
    "rating": 3.7
  },
  {
    "id": 70,
    "title": "AI Fundamentals",
    "name": "Dell",
    "description": "Affordable and reliable product.",
    "category": "Books",
    "price": 34.79,
    "rating": 4.8
  },
  {
    "id": 71,
    "title": "Gym Bag",
    "name": "Logitech",
    "description": "Designed for comfort and style.",
    "category": "Sports",
    "price": 79.59,
    "rating": 4.9
  },
  {
    "id": 72,
    "title": "Remote Car",
    "name": "Sony",
    "description": "Customer favorite with great reviews.",
    "category": "Toys",
    "price": 365.98,
    "rating": 3.9
  },
  {
    "id": 73,
    "title": "Board Game",
    "name": "H&M",
    "description": "Designed for comfort and style.",
    "category": "Toys",
    "price": 60.46,
    "rating": 4.6
  },
  {
    "id": 74,
    "title": "Curtains",
    "name": "Nike",
    "description": "Designed for comfort and style.",
    "category": "Home",
    "price": 387.15,
    "rating": 4.4
  },
  {
    "id": 75,
    "title": "Gym Bag",
    "name": "Logitech",
    "description": "Top-rated in its category.",
    "category": "Sports",
    "price": 474.63,
    "rating": 3.7
  },
  {
    "id": 76,
    "title": "Football",
    "name": "HP",
    "description": "Customer favorite with great reviews.",
    "category": "Sports",
    "price": 395.53,
    "rating": 4.2
  },
  {
    "id": 77,
    "title": "Cricket Bat",
    "name": "H&M",
    "description": "Best in class performance.",
    "category": "Sports",
    "price": 303.99,
    "rating": 4.0
  },
  {
    "id": 78,
    "title": "Remote Car",
    "name": "Dell",
    "description": "High quality and durable.",
    "category": "Toys",
    "price": 243.51,
    "rating": 4.1
  },
  {
    "id": 79,
    "title": "Hoodie",
    "name": "Samsung",
    "description": "Best in class performance.",
    "category": "Clothing",
    "price": 22.33,
    "rating": 4.9
  },
  {
    "id": 80,
    "title": "Dining Table",
    "name": "Apple",
    "description": "Affordable and reliable product.",
    "category": "Home",
    "price": 13.83,
    "rating": 3.9
  },
  {
    "id": 81,
    "title": "Smartwatch",
    "name": "Logitech",
    "description": "Affordable and reliable product.",
    "category": "Electronics",
    "price": 220.55,
    "rating": 3.8
  },
  {
    "id": 82,
    "title": "Design Patterns",
    "name": "Sony",
    "description": "Customer favorite with great reviews.",
    "category": "Books",
    "price": 427.83,
    "rating": 4.7
  },
  {
    "id": 83,
    "title": "React.js Guide",
    "name": "Reebok",
    "description": "Best in class performance.",
    "category": "Books",
    "price": 466.22,
    "rating": 3.6
  },
  {
    "id": 84,
    "title": "AI Fundamentals",
    "name": "Apple",
    "description": "Best in class performance.",
    "category": "Books",
    "price": 189.3,
    "rating": 4.5
  },
  {
    "id": 85,
    "title": "React.js Guide",
    "name": "Nike",
    "description": "Top-rated in its category.",
    "category": "Books",
    "price": 355.39,
    "rating": 5.0
  },
  {
    "id": 86,
    "title": "Remote Car",
    "name": "Logitech",
    "description": "Affordable and reliable product.",
    "category": "Toys",
    "price": 45.48,
    "rating": 4.2
  },
  {
    "id": 87,
    "title": "Hoodie",
    "name": "Reebok",
    "description": "Customer favorite with great reviews.",
    "category": "Clothing",
    "price": 191.36,
    "rating": 4.5
  },
  {
    "id": 88,
    "title": "Smartwatch",
    "name": "Reebok",
    "description": "Affordable and reliable product.",
    "category": "Electronics",
    "price": 172.68,
    "rating": 4.3
  },
  {
    "id": 89,
    "title": "Tennis Racket",
    "name": "Apple",
    "description": "Best in class performance.",
    "category": "Sports",
    "price": 394.4,
    "rating": 4.0
  },
  {
    "id": 90,
    "title": "Puzzle",
    "name": "Apple",
    "description": "High quality and durable.",
    "category": "Toys",
    "price": 438.25,
    "rating": 3.8
  },
  {
    "id": 91,
    "title": "Bluetooth Speaker",
    "name": "Nike",
    "description": "Customer favorite with great reviews.",
    "category": "Electronics",
    "price": 220.37,
    "rating": 4.3
  },
  {
    "id": 92,
    "title": "Puzzle",
    "name": "Reebok",
    "description": "Top-rated in its category.",
    "category": "Toys",
    "price": 493.14,
    "rating": 3.9
  },
  {
    "id": 93,
    "title": "Puzzle",
    "name": "HP",
    "description": "Top-rated in its category.",
    "category": "Toys",
    "price": 349.86,
    "rating": 4.4
  },
  {
    "id": 94,
    "title": "Laptop",
    "name": "Dell",
    "description": "High quality and durable.",
    "category": "Electronics",
    "price": 424.41,
    "rating": 3.6
  },
  {
    "id": 95,
    "title": "Design Patterns",
    "name": "Adidas",
    "description": "High quality and durable.",
    "category": "Books",
    "price": 404.0,
    "rating": 4.8
  },
  {
    "id": 96,
    "title": "Football",
    "name": "Puma",
    "description": "Affordable and reliable product.",
    "category": "Sports",
    "price": 397.71,
    "rating": 4.5
  },
  {
    "id": 97,
    "title": "Lamp",
    "name": "Reebok",
    "description": "Best in class performance.",
    "category": "Home",
    "price": 279.53,
    "rating": 4.7
  },
  {
    "id": 98,
    "title": "Hoodie",
    "name": "HP",
    "description": "Top-rated in its category.",
    "category": "Clothing",
    "price": 150.85,
    "rating": 4.0
  },
  {
    "id": 99,
    "title": "Board Game",
    "name": "H&M",
    "description": "Top-rated in its category.",
    "category": "Toys",
    "price": 112.47,
    "rating": 4.5
  },
  {
    "id": 100,
    "title": "Denim Jeans",
    "name": "Levi's",
    "description": "Designed for comfort and style.",
    "category": "Clothing",
    "price": 69.97,
    "rating": 3.8
  }
]

export {list_data}