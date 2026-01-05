import { useState } from 'react';
import './App.css'
import Form from './components/Form'
import Navbar from './components/Navbar'
import ContactList from './components/ContactList';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  const handleAddContact = () => {
    setRefreshKey(prev => prev + 1);
  };
  

  return (
    <>
      <header className="bg-gray-600 text-white p-4">
        <h1 className="text-3xl font-bold">Contact Manager</h1>
      </header>
      <Form onContactAdded={handleAddContact}/>
      <ContactList key={refreshKey}/>
    
      
    </>
  )
}

export default App
