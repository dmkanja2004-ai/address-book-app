function Contact(firstName, lastName, phoneNumber, email, address) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.phoneNumber = phoneNumber;
    this.email = email;
    this.address = address;
}

Contact.prototype.fullName = function() {
    return this.firstName + " " + this.lastName;
};

Contact.prototype.updatePhone = function(newPhoneNumber) {
    this.phoneNumber = newPhoneNumber;
    return this.phoneNumber;
};

Contact.prototype.updateEmail = function(newEmail) {
    this.email = newEmail;
    return this.email;
};

function AddressBook() {
    this.contacts = [];
    this.currentId = 0;
}

AddressBook.prototype.addContact = function(contact) {
    contact.id = this.assignId();
    this.contacts.push(contact);
    return contact.id;
};

AddressBook.prototype.assignId = function() {
    this.currentId += 1;
    return this.currentId;
};

AddressBook.prototype.findContact = function(id) {
    for (let i = 0; i < this.contacts.length; i++) {
        if (this.contacts[i].id == id) {
            return this.contacts[i];
        }
    }
    return false;
};

AddressBook.prototype.deleteContact = function(id) {
    for (let i = 0; i < this.contacts.length; i++) {
        if (this.contacts[i].id == id) {
            this.contacts.splice(i, 1);
            return true;
        }
    }
    return false;
};

AddressBook.prototype.updateContact = function(id, updatedContact) {
    const contact = this.findContact(id);
    if (!contact) return false;
    
    if (updatedContact.firstName) contact.firstName = updatedContact.firstName;
    if (updatedContact.lastName) contact.lastName = updatedContact.lastName;
    if (updatedContact.phoneNumber) contact.phoneNumber = updatedContact.phoneNumber;
    if (updatedContact.email) contact.email = updatedContact.email;
    if (updatedContact.address) contact.address = updatedContact.address;
    
    return true;
};

AddressBook.prototype.searchContacts = function(searchTerm) {
    if (!searchTerm) return this.contacts;
    
    const results = [];
    const term = searchTerm.toLowerCase();
    
    for (let i = 0; i < this.contacts.length; i++) {
        const contact = this.contacts[i];
        const fullName = contact.fullName().toLowerCase();
        const email = contact.email.toLowerCase();
        
        if (fullName.includes(term) || email.includes(term)) {
            results.push(contact);
        }
    }
    
    return results;
};