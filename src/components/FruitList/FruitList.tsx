import { useState } from "react";
import styles from "./FruitList.module.css";

interface Props {
  fruits: string[];
  onSelectFruit: (fruit: string) => void;
}

const FruitList = ({ fruits, onSelectFruit }: Props) => {
  const [selectedFruit, setSelectedFruit] = useState(-1);

  return (
    <>
      <h1>Fruits</h1>
      {fruits.length === 0 && <p>No fruits found</p>}
      <ul className={styles.listGroup}>
        {fruits.map((fruit, index) => (
          <li
            className={`${styles.listGroupItem} ${selectedFruit === index ? styles.active : ''}`}
            onClick={() => {
              setSelectedFruit(index);
              onSelectFruit(fruit);
            }}
          >
            {fruit}
          </li>
        ))}
      </ul>
    </>
  );
};

export default FruitList;
