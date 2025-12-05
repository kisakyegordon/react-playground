import axios from "axios";
import { useEffect, useMemo, useState, type ReactHTMLElement } from "react";

interface Company {
  name: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  company: Company;
}

function UserDirectory() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    setIsLoading(true);
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setUsers(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  const handleSearch = (event: any) => {
    setSearchText(event.target.value);
  };

  const filteredUsers = useMemo(() => {
    if (!searchText) return users;

    return users.filter((user) =>
      user.name.toLocaleLowerCase().includes(searchText.toLocaleLowerCase())
    );
  }, [searchText, users]);

  return (
    <>
      {isLoading && <div>Loading...</div>}
      {error && error}
      <input
        type="text"
        value={searchText}
        placeholder="Search"
        onChange={(e) => handleSearch(e)}
      />

      {filteredUsers.map((user) => (
        <li key={user.id}>
          {user.name} {user.email} {user.company?.name}{" "}
        </li>
      ))}
    </>
  );
}

export default UserDirectory;
