# DigiSahayak Admin Panel - Quick Start Guide

## 🚀 Getting Started

### Installation

First, install the required dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Running the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Navigate to `http://localhost:3000/admin/dashboard` to access the admin panel.

---

## 📖 Admin Panel Features

### 1. **Dashboard** - `/admin/dashboard`
Your central hub with real-time analytics:
- **Stats Overview:** Total users, active users, schemes, feedback count
- **Interactive Charts:** Growth trends, user distribution, monthly analysis
- **Recent Activities:** Live feed of system events

### 2. **User Management** - `/admin/users`
Complete user administration:
- ✅ Create new users
- 👁️ View all users in a searchable table
- ✏️ Edit user details and roles
- 🗑️ Delete users
- 🔍 Search by name or email
- 👤 Assign roles: User, Employee, Admin

### 3. **Scheme Management** - `/admin/schemes`
Manage government schemes:
- ➕ Add new schemes
- 📊 Track applicants per scheme
- ✏️ Edit scheme information
- 🔄 Manage scheme status
- 🔍 Search and filter schemes
- 📈 Monitor scheme performance

### 4. **Analytics & Reports** - `/admin/analytics`
Deep insights into platform performance:
- 📈 User growth trends
- 📊 Application statistics
- 🔄 Conversion funnel analysis
- ⭐ Scheme satisfaction ratings
- 📅 Time period filtering (Week/Month/Year)
- 📥 Export reports functionality

### 5. **Feedback & Support** - `/admin/feedback`
Manage user feedback:
- 💬 View all user feedback
- ⭐ Star ratings (1-5)
- 🏷️ Status management (Pending, Reviewed, Resolved)
- 🔍 Filter and sort options
- 📧 Reply to feedback
- 📊 Satisfaction metrics

### 6. **Settings** - `/admin/settings`
System configuration:
- **General:** Site name, URL, maintenance mode
- **Notifications:** Email settings, backup frequency
- **Security:** Upload size limits, session timeout
- **Password:** Change admin password
- **System:** Database backup, cache clearing

---

## 🎨 UI Components

### Navigation
- **Sidebar:** Main navigation with collapsible menu
- **Active Highlighting:** Current page highlighted in blue
- **Bottom Bar:** Quick links to main sections
- **Icons:** Intuitive icons for each section

### Forms
- **Modal Forms:** Clean, focused input interfaces
- **Input Validation:** Real-time error messages
- **Accessibility:** All forms are WCAG compliant

### Tables
- **Search:** Real-time search functionality
- **Pagination Ready:** Structure supports large datasets
- **Action Buttons:** Edit, delete, view options
- **Responsive:** Works on all screen sizes

### Charts
- **Multiple Chart Types:**
  - Line charts for trends
  - Bar charts for comparisons
  - Pie charts for distributions
  - Scatter plots for correlations
- **Interactive:** Hover for detailed information
- **Responsive:** Auto-scales with screen size

---

## 🔑 Default Admin Credentials

```
Email: admin@digisahayak.com
Password: Admin@123
```

---

## 📱 Responsive Design

The admin panel is fully responsive:
- **Desktop:** Full sidebar with all features
- **Tablet:** Collapsible sidebar for space efficiency
- **Mobile:** Bottom navigation for easy thumb access

---

## 🔗 API Integration

The admin panel is ready for backend integration. Mock data is provided for demonstration.

### Expected API Endpoints

**Users:**
- `GET /api/admin/users` - Get all users
- `POST /api/admin/users` - Create user
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user

**Schemes:**
- `GET /api/admin/schemes` - Get all schemes
- `POST /api/admin/schemes` - Create scheme
- `PUT /api/admin/schemes/:id` - Update scheme
- `DELETE /api/admin/schemes/:id` - Delete scheme

**Feedback:**
- `GET /api/admin/feedback` - Get all feedback
- `POST /api/admin/feedback/reply` - Send reply
- `PUT /api/admin/feedback/:id` - Update feedback status

**Analytics:**
- `GET /api/admin/analytics/overview` - Dashboard stats
- `GET /api/admin/analytics/reports` - Detailed reports

---

## 🛠️ Customization

### Adding New Pages

1. Create a new folder in `/app/admin/newpage/`
2. Add `page.tsx` with your component
3. Update `layout.tsx` menu items to include the new page
4. The route will be automatically available at `/admin/newpage`

### Styling

- All styling uses **Tailwind CSS**
- Color scheme defined in component classes
- Easily customizable by modifying Tailwind classes

### Icons

- Uses **Lucide React** icons
- Browse available icons at https://lucide.dev

---

## 🐛 Troubleshooting

### Page Not Loading
- Check console for errors
- Ensure you're logged in
- Verify API endpoints are responding

### Charts Not Displaying
- Ensure `recharts` package is installed
- Check browser console for errors
- Verify data is being passed correctly

### Layout Issues
- Clear browser cache (Ctrl+Shift+Delete)
- Refresh the page (Ctrl+F5)
- Check Tailwind CSS is compiled

---

## 📚 File Structure

```
app/admin/
├── page.tsx                    # Redirect to dashboard
├── layout.tsx                  # Main layout with sidebar
├── dashboard/
│   └── page.tsx               # Dashboard with stats
├── users/
│   └── page.tsx               # User management
├── schemes/
│   └── page.tsx               # Scheme management
├── analytics & reports/
│   └── page.tsx               # Analytics dashboard
├── feedback/
│   └── page.tsx               # Feedback management
└── settings/
    └── page.tsx               # Admin settings
```

---

## 🚀 Next Steps

1. **Connect Backend:** Implement API calls instead of mock data
2. **Authentication:** Ensure admin authorization on all routes
3. **Database:** Connect to your database for persistent storage
4. **Real-time Data:** Add WebSocket for live updates
5. **Email Notifications:** Integrate email service for alerts
6. **Advanced Reporting:** Add PDF export functionality

---

## 📞 Support

For issues or questions about the admin panel, refer to:
- `ADMIN_PANEL_GUIDE.md` - Detailed feature documentation
- Inline code comments for implementation details
- Component comments for usage examples

---

## ✨ Features Summary

| Feature | Status |
|---------|--------|
| Dashboard | ✅ Complete |
| User Management | ✅ Complete |
| Scheme Management | ✅ Complete |
| Analytics | ✅ Complete |
| Feedback Management | ✅ Complete |
| Settings | ✅ Complete |
| Responsive Design | ✅ Complete |
| Authentication Ready | ✅ Ready |
| API Integration Ready | ✅ Ready |
| Dark Sidebar | ✅ Complete |
| Active Page Highlight | ✅ Complete |

---

**Happy Admin Managing! 🎉**
