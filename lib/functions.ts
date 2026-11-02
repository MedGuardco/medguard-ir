export const formatPrice = (value: string) => {
  // Remove all non-digit characters
  const numericValue = value.replace(/[^\d]/g, '');

  // Add commas for thousands
  if (numericValue) {
    return numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  return '';
};

export const parsePrice = (value: string) => {
  return parseInt(value.replace(/,/g, '')) || 0;
};