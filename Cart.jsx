const addToCart = (product) => {
  setCart(prev => {
    const exists = prev.find(i => i.id === product.id);

    if (exists) {
      if (exists.quantity >= product.stock) return prev;
      return prev.map(i =>
        i.id === product.id
          ? { ...i, quantity: i.quantity + 1 }
          : i
      );
    }

    return [...prev, { ...product, quantity: 1 }];
  });
};
