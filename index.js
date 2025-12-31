async function fetchUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    console.log("Users list:", data);
  } catch (error) {
    console.error("Error fetching users:", error);
  }
}

fetchUsers();