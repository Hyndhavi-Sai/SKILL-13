import { useState } from "react";
import AddStudent from "./AddStudent";
import StudentList from "./StudentList";

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <AddStudent refresh={() => setRefresh(!refresh)} />
      <StudentList refresh={refresh} />
    </div>
  );
}

export default App;