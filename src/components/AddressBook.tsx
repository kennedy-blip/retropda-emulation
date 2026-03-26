import { useState } from 'react'
import { Contact } from '../App'

interface AddressBookProps {
  contacts: Contact[]
  setContacts: (contacts: Contact[]) => void
  graffitiText: string
  setGraffitiText: (text: string) => void
}

export function AddressBook({ contacts, setContacts, graffitiText, setGraffitiText }: AddressBookProps) {
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingContact, setEditingContact] = useState<Contact | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    company: ''
  })

  const filteredContacts = contacts.filter(c =>
    `${c.firstName} ${c.lastName} ${c.company}`.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a, b) => a.lastName.localeCompare(b.lastName))

  const handleAdd = () => {
    if (formData.firstName || formData.lastName) {
      const newContact: Contact = {
        id: Date.now().toString(),
        ...formData
      }
      setContacts([...contacts, newContact])
      setFormData({ firstName: '', lastName: '', phone: '', email: '', company: '' })
      setShowAddForm(false)
      setGraffitiText('')
    }
  }

  const handleEdit = () => {
    if (editingContact && (formData.firstName || formData.lastName)) {
      setContacts(contacts.map(c =>
        c.id === editingContact.id
          ? { ...c, ...formData }
          : c
      ))
      setEditingContact(null)
      setSelectedContact({ ...editingContact, ...formData })
      setFormData({ firstName: '', lastName: '', phone: '', email: '', company: '' })
      setGraffitiText('')
    }
  }

  const handleDelete = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id))
    setSelectedContact(null)
  }

  const startEdit = (contact: Contact) => {
    setEditingContact(contact)
    setFormData({
      firstName: contact.firstName,
      lastName: contact.lastName,
      phone: contact.phone,
      email: contact.email,
      company: contact.company
    })
  }

  // Auto-open add form when graffiti text is entered
  if (graffitiText && !showAddForm && !editingContact && !selectedContact) {
    setShowAddForm(true)
    setFormData(prev => ({ ...prev, lastName: graffitiText }))
    setGraffitiText('')
  }

  return (
    <div className="h-full flex flex-col text-gray-800">
      {/* Search Bar */}
      <div className="px-2 py-1 bg-[#8a9d72] border-b border-[#6b7d56]">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search..."
          className="w-full px-2 py-0.5 text-[10px] bg-[#9ead86] border border-[#6b7d56] rounded focus:outline-none"
        />
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden flex">
        {/* Contact List */}
        <div className="w-1/2 border-r border-[#6b7d56] overflow-y-auto">
          {filteredContacts.length === 0 ? (
            <div className="text-center text-[10px] text-gray-600 p-2">
              No contacts found
            </div>
          ) : (
            filteredContacts.map((contact) => (
              <button
                key={contact.id}
                onClick={() => {
                  setSelectedContact(contact)
                  setShowAddForm(false)
                  setEditingContact(null)
                }}
                className={`w-full text-left px-2 py-1.5 text-[10px] border-b border-[#6b7d56] hover:bg-[#7a8d62] ${
                  selectedContact?.id === contact.id ? 'bg-[#7a8d62]' : ''
                }`}
              >
                <div className="font-bold">{contact.lastName}, {contact.firstName}</div>
                {contact.company && (
                  <div className="text-[8px] text-gray-700">{contact.company}</div>
                )}
              </button>
            ))
          )}
        </div>

        {/* Detail/Form Panel */}
        <div className="w-1/2 p-2 overflow-y-auto">
          {showAddForm || editingContact ? (
            <div className="space-y-2">
              <div className="text-[10px] font-bold text-gray-700">
                {editingContact ? 'Edit Contact' : 'New Contact'}
              </div>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                placeholder="First Name"
                className="w-full px-2 py-1 text-[10px] bg-[#9ead86] border border-[#6b7d56] rounded focus:outline-none"
              />
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                placeholder="Last Name"
                className="w-full px-2 py-1 text-[10px] bg-[#9ead86] border border-[#6b7d56] rounded focus:outline-none"
              />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Phone"
                className="w-full px-2 py-1 text-[10px] bg-[#9ead86] border border-[#6b7d56] rounded focus:outline-none"
              />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Email"
                className="w-full px-2 py-1 text-[10px] bg-[#9ead86] border border-[#6b7d56] rounded focus:outline-none"
              />
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Company"
                className="w-full px-2 py-1 text-[10px] bg-[#9ead86] border border-[#6b7d56] rounded focus:outline-none"
              />
              <div className="flex gap-2 pt-1">
                <button
                  onClick={editingContact ? handleEdit : handleAdd}
                  className="flex-1 py-1 text-[10px] bg-[#6b7d56] text-white rounded hover:bg-[#5a6d46]"
                >
                  {editingContact ? 'Save' : 'Add'}
                </button>
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingContact(null)
                    setFormData({ firstName: '', lastName: '', phone: '', email: '', company: '' })
                  }}
                  className="flex-1 py-1 text-[10px] bg-[#7a8d62] rounded hover:bg-[#6b7d56]"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : selectedContact ? (
            <div className="space-y-2">
              <div className="text-center pb-2 border-b border-[#6b7d56]">
                <div className="w-10 h-10 mx-auto bg-[#7a8d62] rounded-full flex items-center justify-center text-lg border border-[#5a6d46]">
                  👤
                </div>
                <div className="text-[11px] font-bold mt-1">
                  {selectedContact.firstName} {selectedContact.lastName}
                </div>
                {selectedContact.company && (
                  <div className="text-[9px] text-gray-700">{selectedContact.company}</div>
                )}
              </div>
              <div className="space-y-1.5 text-[10px]">
                {selectedContact.phone && (
                  <div>
                    <span className="text-gray-600">Phone:</span>
                    <div className="font-mono">{selectedContact.phone}</div>
                  </div>
                )}
                {selectedContact.email && (
                  <div>
                    <span className="text-gray-600">Email:</span>
                    <div className="text-[9px] break-all">{selectedContact.email}</div>
                  </div>
                )}
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => startEdit(selectedContact)}
                  className="flex-1 py-1 text-[10px] bg-[#6b7d56] text-white rounded hover:bg-[#5a6d46]"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(selectedContact.id)}
                  className="flex-1 py-1 text-[10px] bg-[#7a8d62] rounded hover:bg-[#6b7d56]"
                >
                  Delete
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center text-[10px] text-gray-600 mt-4">
              Select a contact to view details
            </div>
          )}
        </div>
      </div>

      {/* Add Button */}
      {!showAddForm && !editingContact && (
        <div className="p-2 border-t border-[#6b7d56]">
          <button
            onClick={() => {
              setShowAddForm(true)
              setSelectedContact(null)
            }}
            className="w-full py-1 text-[10px] bg-[#6b7d56] text-white rounded hover:bg-[#5a6d46]"
          >
            + New Contact
          </button>
        </div>
      )}
    </div>
  )
}
