// Presentational component to display user information
import PropTypes from 'prop-types';
import './UserList.css';
const UserList = ({ users, isLoading, error}) => {
    if(isLoading)   return <div>Loading...</div>;
    if(error)       return <div>Error: {error}</div>;
    if(users.length === 0) return <div>No users available</div>;
    return(
        <div className="container">
        {users.length > 0 && users.map(user => (
            <div className='card' key={user.id}>
                <h2><strong>Name: </strong>{user.name}</h2>
                <p><strong>Email: </strong>{user.email}</p>
                <p><strong>UserName: </strong>{user.username}</p>
                <p><strong>Phone: </strong>{user.phone}</p>
                <p><strong>Website: </strong>{user.website}</p>
                <p><strong>Company: </strong>{user.company.name}</p>
                <p><strong>Address: </strong>{`${user.address.suite}, ${user.address.street}, ${user.address.city}, ${user.address.zipcode}`}</p>
            </div>
        ))}
        </div>
    )
}

UserList.propTypes = {
    users: PropTypes.arrayOf({
        email: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        username: PropTypes.string.isRequired,
        phone: PropTypes.string.isRequired,
        website: PropTypes.string.isRequired,
        company: PropTypes.shape({
            name: PropTypes.string.isRequired
        }).isRequired,
        address: PropTypes.shape({
            suite: PropTypes.string.isRequired,
            street: PropTypes.string.isRequired,
            city: PropTypes.string.isRequired,
            zipcode: PropTypes.string.isRequired
        }).isRequired
    }).isRequired,
    isLoading: PropTypes.bool.isRequired,
    error: PropTypes.string
}
export default UserList;