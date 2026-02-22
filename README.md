# Expense Tracker

A modern, responsive expense tracking web application built with vanilla HTML, CSS, and JavaScript.

## Features

### Core Functionality
- **Add Expenses**: Record expenses with description, amount (UGX), category, and date
- **Edit Expenses**: Modify existing expense details through a modal interface
- **Delete Expenses**: Remove expenses with confirmation
- **Data Persistence**: All expenses are saved to browser localStorage

### Organization & Filtering
- **Categories**: Organize expenses into 8 predefined categories:
  - Food & Dining
  - Transportation
  - Shopping
  - Entertainment
  - Bills & Utilities
  - Healthcare
  - Education
  - Other
- **Filtering**: Filter expenses by category
- **Sorting**: Sort expenses by date (newest/oldest) or amount (highest/lowest)

### Analytics & Insights
- **Summary Cards**: View total expenses, current month expenses, and category count
- **Category Chart**: Visual representation of spending by category
- **Top Categories**: Display top 5 spending categories with amounts and percentages
- **Real-time Updates**: All analytics update automatically when expenses change

### User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional interface with smooth animations
- **Form Validation**: Input validation for all expense fields
- **Notifications**: Success messages for add/edit/delete operations
- **Empty States**: Helpful messages when no expenses exist

## Technology Stack

- **HTML5**: Semantic markup and modern form elements
- **CSS3**: Flexbox/Grid layouts, CSS variables, animations
- **Vanilla JavaScript**: ES6+ features, localStorage API
- **Google Fonts**: Inter font family for typography

## File Structure

```
expense-tracker/
├── index.html          # Main application structure
├── styles.css          # Complete styling with responsive design
├── script.js           # Application logic and functionality
└── README.md           # This documentation
```

## Getting Started

1. **Download** the project files to your local machine
2. **Open** `index.html` in your web browser
3. **Start** tracking your expenses immediately!

No installation or setup required - everything runs in the browser.

## Usage

### Adding an Expense
1. Fill in the expense description
2. Enter the amount in Uganda Shillings (UGX)
3. Select a category
4. Choose the date (defaults to today)
5. Click "Add Expense"

### Managing Expenses
- **Edit**: Click the pencil icon to modify expense details
- **Delete**: Click the trash icon to remove an expense
- **Filter**: Use the category dropdown to view specific expense types
- **Sort**: Use the sort dropdown to reorder expenses

### Viewing Analytics
- **Summary Cards**: Quick overview at the top of the page
- **Category Chart**: Visual breakdown of spending by category
- **Top Categories**: Detailed view of highest spending areas

## Data Storage

- All expense data is stored in your browser's localStorage
- Data persists between browser sessions
- No server or database required
- Clear browser data to reset the application

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Design Features

- **CSS Variables**: Consistent theming and easy customization
- **Responsive Grid**: Adapts to different screen sizes
- **Micro-interactions**: Hover effects and smooth transitions
- **Accessibility**: Semantic HTML and proper form labels
- **Modern Aesthetics**: Clean, professional design with thoughtful spacing

## Future Enhancements

Potential features for future versions:
- Export data to CSV/Excel
- Monthly/yearly reports
- Budget tracking and alerts
- Custom categories
- Expense search functionality
- Data backup and restore
- Multi-currency support

---

Built with ❤️ using modern web technologies for a seamless expense tracking experience.
