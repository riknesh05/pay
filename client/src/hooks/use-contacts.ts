import { useState, useEffect } from 'react';

export interface Contact {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  isFrequent?: boolean;
}

const MOCK_CONTACTS: Contact[] = [
  { id: '1', name: 'Rajesh Kumar', phone: '+91 98765 43210', avatar: '👨‍💼', isFrequent: true },
  { id: '2', name: 'Priya Sharma', phone: '+91 87654 32109', avatar: '👩‍💻', isFrequent: true },
  { id: '3', name: 'Amit Singh', phone: '+91 76543 21098', avatar: '👨‍🎓', isFrequent: true },
  { id: '4', name: 'Sneha Patel', phone: '+91 65432 10987', avatar: '👩‍🎨' },
  { id: '5', name: 'Vikram Gupta', phone: '+91 54321 09876', avatar: '👨‍🔬' },
  { id: '6', name: 'Anita Reddy', phone: '+91 43210 98765', avatar: '👩‍🏫' },
  { id: '7', name: 'Rohit Joshi', phone: '+91 32109 87654', avatar: '👨‍🍳' },
  { id: '8', name: 'Kavya Nair', phone: '+91 21098 76543', avatar: '👩‍⚕️' },
  { id: '9', name: 'Arjun Mehta', phone: '+91 10987 65432', avatar: '👨‍⚖️' },
  { id: '10', name: 'Deepika Agarwal', phone: '+91 09876 54321', avatar: '👩‍🚀' },
];

export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Simulate loading contacts
    const timer = setTimeout(() => {
      setContacts(MOCK_CONTACTS);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.phone.includes(searchTerm)
  );

  const frequentContacts = contacts.filter(contact => contact.isFrequent);

  return {
    contacts: filteredContacts,
    frequentContacts,
    loading,
    searchTerm,
    setSearchTerm,
    totalContacts: contacts.length,
  };
}