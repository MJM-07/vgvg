# 🚀 Quick Start Guide - EduTech Academy

Get the website running in **60 seconds**!

## Step 1: Open the Website

### On Your Computer
1. Download all files from the outputs folder
2. Keep the folder structure intact:
   ```
   EduTech-Academy/
   ├── index.html
   ├── courses.html
   ├── about.html
   ├── contact.html
   ├── css/
   │   └── style.css
   └── js/
       └── main.js
   ```
3. **Double-click `index.html`** to open in your browser

That's it! The website is now running.

## Step 2: Test All Features

### Navigation
- ✅ Click all menu links (Home, Courses, About Us, Contact)
- ✅ Click logo to return to home
- ✅ Click Login button

### Home Page
- ✅ Click "Enroll Now" button
- ✅ Click "Explore Courses" button
- ✅ Click "View Details" on any course card

### Courses Page
- ✅ Click category filter buttons
- ✅ Watch courses filter by category
- ✅ Click "Enroll Now" on any course

### About Us Page
- ✅ Read mission and vision
- ✅ View statistics
- ✅ See team member cards

### Contact & Registration Page
- ✅ Click "Show Current Time" button (shows time in alert)
- ✅ View embedded Google Map
- ✅ Fill out registration form (validation works!)
- ✅ Try submitting form (HTML5 validation)

## Step 3: Customize for Your Needs

### Quick Customization

#### Change Academy Name
In each HTML file, find and replace:
```html
<!-- Old -->
<span class="logo-text">EduTech Academy</span>

<!-- New -->
<span class="logo-text">Your Academy Name</span>
```

#### Change Colors
Open `css/style.css` and modify:
```css
:root {
    --primary-color: #0066cc;        /* Change this blue */
    --secondary-color: #004999;      /* Change this dark blue */
    --accent-color: #FF6B35;         /* Change this orange */
}
```

#### Update Course Information
In `courses.html`, find course cards and update:
```html
<h6 class="card-title fw-bold">Your Course Title</h6>
<p class="card-text text-muted small">Duration: 4 weeks</p>
<p class="card-text text-muted small">Fee: $49</p>
```

#### Add Your Contact Information
In `contact.html`, find and update:
```html
<p class="text-muted">📍 Your Address</p>
<p class="text-muted">📞 +880 Your-Phone</p>
<p class="text-muted">📧 your-email@example.com</p>
```

#### Change Team Members
In `about.html`, update team member cards:
```html
<h6 class="card-title fw-bold">Your Name</h6>
<p class="text-muted small mb-3">Your Position</p>
<p class="card-text text-muted small">Your bio here</p>
```

## Step 4: Deploy Online (Optional)

### Option 1: GitHub + Vercel (Recommended)
1. Create GitHub account (free)
2. Upload files to GitHub
3. Connect to Vercel (automatic deployment)
4. Get live URL instantly

### Option 2: Netlify (Also Free)
1. Go to netlify.com
2. Drag and drop your folder
3. Get live URL in seconds

### Option 3: Traditional Hosting
1. Get web hosting (Hostinger, Bluehost, etc.)
2. Upload files via FTP
3. Set `index.html` as home page

## 📁 File Guide

| File | Purpose | Edit For |
|------|---------|----------|
| `index.html` | Home page | Hero text, featured courses |
| `courses.html` | All courses | Course list, filters |
| `about.html` | Company info | Mission, team, stats |
| `contact.html` | Contact form | Contact info, form fields |
| `css/style.css` | Styling | Colors, fonts, spacing |
| `js/main.js` | JavaScript | Interactive functions |

## 🎯 Testing Checklist

- [ ] All pages load correctly
- [ ] All links work
- [ ] Responsive on mobile (press F12, click device icon)
- [ ] Images load properly
- [ ] Form validation works
- [ ] Map displays correctly
- [ ] Show Time button works
- [ ] Course filters work
- [ ] Navigation menu responsive on mobile

## ❓ Common Issues & Fixes

### **Images Not Loading**
- Check internet connection
- Unsplash URLs require internet
- Replace with local image paths if needed

### **Styling Looks Off**
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+F5)
- Try different browser

### **Form Not Working**
- HTML5 validation is working (yellow warning box)
- Form doesn't submit to server yet
- Set up Formspree or backend to make it functional

### **Map Not Showing**
- Check internet connection
- Google requires internet for embedded maps
- Allow iframe permissions in browser

### **Responsive Not Working**
- Press F12 to open Developer Tools
- Click device icon (top-left)
- Select different device sizes

## 🔗 Useful Links

- **Bootstrap Docs**: https://getbootstrap.com/docs/5.0/
- **Unsplash Images**: https://unsplash.com/
- **Color Picker**: https://htmlcolorcodes.com/
- **Deploy Free**: 
  - Vercel: https://vercel.com/
  - Netlify: https://netlify.com/
  - GitHub Pages: https://pages.github.com/

## 📝 Next Steps

1. **Personalize Content**
   - [ ] Change academy name
   - [ ] Update courses
   - [ ] Add your photos
   - [ ] Update contact info

2. **Enhance Design**
   - [ ] Change colors to match your brand
   - [ ] Update logo/hero image
   - [ ] Customize fonts if desired

3. **Make Form Work**
   - [ ] Set up Formspree or Backend
   - [ ] Test form submission
   - [ ] Verify email notifications

4. **Deploy Online**
   - [ ] Push to GitHub
   - [ ] Deploy via Vercel/Netlify
   - [ ] Set custom domain (optional)

5. **Optimize**
   - [ ] Add Google Analytics
   - [ ] Optimize images
   - [ ] Add SEO meta tags
   - [ ] Setup SSL certificate

## ✨ Tips for Success

- **Start Simple**: Get basic site running first
- **Backup**: Keep original files as backup
- **Test Often**: Test after each change
- **Mobile First**: Always check mobile responsiveness
- **Use Browser DevTools**: F12 is your best friend
- **Learn Bootstrap**: https://getbootstrap.com/docs/
- **Join Community**: Bootstrap has great community support

## 🎉 You're Ready!

Your professional website is ready to launch. Start by:

1. ✅ Opening `index.html` in your browser
2. ✅ Exploring all pages
3. ✅ Customizing content
4. ✅ Deploying online

**Questions?** Check README.md or Bootstrap documentation.

**Happy learning! 🚀**

---

*Made with ❤️ using Bootstrap 5*
