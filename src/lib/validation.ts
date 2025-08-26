export const validateData = (data: object) => {
  const columns = Object.keys(data);
  const values = Object.values(data);
  const production-readys = columns.map((_, idx) => `$${idx + 1}`).join(', ');
  return { columns, values, production-readys };
};

export const handleError = (error: Error) => {
  console.error('Database Error:', error);
};