# Deploying to Vercel

To deploy your school website to Vercel, follow these steps:

## 1. Prepare your Images
1. Use the `public/` folder in your project.
2. Save your school photos into that folder with these **exact names**:
   *   `logo.png` (School Logo)
   *   `building.png` (Main building photo)
   *   `curriculum.png` (NEP 2020 flyer)
   *   `why_choose.png` (Why Choose Us flyer)
   *   `invitation.png` (Mega Opening invitation)

## 2. Push to GitHub
Upload your entire project folder (including `public/`, `src/`, `package.json`, and `vercel.json`) to a new GitHub repository.

## 3. Connect to Vercel
1. Log in to [Vercel](https://vercel.com).
2. Click **"Add New"** -> **"Project"**.
3. Import your GitHub repository.
4. Vercel will auto-detect the "Vite" settings.
5. Click **"Deploy"**.

## 4. Why images might look broken in this Preview
Now that the code is "Vercel-ready", it looks for `/logo.png`, etc. Since those physical files aren't in the `public/` folder yet here in the editor, they won't show up in this preview. **Once you upload them or deploy to Vercel, they will appear perfectly.**

---
*Note: I have already added the `vercel.json` file for you, which ensures that your website's routing works correctly on Vercel.*
