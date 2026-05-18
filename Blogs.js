import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Blogs.css";

function Blogs() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/blogs")
      .then((res) => {
        setBlogs(res.data);
      })
      .catch((err) => {
        console.log("Error fetching blogs:", err);
      });
  }, []);

  return (
    <>
      <Navbar />

      <div className="blogs-page">
        <h1 className="blogs-heading">Latest Blogs</h1>

        <div className="blogs-grid">
          {blogs.map((blog) => (
            <div className="blog-card" key={blog.id}>
              <div className="blog-image-wrap">
                <img
                  src={blog.image_url}
                  alt={blog.title}
                  className="blog-image"
                />
              </div>

              <div className="blog-content">
                <h3>{blog.title}</h3>
                <p>{blog.content}</p>
                <span>By {blog.author}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Blogs;