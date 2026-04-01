import { useEffect, useState } from "react";
import "../src/style/layout/_container.scss";
import Card from "./components/Card";
import type { ProductInterface } from "./interface/ProductInterface";

function App() {
  const [productData, setProductData] = useState<ProductInterface[]>([]);
  useEffect(() => {
    const res = fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((resJson) => {
        if(resJson?.products?.length){
          setProductData(resJson?.products)
        }
      })
      .catch((err) => console.log("err", err));
    console.log("res", res);
  }, []);
  return (
    <>
      <div className="page">
        <div className="full-width-container">
          <div className="card-container">
            {/* {data.map((item) => (
            <div key={item.id} className="card">
              <h3>{item.title}</h3>
              <img src={item?.images[0]}/>
              <p>{item.description}</p>
            </div>
          ))} */}
            {productData?.map((item) => (
              <Card className="card">
                <h3>{item?.title}</h3>
                <img src={item?.images[0]} />
                <p>{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
