// Import React hooks
import { useEffect, useState } from "react";

// Import axios
import axios from "axios";

export function UserList() {

    // State for storing users
    const [listOfUser, setListOfUser] = useState([]);

    // State for loading
    const [loading, setLoading] = useState(true);

    // State for errors
    const [error, setError] = useState(null);

    // useEffect runs when component mounts
    useEffect(() => {

        // Async function to fetch users
        const fetchUsers = async () => {

            try {

                // API request using axios
                const response = await axios.get(
                    "https://jsonplaceholder.typicode.com/users"
                );

                // Save API data into state
                setListOfUser(response.data);

            } catch (err) {

                // Handle errors
                setError("Failed to fetch users.");

            } finally {

                // Stop loading
                setLoading(false);
            }
        };

        // Call function
        fetchUsers();

    }, []);

    // Loading UI
    if (loading) {
        return (
            <p className="text-center text-xl">
                Loading users...
            </p>
        );
    }

    // Error UI
    if (error) {
        return (
            <p className="text-center text-red-500 text-xl">
                {error}
            </p>
        );
    }

    return (

        // Users grid
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* Map through users */}
            {listOfUser.map((user) => (

                // User card
                <div
                    key={user.id}
                    className="bg-gray-900 p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300"
                >

                    {/* User name */}
                    <h2 className="text-2xl font-bold mb-2">
                        {user.name}
                    </h2>

                    {/* Username */}
                    <p className="text-gray-400 mb-2">
                        @{user.username}
                    </p>

                    {/* Email */}
                    <p className="mb-2">
                        {user.email}
                    </p>

                    {/* Phone */}
                    <p className="mb-2">
                        {user.phone}
                    </p>

                    {/* Website */}
                    <p className="mb-2">
                        {user.website}
                    </p>

                    {/* Company */}
                    <p className="text-blue-400">
                        {user.company.name}
                    </p>
                </div>
            ))}
        </div>
    );
}