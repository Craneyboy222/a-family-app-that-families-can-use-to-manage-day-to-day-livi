import { useEffect, useState } from 'react';
import axios from 'axios';
import Loading from '../components/Loading';
import Error from '../components/Error';
import { UserList } from '../components/UserList';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/admin/users')
      .then(response => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loading />;
  if (error) return <Error message="Failed to load users." />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Users</h1>
      <UserList users={users} />
    </div>
  );
};

export default AdminUsers;