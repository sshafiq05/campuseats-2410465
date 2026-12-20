# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1

- Tool(s): ChatGPT
- What I asked for: I used ChatGPT to understand React components, JSX syntax, and how to organize the CampusEats project into separate component files. I also asked for help understanding the purpose of the Header, VendorCard, MenuItemCard, and Footer components.
- What I kept, changed or rejected, and why: I used the explanations to understand the structure of each component and how to import and display them in App.jsx. I adapted the vendor and menu information to suit my CampusEats project.
- One thing the AI got wrong and how I fixed it: Some suggested code might not match the exact file structure or component names in my project. I checked the import paths and filenames and corrected them to match my actual project structure.

## Week 2

- Tool(s): ChatGPT
- What I asked for: I used ChatGPT to understand how to use props and state in React, display menu items from vendors.js using the map() method, switch between vendors, and update the cart badge when an item is added.
- What I kept, changed or rejected, and why: I used the explanations to understand how data is passed between components using props and how useState updates the interface. I adapted the code to work with my vendor data, menu items, and cart functionality.
- One thing the AI got wrong and how I fixed it: Suggested code may not always match my existing component structure or prop names. I checked the component imports, prop names, and event handlers to ensure the vendor selection and cart badge worked correctly.

## Week 3

- Tool(s): ChatGPT
- What I asked for: Help with React useEffect, fetching vendor data from a JSON file, cart quantity management, checkout form validation, and CSS.
- What I kept, changed or rejected, and why: I used the code as a starting point and checked how each component connects to App.jsx. I need to replace example vendor data with my own shop information and matric-number-based IDs.
- One thing the AI got wrong and how I fixed it: I checked that component props and data fields matched between the JSON file and the React components, and corrected any mismatch found during testing.

## Week 4

- Tool(s): ChatGPT
- What I asked for: Help with implementing custom hooks, Context API, React Router and my personal feature, Daily Special with Countdown.
- What I kept, changed or rejected, and why: I used the suggested code for useLocalStorage, useVendors, CartProvider, routing and Daily Special. I tested the implementation and adjusted the components to work with my CampusEats vendor data.
- One thing the AI got wrong and how I fixed it: The initial Daily Special implementation displayed only one special item. I updated it to display a special item for each vendor with a link to its vendor page.

## Week 5

- Tool(s): ChatGPT
- What I asked for: Help with Firebase Authentication setup, implementing AuthProvider and useAuth, creating Login and Register pages, protecting routes using ProtectedRoute, and updating the Header to support login and logout functionality. I also asked for help implementing my personal feature, Daily Special with Countdown, to display personalized specials for signed-in users.
- What I kept, changed or rejected, and why: I used the AI-generated code as a reference to complete Firebase authentication and update the routing structure. I adapted HomePage.jsx to display "Today's special for [name]" for signed-in users and show a login link to guests. I kept the existing countdown functionality in DailySpecial.jsx.
- One thing the AI got wrong and how I fixed it: The AI initially assumed that AuthProvider.jsx was missing. However, I discovered that I had misspelled the filename as AuthProvide.jsx. I corrected the filename and checked the import paths to make sure the application could run properly.

## Week 6

- Tool(s): ChatGPT.
- What I asked for: Help with integrating Cloud Firestore into CampusEats, implementing CRUD operations, real-time menu and order updates, and developing my personal feature, Daily Special with Countdown.
- What I kept, changed or rejected, and why: I kept the guidance for Firestore services, onSnapshot listeners, order management and the Daily Special implementation. I adapted the code to my existing CampusEats project structure to preserve the previous features.
- One thing the AI got wrong and how I fixed it: The AI initially suggested integrating the Daily Special countdown into MenuItemCard.jsx. However, my actual homepage used DailySpecial.jsx instead. I corrected the integration in HomePage.jsx and DailySpecial.jsx after checking the existing project files.

## Week 7

- Tool(s): ChatGPT
- What I asked for: I used ChatGPT to understand and implement Firestore Security Rules for users, vendors, menu items and orders. I also asked for help testing access permissions using the Rules Playground and completing my personal feature, Daily Special with Countdown, by allowing vendors to set a daily special and its end time from the dashboard.
- What I kept, changed or rejected, and why: I kept the guidance for implementing vendor menu controls, saving the special end time as a Firestore Timestamp, and testing student permissions. I adapted the code to my existing CampusEats project structure and tested that the Daily Special appeared on the homepage with a working countdown. I also published the Firestore rules and tested that a student could not update the `specialEndsAt` field.
- One thing the AI got wrong and how I fixed it: An initial code suggestion caused a duplicate Firebase import in `vendors.js`, resulting in a Vite error. I fixed it by consolidating the Firestore imports into one import statement and checking the application again.

## Week 8

- Tool(s): ChatGPT, React DevTools Profiler, Vitest, Firebase CLI and Visual Studio Code.

- What I asked for: I used ChatGPT to understand React performance profiling, component optimization, automated testing with Vitest, Firebase Hosting configuration and my Daily Special Countdown feature. I also asked for guidance on integrating pure functions and writing unit tests for my personal feature.

- What I kept, changed or rejected, and why: I kept the suggestions for using memoization, lazy loading, Vitest and React Testing Library. I adapted the testing code and countdown formatting function to match my existing CampusEats components. I also configured Firebase Hosting manually using my personal Firebase project and deployed the production build.

- One thing the AI got wrong and how I fixed it: The initial testing guidance focused on testing the countdown formatting function separately without immediately connecting it to the existing React component. I reviewed my existing `Countdown.jsx` and integrated the tested `formatCountdown()` function into it. I then ran all 15 tests and the production build again to verify the changes.
