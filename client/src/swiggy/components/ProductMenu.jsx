import React, {useState,useEffect} from 'react'
import { API_URL } from '../api'
import { useParams } from 'react-router-dom'
import TopBar from './TopBar'

// const ProductMenu = () => {
//     const [products, setProducts] = useState([]);
  
//     const { firmId, firmName } = useParams();
      
  
//     const productHandler = async () => {
//       try {
//         const response = await fetch(`${API_URL}/product/${firmId}/products`);
//         const newProductData = await response.json();
//         setProducts(newProductData.products);
//       } catch (error) {
//         console.error("product failed to fetch", error);
//       }
//     };
  
//     useEffect(() => {
//       productHandler();
//     }, []);
  
//     return (
//       <>
//         <TopBar />
//         <section className="productSection">
//           <h3>{firmName}</h3>
//           {products.map((item) => {
//             return (
//               <div className="productBox">
//                 <div>
//                   <div><strong>{item.productName}</strong></div>
//                   <div>₹{item.price}</div>
//                   <div>{item.description}</div>
//                 </div>
//                 <div className="productGroup">
//                   <img src={`${API_URL}/uploads/${item.image}`} />
//                   <div className="addButton">ADD</div>
//                 </div>
//               </div>
//             );
//           })}
//         </section>
//       </>
//     );
//   };
  
//   export default ProductMenu;

const ProductMenu = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { firmId, firmName } = useParams();
  
    const productHandler = async () => {
        try {
            const response = await fetch(`${API_URL}/product/${firmId}/products`);
            const newProductData = await response.json();
            setProducts(newProductData.products || []);
            setLoading(false);
        } catch (error) {
            console.error("Product failed to fetch:", error);
            alert("Failed to fetch products");
            setLoading(false);
        }
    };
  
    useEffect(() => {
        productHandler();
    }, [firmId]);
  
    return (
        <>
            <TopBar />
            <section className="productSection">
                <h3>{firmName}</h3>
                {loading ? (
                    <div className="loaderSection">Loading products...</div>
                ) : products.length === 0 ? (
                    <div>No products available</div>
                ) : (
                    products.map((item) => (
                        <div className="productBox" key={item._id}>
                            <div>
                                <div><strong>{item.productName}</strong></div>
                                <div>₹{item.price}</div>
                                <div>{item.description}</div>
                            </div>
                            <div className="productGroup">
                                {item.image && (
                                    <img 
                                        src={`${API_URL}/uploads/${item.image}`} 
                                        alt={item.productName}
                                    />
                                )}
                                <div className="addButton">ADD</div>
                            </div>
                        </div>
                    ))
                )}
            </section>
        </>
    );
};
  
export default ProductMenu;