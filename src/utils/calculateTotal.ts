export const calculateTotalAmount = (amounts: string) => {
  const amountArray = amounts
    .split(/[,\n]/)
    .map((a) => a.trim())
    .filter(Boolean);
  const total = amountArray.reduce((sum, amount) => {
    const num = parseFloat(amount);
    return isNaN(num) ? sum : sum + num;
  }, 0);
  return total;
};
