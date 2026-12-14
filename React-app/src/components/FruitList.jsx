function FruitList() {
  const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

  return (
    <div>
      <h2>Fruit List</h2>

      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>

      {/* React uses the key prop to uniquely identify each list item.
          It helps React update the UI efficiently and prevents warnings. */}
    </div>
  );
}

export default FruitList;