# EduTech Academy - Responsive Website

A professional, clean, and responsive online learning platform website built with Bootstrap 5 and minimal custom CSS.

## 🚀 Features

- **4 Fully Responsive Pages**: Home, Courses, About Us, and Contact & Registration
- **Professional Design**: Clean, modern interface with minimal gradients
- **Bootstrap 5**: Leverages powerful Bootstrap framework for responsive design
- **Mobile First**: Optimized for all devices (mobile, tablet, desktop)
- **Image Integration**: Uses Unsplash for high-quality course and team images
- **Interactive Elements**: Working course filters, registration form, and time display
- **Fast Loading**: Minimal custom CSS, relies on Bootstrap utilities
- **Accessibility**: Semantic HTML, proper contrast ratios, keyboard navigation

## 📁 Project Structure

```
EduTech-Academy/
├── index.html              # Home page with hero and featured courses
├── courses.html            # All courses page with category filters
├── about.html              # About us with team and statistics
├── contact.html            # Contact info, map, and registration form
├── css/
│   └── style.css          # Minimal custom CSS (< 600 lines)
├── js/
│   └── main.js            # JavaScript (showTime function)
└── README.md              # This file
```

## 🎨 Design System

### Color Palette
- **Primary**: `#0066cc` - Professional Blue
- **Secondary**: `#004999` - Darker Blue
- **Accent**: `#FF6B35` - Warm Orange
- **Light Background**: `#F8F9FA` - Very Light Gray
- **Text**: `#333333` - Dark Gray

### Typography
- Font Family: System default sans-serif (clean & fast loading)
- Display: Bold weights (600-700)
- Body: Regular weights (400-500)
- Line Height: 1.6 (comfortable reading)

### Gradients (Minimal Use)
- Logo text gradient: `linear-gradient(135deg, #0066cc, #004999)`
- Hero section background: `linear-gradient(135deg, #f8f9fa, #ffffff)`

## 📄 Page Descriptions

### 1. **Home Page** (index.html)
- **Hero Section**: Welcoming headline with CTA buttons
- **Featured Courses**: 6 most popular courses in a grid
- **Why Choose Us**: 4 key benefits in flexbox layout
- **Professional Images**: Using Unsplash URLs

### 2. **Courses Page** (courses.html)
- **10+ Courses**: Comprehensive course catalog
- **Category Filter**: Filter by Web Dev, Design, Marketing, Video Editing
- **Course Cards**: Each with image, title, duration, fee, enroll button
- **Responsive Grid**: Adapts to all screen sizes

### 3. **About Us Page** (about.html)
- **Company Overview**: Mission and vision statements
- **Team Section**: 4 team members with photos and bios
- **Statistics**: Key metrics (students, courses, trainers, success rate)
- **Core Values**: 4 pillars of the academy

### 4. **Contact & Registration Page** (contact.html)
- **Contact Info**: Address, phone, email, business hours
- **Google Map**: Embedded responsive map
- **Show Time Button**: Displays current time in alert
- **Registration Form**: Complete with 9 fields:
  - Full Name (text)
  - Email (email)
  - Phone (tel)
  - Course Selection (dropdown)
  - Password (password)
  - Confirm Password (password)
  - Gender (radio buttons)
  - Skills (checkboxes)
  - Submit Button

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom properties, flexbox, grid
- **Bootstrap 5**: CDN link (no build tools needed)
- **JavaScript**: Vanilla JS (only 2 lines of code!)
- **Images**: Unsplash URLs (free, high-quality)
- **Maps**: Google Maps iframe embed

## 🎯 CSS Strategy

### Minimal Custom CSS
Only 3 custom CSS rules that Bootstrap doesn't provide:

1. **Logo Gradient**: Professional text gradient effect
2. **Hero Section**: Subtle background gradient
3. **Map Container**: Responsive iframe sizing

### Bootstrap Utilities Used
- Grid system (`.row`, `.col-lg-3`, etc.)
- Cards (`.card`, `.card-body`)
- Buttons (`.btn`, `.btn-primary`, `.btn-lg`)
- Forms (`.form-control`, `.form-select`, `.form-check`)
- Spacing (`.py-5`, `.mb-3`, `.px-2`)
- Typography (`.fw-bold`, `.text-muted`, `.lead`)
- Display utilities (`.d-flex`, `.justify-content-center`)

## 📱 Responsive Breakpoints

| Device | Breakpoint | Layout |
|--------|-----------|--------|
| **Mobile** | < 576px | Single column, full width |
| **Tablet** | 576px - 767px | 2 columns |
| **Desktop** | 768px+ | 3-4 columns, optimal spacing |

## ⚡ Performance

- **Fast Loading**: Minimal CSS (600 lines)
- **No Dependencies**: Only Bootstrap CDN
- **Image Optimization**: Uses Unsplash URLs with query params
- **Semantic HTML**: Proper tag usage for SEO

## 🔧 How to Use

### 1. **Quick Start**
Simply open any HTML file in your browser:
```
Double-click → index.html
```

### 2. **Deploy Online**
- Upload files to web hosting (Netlify, Vercel, GitHub Pages)
- Keep folder structure intact
- Use `index.html` as the home page

### 3. **Customize**

**Change Colors**:
Edit `css/style.css` `:root` section:
```css
:root {
    --primary-color: #YOUR_COLOR;
    --secondary-color: #YOUR_COLOR;
    --accent-color: #YOUR_COLOR;
}
```

**Update Logo**:
Edit navbar in each HTML file:
```html
<a class="navbar-brand fw-bold" href="index.html">
    <span class="logo-text">Your Logo</span>
</a>
```

**Change Images**:
Replace Unsplash URLs with your own:
```html
<img src="https://YOUR_IMAGE_URL" alt="Description">
```

**Update Course Content**:
Modify course cards in `courses.html` and `index.html`

**Update Form Fields**:
Modify form in `contact.html`

## 📝 Form Submission

The current form includes HTML5 validation but doesn't submit to a server. To make it functional:

1. **Option 1 - Formspree** (Easy):
   - Add `action="https://formspree.io/f/YOUR_ID"` to form
   - Add `method="POST"` to form

2. **Option 2 - Backend API**:
   - Create a server endpoint
   - Use JavaScript fetch API to submit

3. **Option 3 - Static Form Service**:
   - Use services like Basin, Getform, or FormSubmit

## 🎨 Customization Tips

### Change Hero Image
```html
<img src="https://images.unsplash.com/photo-YOUR_ID" alt="Online Learning">
```

### Add More Courses
Copy and paste course card markup in `courses.html`:
```html
<div class="col-lg-3 col-md-6" data-category="web">
    <div class="card h-100 course-card shadow-sm border-0">
        <!-- Card content -->
    </div>
</div>
```

### Modify Footer
Edit footer section in each HTML file with your content

### Change Button Colors
Use Bootstrap classes:
- `.btn-primary` (Blue)
- `.btn-success` (Green)
- `.btn-danger` (Red)
- `.btn-info` (Cyan)
- `.btn-warning` (Yellow)

## 🐛 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 📋 Features Checklist

- ✅ 4 responsive pages
- ✅ Bootstrap 5 integration
- ✅ Minimal custom CSS
- ✅ Professional logo
- ✅ Course cards with images
- ✅ Team member cards
- ✅ Statistics section
- ✅ Google Map embed
- ✅ Registration form (9 fields)
- ✅ Show Time button
- ✅ Category filters
- ✅ Mobile responsive
- ✅ Professional design
- ✅ Semantic HTML
- ✅ No JavaScript dependencies

## 💡 Next Steps

1. **Customize Content**: Update text, images, and branding
2. **Setup Form**: Connect form to email service
3. **Add Analytics**: Add Google Analytics tracking
4. **Deploy**: Push to GitHub and deploy via Vercel/Netlify
5. **SEO**: Add meta descriptions and keywords
6. **Security**: Enable HTTPS and set up SSL certificate

## 📞 Support

For questions or issues:
- Review the prompt documentation
- Check Bootstrap 5 documentation: https://getbootstrap.com/
- Visit Unsplash: https://unsplash.com/ for more images

## 📄 License

Free to use for educational and personal projects.

---

**Built with ❤️ using Bootstrap 5 and clean CSS**

Happy learning! 🚀
