# Address Book Application


## Features
- Add new contacts
- Search contacts by name or email
- Delete contacts
- Responsive design

## Business Logic Tests

### Contact Object Tests

1. **Contact Creation**
   - ✅ Creates a contact with firstName, lastName, phoneNumber, email, and address
   - ✅ Returns full name using fullName() method
   - ✅ Updates phone number using updatePhone() method
   - ✅ Updates email using updateEmail() method

### AddressBook Object Tests

2. **AddressBook Initialization**
   - ✅ Initializes with empty contacts array and currentId of 0

3. **Contact Management**
   - ✅ Adds contact to contacts array with unique id
   - ✅ Assigns unique ids to multiple contacts
   - ✅ Finds contact by id
   - ✅ Returns false when contact not found
   - ✅ Deletes contact by id
   - ✅ Returns false when trying to delete non-existent contact
   - ✅ Updates contact information
   - ✅ Searches contacts by name or email

## How to Use

1. Open `index.html` in a web browser
2. Fill out the form to add contacts
3. Use the search box to find contacts
4. Click "Delete Contact" to remove contacts
