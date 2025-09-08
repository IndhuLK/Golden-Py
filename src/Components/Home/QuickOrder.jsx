import React from "react";
import quickOrderImg from "/src/assets/quick-order.png"; // your Quick Order image

const QuickOrder = () => {
  return (
    <a
      href="/price" // link to your quick order page
      className="fixed right-4 bottom-24 z-50"
    >
      <img
        src={quickOrderImg}
        alt="Quick Order"
        className="w-18 animate-bounce cursor-pointer"
      />
    </a>
  );
};

export default QuickOrder;
