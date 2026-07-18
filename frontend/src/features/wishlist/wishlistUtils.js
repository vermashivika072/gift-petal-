export function isWishlisted(wishlist, productId) {
  return wishlist.some((item) => item.id === productId);
}
