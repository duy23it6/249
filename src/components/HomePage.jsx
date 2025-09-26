import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import {
  addToCart,
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} from "../stores/cartSlice";
import { fetchPosts } from "../stores/postSlice";
import { Button, Spin } from "antd";
import "../App.css";
import { IoMdClose } from "react-icons/io";
import { FaPlus, FaMinus } from "react-icons/fa6";

const products = [
  {
    id: 1,
    name: "iPhone 15",
    price: 1000,
    image: "https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-blue-thumbnew-600x600.jpg",
  },
  {
    id: 2,
    name: "Macbook Pro",
    price: 2000,
    image: "https://ttcenter.com.vn/uploads/product/r3x2m0zr-143-macbook-pro-13-m1-8gb-256gb-like-new.jpg",
  },
  {
    id: 3,
    name: "AirPods Pro",
    price: 300,
    image: "https://tuanphong.vn/pictures/full/2020/03/1584963297-870-tai-nghe-bluetooth-apple-airpods-pro-1.jpg",
  },
];

export default function HomePage() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);
  const posts = useSelector((state) => state.posts.list);
  const postStatus = useSelector((state) => state.posts.status);

  useEffect(() => {
    if (postStatus === "idle") {
      dispatch(fetchPosts());
    }
  }, [postStatus, dispatch]);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="app-container">
      <h1>Redux Cart + Posts Demo</h1>

      <h2>Products</h2>
      <ul className="product-list">
        {products.map((p) => (
          <li key={p.id} className="product-item">
            <img src={p.image} alt={p.name} width={60} height={60} />
            <span className="product-name">{p.name}</span>
            <span className="product-price">${p.price}</span>
            <Button
              type="primary"
              size="small"
              onClick={() => dispatch(addToCart(p))}
            >
              Add to Cart
            </Button>
          </li>
        ))}
      </ul>

      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <ul className="cart-list">
          {cart.map((item) => (
            <li key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} width={50} height={50} />
              <span className="cart-name">
                {item.name} x {item.quantity}
              </span>
              <span className="cart-price">${item.price * item.quantity}</span>
              <div className="cart-actions">
                <Button size="small" onClick={() => dispatch(increaseQty(item.id))}>
                  <FaPlus />
                </Button>
                <Button size="small" onClick={() => dispatch(decreaseQty(item.id))}>
                  <FaMinus />
                </Button>
                <Button danger size="small" onClick={() => dispatch(removeFromCart(item.id))}>
                  <IoMdClose />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="total">Total: ${total}</p>
      <Button className="clear-btn" onClick={() => dispatch(clearCart())} danger>
        Clear Cart
      </Button>

      <h2>Posts (from API)</h2>
      {postStatus === "loading" && <Spin />}
      {postStatus === "succeeded" && (
        <ul>
          {posts.slice(0, 10).map((post) => (
            <li key={post.id}>
              <b>{post.title}</b>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
      {postStatus === "failed" && <p>Failed to load posts.</p>}
    </div>
  );
}
