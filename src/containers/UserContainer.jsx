// Container component to fetch and manage user data
import { useState, useEffect } from 'react';
import UserList from '../components/UserList';

const UserContainer = () => {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchUsers();
    },[])

    const fetchUsers = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users');
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();
            setUsers(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <UserList users={users} isLoading={isLoading} error={error} />
    );
}

export default UserContainer;