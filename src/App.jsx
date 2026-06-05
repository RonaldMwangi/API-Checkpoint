// Import UserList component

import { UserList } from "./components/UserList";


function App() {

  return (

    // Main app container
    <div className="min-h-screen bg-gray-950 text-white p-6">

      {/* Center content */}
      <div className="max-w-6xl mx-auto">

        {/* App heading */}
        <h1 className="text-4xl font-bold text-center mb-10">
          Users Directory
        </h1>

        {/* User list component */}
        <UserList />

      </div>
    </div>
  );
}

export default App;