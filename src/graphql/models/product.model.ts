const products: {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  reviews: {
    rating: number;
    comment?: string;
  }[];
}[] = [
  {
    id: 1,
    name: "Playstation 5 PRO",
    category: "Electronics",
    price: 399.99,
    description:
      "Playstation 5 PRO with full features and 4 games of your choice",
    reviews: [{ rating: 3.9, comment: "Splendid" }],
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

export const addProduct = (
  id: number,
  name: string,
  category: string,
  price: number,
  description: string
) => {
  const newProduct = {
    id,
    name,
    category,
    price,
    description,
    reviews: [],
  };
  products.push(newProduct);
  return newProduct;
};

export const addProductReview = (
  productId: string,
  rating: number,
  comment?: string
) => {
  const product = getProductById(productId);
  if (!product) {
    throw new Error("Product not found");
  }

  product.reviews.push({
    rating,
    comment,
  });

  return product;
};
