type CartItem = {
  id: number;
  title: string;
  price: number;
  quantity: number;
  onSale: boolean;
};

function summarizeCart(cart: CartItem[]) {
  let itemCount = 0;
  let totalPrice = 0;
  let onSaleItems = 0;

  for (let item of cart) {
    itemCount += item.quantity;
    totalPrice += item.price * item.quantity;

    if (item.onSale === true) {
      onSaleItems++;
    }
  }

  return {
    itemCount: itemCount,
    totalPrice: totalPrice,
    onSaleItems: onSaleItems,
  };
}

const cart: CartItem[] = [
  {
    id: 1,
    title: "Laptop",
    price: 1000,
    quantity: 1,
    onSale: false,
  },
  {
    id: 2,
    title: "Mouse",
    price: 50,
    quantity: 2,
    onSale: true,
  },
  {
    id: 3,
    title: "Keyboard",
    price: 75,
    quantity: 1,
    onSale: false,
  },
];

console.log(summarizeCart(cart));
