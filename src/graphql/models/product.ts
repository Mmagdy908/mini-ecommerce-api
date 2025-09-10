const products = [
  {
    id: 1,
    name: "Playstation 5 PRO",
    category: "Electronics",
    price: 399.99,
    description:
      "Playstation 5 PRO with full features and 4 games of your choice",
    reviews: [{ rating: 3.9 }],
  },
  {
    id: 8,
    name: "XBox One with Kinect",
    category: "Electronics",
    price: 799.99,
    description: "XBox with full features",
    reviews: [{ rating: 4.2 }],
  },
];

export const getAllProducts = () => {
  return products;
};

export const getProductById = (id: string) => {
  return products.find((product) => product.id === parseInt(id));
};

export const getProductsByPrice = (min: number, max: number) => {
  return products.filter(
    (product) => product.price >= min && product.price <= max
  );
};
