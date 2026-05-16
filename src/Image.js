
import { useState } from "react";

function Image() {
  const [url, setUrl] = useState("");
  const [images, setImages] = useState([]);

  // Add Image
  function addImage() {
    if (url === "") return;

    setImages([...images, url]);
    setUrl("");
  }

  // Delete Image
  function deleteImage(index) {
    let newImages = images.filter((item, i) => i !== index);
    setImages(newImages);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Gallery App 🖼️</h1>

      {/* Input */}
      <input
        placeholder="Enter image URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      {/* Add Button */}
      <button onClick={addImage} style={{ marginLeft: "10px" }}>
        Add
      </button>

      {/* Images */}
      <div>
        {images.map((img, index) => (
          <div key={index} style={{ margin: "10px" }}>
            <img src={img} width="150" alt="img" />
            <br />
            <button onClick={() => deleteImage(index)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Image;