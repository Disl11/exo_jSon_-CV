export async function fetchData() {
  const response = await fetch("users.json");
  const users = await response.json();
  return users;
}
