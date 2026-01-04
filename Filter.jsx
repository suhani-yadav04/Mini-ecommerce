useEffect(() => {
  let temp = [...products];

  if (search) {
    temp = temp.filter(p =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (category !== "all") {
    temp = temp.filter(p => p.category === category);
  }

  if (sort === "low-high") {
    temp.sort((a, b) => a.price - b.price);
  }

  if (sort === "high-low") {
    temp.sort((a, b) => b.price - a.price);
  }

  setFilteredProducts(temp);
}, [search, category, sort, products]);
