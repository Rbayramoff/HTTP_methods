
fetch('https://fakestoreapi.com/products/')
  .then(response => {
    if (!response.ok) {
      throw new Error(`Status: ${response.status}`);
    }
    return response.json(); 
  })
  .then(data => {
    console.log(data); 
  })
  .catch(error => {
    console.error('error:', error);
  });




fetch("https://fakestoreapi.com/products/1")
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));



async function addProduct() {
  const url = "https://fakestoreapi.com/products";

  const newProduct = {
    title: "Leather Wallet",
    price: 45.50,
    description: "Premium quality leather wallet with multiple card slots.",
    image: " ",
    category: "men's clothing"
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct)
    });

    const data = await response.json();
    console.log("Created product:", data);
  } catch (error) {
    console.error("Error:", error);
  }
}

addProduct();
