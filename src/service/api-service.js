export const getAnimeResponse = async (resource, query = "") => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/${resource}?${query}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch: ${response.status}`);
  }
  return await response.json();
};

export const getNestedAnimeResponse = async (resource, objectProperty, query = "") => {
  const response = await getAnimeResponse(resource, query);
  if (!response.data) {
    throw new Error("No data property found in response");
  }
  return response.data.flatMap(item => item[objectProperty] || []);
};

export const reproduce = (data, gap) => {
  if (!Array.isArray(data) || data.length === 0) {
    return { data: [] };
  }
  
  const first = Math.max(0, Math.floor(Math.random() * (data.length - gap)));
  const last = first + gap;

  return {
    data: data.slice(first, last)
  };
};
