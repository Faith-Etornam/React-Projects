import { useState } from "react";
import styles from "./ColorList.module.css";

interface Props {
  colors: string[];
  heading: string;
  onSelectColor: (color: string) => void;
}

const ColorList = ({ onSelectColor, colors, heading }: Props) => {
  const [selectedIndex, setSelectedIndex] = useState(-1);
  return (
    <>
      <h1>{heading}</h1>
      <div className={styles.container}>
        {colors.map((item, index) => (
          <div
            key={index}
            className={`${styles.colorBox} ${selectedIndex === index ? styles.active : styles.colorBox} `}
            style={{ backgroundColor: `${item}` }}
            onClick={() => {
              setSelectedIndex(index);
              onSelectColor(item);
            }}
          ></div>
        ))}
      </div>
    </>
  );
};

export default ColorList;
