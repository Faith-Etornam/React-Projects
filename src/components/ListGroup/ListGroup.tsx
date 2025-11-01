import styles from "./ListGroup.module.css";
import { useState } from "react";

interface Props {
  items: string[];
  heading: string;
  onSelectItem: (item: string) => void;
}

const ListGroup = ({ items, heading, onSelectItem }: Props) => {
  const [selectedIndex, setSelectedIndex] = useState(-1);

  return (
    <>
      <h1>{heading}</h1>
      {items.length === 0 && <p>No items found</p>}
      <ul className={styles.listGroup}>
        {items.map((item, index) => (
          <li
            key={item}
            className={
              selectedIndex === index
                ? `${styles.listGroupItem} ${styles.active}`
                : `${styles.listGroupItem}`
            }
            onClick={() => {
              setSelectedIndex(index);
              onSelectItem(item)
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
};

export default ListGroup;
