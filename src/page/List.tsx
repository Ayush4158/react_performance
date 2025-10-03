import React, { useCallback, useMemo, useState } from "react";
import Card from "../components/Card";

type Item = {
  id: number;
  title: string;
  name: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  isActive: boolean;
};

type GroupedData = {
  [category: string]: Item[];
};

const List: React.FC = () => {

  const [optData, setOptData] = useState<GroupedData>({})
  
  const data = useMemo(() => {
    return [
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
  }
]
  }, [])


  useMemo(() => {
    if(!data) return 
    const grouped = data.reduce<GroupedData>((acc,curr) => {
      const updatedItem = {...curr, isActive: false}
      if(!acc[curr.category]){
        acc[curr.category] = []
      }
      acc[curr.category].push(updatedItem)
      return acc
    }, {})

    setOptData(grouped)
  }, [data])



  const handleClick = useCallback((id: number, category: string): void => {
     setOptData(prevData => ({
      ...prevData, [category]: prevData[category].map(item => (
        item.id === id ? {...item, isActive: !item.isActive} : item
      ))
     })) 
  }, [])

  return (
    <div className="mt-30 flex flex-col items-center justify-center">
      
      {
        Object.entries(optData).map((item) => {
          return (
            <div key={item[0]} className=" w-[80%] px-2 py-2 bg-white shadow shadow-blue-300">

              <h1 className="text-xl py-2 font-semibold">{item[0]}</h1>
              <div className="flex gap-x-3 gap-y-3 flex-wrap">

              {
                item[1].map((i) => {
                  return (
                    <div key={i.id} className="w-[90%] sm:w-[45%] lg:w-[30%] xl:w-[22%] ">
                      <Card {...i} handleClick={() => handleClick(i.id, i.category)} />
                    </div>
                  )
                })
              }
              </div>

            </div>
          )
        })
      }

    </div>
  );
};

export default List;
