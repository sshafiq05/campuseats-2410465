# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
   Imperative UI development involves manually changing DOM elements using JavaScript, while declarative UI development describes how the interface should look based on the current data and state. React makes UI development easier by automatically updating the interface when the data changes.

2. Why must a component name start with a capital letter?
   React uses capitalized names to distinguish custom React components from built-in HTML elements. For example, Header is treated as a React component, while header is treated as an HTML element.

3. What does a fragment <>...</> do, and why not just use a <div>?
   A React fragment allows multiple elements to be returned together without adding an extra DOM element. It helps keep the HTML structure cleaner when an additional <div> is unnecessary.

4. Name one benefit of splitting the UI into small components.
   Splitting the UI into small components makes the code easier to understand, maintain, and reuse. For example, the Header and Footer can be managed separately from the menu items in CampusEats.

## Week 6

### 1. Order Process

When I click the Place Order button, the `handleSubmit()` function in `CheckoutForm.jsx` validates the student's information, including name, mahallah and pickup time. If the information is valid, it calls the checkout handler in `CartPage.jsx`, which executes `placeOrders()` from `services/orders.js`. The `placeOrders()` function groups cart items by vendor and uses Firestore `writeBatch()` and `batch.set()` to create one order document for each vendor. Each order contains information such as studentUid, studentName, vendorName, items, total, pickupTime, mahallah, status and createdAt. After the batch is successfully committed, the cart is cleared using `clearCart()` and the student is redirected to the Orders page. On the Orders page, the `useMyOrders()` hook calls `subscribeToMyOrders()`, which uses Firestore `onSnapshot()` to listen for orders belonging to the current student. The snapshot callback updates the orders state using `setOrders(data)`, so new orders appear automatically without manually calling `setOrders()` from the checkout function.

### 2. Firestore Data Structure

The orders collection is stored at the top level because orders need to be accessed and queried independently from vendor documents. This structure allows the application to retrieve all orders belonging to a particular student using the `studentUid` field, even when the orders come from different vendors. Each order also stores a copy of the vendorName and each item's name and price instead of relying only on document IDs. This approach preserves the original order information even if a vendor changes a menu item's name or price later. It also makes the Orders page easier to display because the application can read the order details directly without performing additional queries to retrieve the original menu information. Therefore, this structure is more suitable for maintaining order history and displaying accurate purchase records.

### 3. My Personal Feature - Daily Special with Countdown

My personal feature is Daily Special with Countdown, developed based on the last digit of my matric number, which is 5. The feature stores its data in the Firestore path `vendors/{vendorId}/menu/{itemId}` using the fields `special` and `specialEndsAt`. The `special` field is a Boolean that determines whether a menu item is a daily special, while `specialEndsAt` stores the ending date and time as a Firestore Timestamp. The `HomePage.jsx` component subscribes to each vendor's menu using `subscribeToMenu()` and receives real-time updates through `onSnapshot()`. It filters the menu items using `item.special === true` and displays the selected items through the `DailySpecial` component. The `Countdown` component reads the Firestore Timestamp using the line `const endTime = endsAt.toDate().getTime();` and calculates the remaining time until the promotion ends. The countdown updates every second, while changes to `specialEndsAt` in Firestore are reflected automatically without refreshing the page.

### 4.3 Bugs, Causes and Fixes

\*\*Bug 1: Missing or insufficient permissions

- What happened: The Seed Firestore page displayed a "Missing or insufficient permissions" error when attempting to load demo data.
- Cause: The Firestore test mode security rules had expired because the configured expiration date had passed.
- Fix: I updated the expiration date in the Firestore security rules to a later date and published the updated rules. After that, the demo data was successfully written to Firestore.

\*\*Bug 2: Daily Special did not appear on the homepage

- What happened: The Daily Special feature did not appear even though the menu item had been configured as a special in Firestore.
- Cause: The homepage was not correctly integrated with the Firestore menu data, and the existing MenuItemCard component was not the component used to display the homepage's Daily Special section.
- Fix: I updated `HomePage.jsx` to subscribe to each vendor's menu using `subscribeToMenu()` and filter items using the `special` field. I also integrated the `DailySpecial` and `Countdown` components to display the special item and its remaining promotion time.

## Week 7

### 1. Explain one Firestore security rule line by line

**Menu rule:**

```javascript
match /menu/{itemId} {
  allow read: if true;
  allow write: if isAdmin() ||
    (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}
```

The `match /menu/{itemId}` statement identifies each menu item document inside a vendor's menu subcollection. The `allow read: if true` rule allows anyone to view menu items, including users who are not signed in. The `allow write` rule allows an administrator to create, update or delete menu items. It also allows a signed-in vendor to write menu items only when their authenticated UID matches the vendor's `ownerUid`. Students cannot modify menu items because they are not administrators or owners of the vendor. This ensures that only authorised users can manage menu data.

### 2. Who can read and write each collection?

| Collection                | Who can read?                                                                                 | Who can write?                                                                                                                                                                                                                            |
| ------------------------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `users`                   | The account owner and admin.                                                                  | The user can create their own profile as a student and update it without changing their role. Admin can create, update and delete user documents.                                                                                         |
| `vendors`                 | Everyone can read approved vendors. The owner and admin can also read their vendor documents. | The vendor owner can update their own vendor document under the security conditions. Admin can create, update and delete vendor documents.                                                                                                |
| `vendors/{vendorId}/menu` | Everyone, including students and visitors.                                                    | Only the vendor owner and admin can create, update or delete menu items.                                                                                                                                                                  |
| `orders`                  | The student who placed the order, the vendor owner and admin.                                 | Students can create their own orders and update only the permitted pickup time or delete their own orders while the status is `Received`. The vendor owner can update the order status. Admin has access according to the security rules. |

These permissions ensure that each collection can only be accessed or modified by authorised users according to their roles.

### 3. Why is hiding vendor buttons in React not enough?

Hiding vendor buttons in React only changes what users can see on the interface. It does not prevent students from accessing Firestore directly through the browser console or other tools. A student could still attempt to update a menu price by calling Firestore functions directly. Firestore Security Rules provide the actual protection because every database request is checked against the published rules. If the authenticated user's UID does not match the vendor's owner UID and the user is not an admin, the write request is rejected. Therefore, security must be enforced at the database level rather than relying only on frontend restrictions.

## Week 8

### 1. Tests

I implemented four test suites using Vitest and React Testing Library, with a total of 15 passing tests.

The Checkout Validation tests check valid and invalid student information, including name length, empty mahallah and pickup time restrictions.

The ProtectedRoute tests check whether unauthenticated users are redirected to the login page, authenticated users can access protected pages, and loading states are displayed correctly.

The MenuItemCard tests verify menu item details, add-to-cart functionality and unavailable item handling.

Finally, the Daily Special Countdown tests verify the remaining time formatting, including two hours and five minutes, less than one minute and an expired countdown.

### 2. Deployment

I deployed my CampusEats application using Firebase Hosting under my personal Firebase project, `campuseats-2410465`.

First, I ran `npm run build` to generate the production files in the `dist` directory. I then configured Firebase Hosting using `firebase init hosting`, selected my existing Firebase project and configured `dist` as the public directory with a single-page application rewrite.

After verifying the configuration, I deployed the application using `firebase deploy --only hosting`.

My live website is https://campuseats-2410465.web.app.

One problem I encountered was that Firebase initially reported that my directory was not a Firebase project when I tried to select it using `firebase use`. I fixed this by initializing Firebase Hosting from my project directory and associating it with my existing Firebase project.

### 3. One Thing I Would Change

One decision I would make differently is to start measuring and optimizing application performance earlier in the development process.

Initially, I focused more on implementing features before investigating unnecessary component re-renders and bundle size.

During Week 8, I used React DevTools Profiler to inspect component rendering and applied performance improvements such as memoization and lazy loading.

If I could do it again, I would profile the application after implementing each major feature. This would help me identify performance issues earlier and avoid making several optimization changes close to the deadline.
