### ⚠️ Important Security Notice (StackBlitz Users)

If you are working on this task using StackBlitz, remember to delete your firebase.js file before submitting your code.

#### Why?

Your Firebase configuration contains sensitive credentials. When working on StackBlitz, these files can be publicly exposed, which may lead to security risks such as unauthorized access to your Firebase project.

### Before submission:

- Remove firebase.js

For in-person (IRL) classes, it is recommended to download the project and run it locally for better security.

### List and Delete Images from Firebase Storage

#### Task:

Create a React component that retrieves a list of images from a Firebase Storage folder, displays image previews, and allows deleting a selected image.

#### Instructions:

1. **Create a React Component:**

   - Retrieve a list of images from a Firebase Storage folder (either file names or download URLs).
   - Display each image as a preview on the page.
   - Add a delete button or click action for each image.
   - When a user deletes an image, remove it from Firebase Storage.

2. **Firebase Setup:**

   - Ensure Firebase Storage is configured and initialized in the React project.
   - Students should verify that listing, previewing and deleting images works correctly.

3. **Expected Interactions:**

   - **List Images:**

     - Component fetches and displays a simple list of images (file names or URLs).
     - Image previews are shown on the page.

   - **Delete an Image:**
     - User clicks the delete action for a specific image.
     - The image is removed from Firebase Storage.
     - The list of images updates to reflect the deletion.

**Files to Work On:** `ImageList.jsx` (React component for listing and deleting images)

4. **Testing the Component:**

   - Verify that the list of images is displayed correctly.
   - Verify that clicking delete removes the image from Firebase Storage and updates the UI.
   - Ensure that invalid or missing images are handled gracefully.

5. **Reference:**

   - React Form: https://www.w3schools.com/react/react_forms_submit.asp
   - Firebase Storage Upload Files: https://firebase.google.com/docs/storage/web/upload-files#upload_files
   - Firebase Storage Download Files: https://firebase.google.com/docs/storage/web/download-files#download_data_via_url
