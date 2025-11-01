// import { useReducer } from "react";
import "./App.css";
import ColorList from "./components/ColorList";
import FruitList from "./components/FruitList";
import ListGroup from "./components/ListGroup";

const items = ["New York", "Ghana", "Japan", "Rwanda", "Canada"];

const colors = [
  "red",
  "blue",
  "green",
  "skyblue",
  "dodgerblue",
  "indigo",
  "tomato",
];

const fruits = ['Apple', 'Orange', 'Grapes', 'Cherry', 'Pawpaw']

const handleSelectItem = (item: string) => {
  console.log(item);
};

function App() {
  return (
    <>
      <ListGroup heading="List" items={items} onSelectItem={handleSelectItem} />
      <ColorList colors={colors} heading="Colors" onSelectColor={(item) => console.log(item)} />
      <FruitList fruits={fruits} onSelectFruit={handleSelectItem}/>
    </>
  );
}

export default App;
