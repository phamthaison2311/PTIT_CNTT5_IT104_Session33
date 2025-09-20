interface Product {
  id: number;
  name_product: string;
  image: string;
  content: string;
  price: number;
  quantity: number;
  remaining_quantity: number;
}

const initialProducts: Product[] = [
  {
    id: 1,
    name_product: "Pizza",
    image:
      "https://anybuy.vn/tin-tuc/wp-content/uploads/2014/05/nhung-dieu-ban-chua-biet-ve-pizza-1.jpg",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut delenitil",
    price: 30,
    quantity: 0,
    remaining_quantity: 100,
  },

  {
    id: 2,
    name_product: "Hamburger",
    image:
      "https://smartcdn.gprod.postmedia.digital/vancouversun/wp-content/uploads/2022/02/npost-pic-beans.jpg?h=120&sig=lyYV9DGdBNUWb7ajPrVe5w:/.....",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut delenitil",
    price: 15,
    quantity: 0,
    remaining_quantity: 100,
  },

  {
    id: 3,
    name_product: "Bread",
    image:
      "https://i.pinimg.com/200x150/1d/6f/7a/1d6f7a70e437cea93590ed1af9e21dcb.jpg",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut delenitil",
    price: 20,
    quantity: 0,
    remaining_quantity: 100,
  },

  {
    id: 4,
    name_product: "Cake",
    image:
      "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTXv8Ob3kArgMQ6wZ3jrFpctBCf0wAiUotdqvnm3ZfVozIjwyl5",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut delenitil",
    price: 10,
    quantity: 0,
    remaining_quantity: 100,
  },
];

type ProductAction = {
  type: "updateQuantity";
  payload: { id: number; quantity: number };
};

export const Products = (
  state: Product[] = initialProducts,
  action: ProductAction
): Product[] => {
  switch (action.type) {
    case "updateQuantity":
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      );
    default:
      return state;
  }
};
