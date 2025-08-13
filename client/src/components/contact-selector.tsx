import { useState } from "react";
import { useContacts, Contact } from "@/hooks/use-contacts";
import { Search, X, Users, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ContactSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectContact: (contact: Contact) => void;
}

export default function ContactSelector({ isOpen, onClose, onSelectContact }: ContactSelectorProps) {
  const { contacts, frequentContacts, loading, searchTerm, setSearchTerm } = useContacts();
  const [showAll, setShowAll] = useState(false);

  const displayContacts = showAll ? contacts : frequentContacts;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-bold text-gray-900">Select Contact</h2>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose} className="p-2">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <Input
              type="text"
              placeholder="Search contacts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex items-center space-x-2 mt-3">
            <Button
              variant={!showAll ? "default" : "outline"}
              size="sm"
              onClick={() => setShowAll(false)}
              className="text-xs"
            >
              <Star className="h-3 w-3 mr-1" />
              Frequent ({frequentContacts.length})
            </Button>
            <Button
              variant={showAll ? "default" : "outline"}
              size="sm"
              onClick={() => setShowAll(true)}
              className="text-xs"
            >
              All Contacts ({contacts.length})
            </Button>
          </div>
        </div>

        <div className="overflow-y-auto max-h-96">
          {loading ? (
            <div className="p-4 space-y-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-1"></div>
                    <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : displayContacts.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="font-medium">No contacts found</p>
              <p className="text-sm mt-1">
                {searchTerm ? 'Try a different search term' : 'No contacts available'}
              </p>
            </div>
          ) : (
            <div className="p-4 space-y-2">
              {displayContacts.map((contact) => (
                <button
                  key={contact.id}
                  onClick={() => onSelectContact(contact)}
                  className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-lg">{contact.avatar}</span>
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <div className="flex items-center space-x-2">
                      <p className="font-medium text-gray-900 truncate">{contact.name}</p>
                      {contact.isFrequent && (
                        <Star className="h-3 w-3 text-yellow-500 fill-current" />
                      )}
                    </div>
                    <p className="text-sm text-gray-500 truncate">{contact.phone}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {!loading && displayContacts.length > 0 && (
          <div className="p-4 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-500">
              {displayContacts.length} contact{displayContacts.length !== 1 ? 's' : ''} shown
            </p>
          </div>
        )}
      </div>
    </div>
  );
}