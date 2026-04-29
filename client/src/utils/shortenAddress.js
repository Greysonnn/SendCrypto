export const shortenAddress = (address) => {
  if (!address || address.length < 10) return "";
  return `${address.slice(0, 5)}...${address.slice(address.length - 4)}`;
};