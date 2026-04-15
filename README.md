# Library-Management

This is a library management API Backend for the management of users and the books.

# Routes and the Endpoints
 ## /users
 GET : Get all the list of users in the system
 POST: Create/Register new User  


 ## /user(id) -> endpoints
 GET :  Get auser by their ID
 PUT : Updating a user by their ID
DELETE : Deleting a user by their ID (check if the user still has an issued book) && (is there any penality/fine to be collected)

## /users/subscription-details/{id}
GET : Get a user subscription by their id
    >> Date of Subscription
    >> Valid Till?
    >> Fine if any ?
    
## /books
GET: Get all the books in the system
POST : To create new book in the system


## /books{id}
GET: Get a book by its ID
PUT : Update a book by its ID
DELETE : Delete a book by its ID

## /books/issued
GET: I want all the issued books


## /books/issued/withFine
GET: Get all issued books with their fine amount

### Subscription Types
   >> Basic(3 Months)
   >> Standard(6 Months)
   >> Premium(12 Months)

> > If a user missed the renewal date, then user should be collected with $100
> > If a user misses his subscription, then user is expected to pay $500
> > If a user misses both  renewal and subscription, then the collected amount should be $200

