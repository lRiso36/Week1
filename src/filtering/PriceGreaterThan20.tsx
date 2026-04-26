import ProblemCard from "../extras/ProblemCard";

export const PriceGreaterThan20 = () => {
  const products = [
    { id: 1, name: "Sticker Pack", price: 5 },
    { id: 2, name: "Keyboard", price: 55 },
    { id: 3, name: "Mousepad", price: 22 },
  ];

const expensiveProducts = products.filter((product) => {
  return (product.price > 20);
})

  return (
    <ProblemCard
      title="Filter 04 — Filter by value"
      method="filter"
      question="Render products with price > 20."
      dataPreview={products}
    >

      {expensiveProducts.map((product) => {
        return <div>{`${product.name}: $${product.price.toFixed(2)}`}</div>
      })}

    </ProblemCard>
  );
};
