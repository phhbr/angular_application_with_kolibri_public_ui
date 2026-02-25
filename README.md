# KoliBri Angular Forms Application

A production-ready Angular application featuring accessible, responsive forms built with the KoliBri Public UI design system. This application demonstrates best practices for form validation, accessibility (WCAG 2.1 AA compliant), and responsive design.

## 🌟 Features

- **Two Comprehensive Forms**: Customer information forms with personal details and address fields
- **KoliBri Public UI Components**: Leveraging the KoliBri design system for consistent, accessible UI
- **Full Form Validation**: Custom validators for names, addresses, ZIP codes, and more
- **WCAG 2.1 AA Compliant**: Screen reader support, keyboard navigation, proper ARIA labels
- **Responsive Design**: Optimized for mobile, tablet, and desktop devices
- **Modern Angular**: Built with Angular 17 and reactive forms
- **TypeScript**: Fully typed for better developer experience
- **Beautiful UI**: Dark theme with gradient accents and smooth animations

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

## 🚀 Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to:
```
http://localhost:5173
```

## 🏗️ Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── header/              # Application header
│   │   ├── form-one/            # First customer form
│   │   ├── form-two/            # Second customer form (with same address option)
│   │   └── form-field/          # Reusable form field wrapper
│   ├── models/
│   │   └── form.model.ts        # TypeScript interfaces for form data
│   ├── validators/
│   │   └── custom-validators.ts # Custom form validators
│   ├── app.component.*          # Root component
│   └── app.module.ts            # Main module
├── styles.css                   # Global styles with KoliBri theme
├── main.ts                      # Application bootstrap
└── index.html                   # HTML entry point
```

## 📝 Form Fields

Both forms include the following fields:

### Personal Information
- **First Name** (required, 2-50 characters, letters only)
- **Last Name** (required, 2-50 characters, letters only)

### Invoice Address
- **Street Address** (required, must include number and street name)
- **City** (required, 2-50 characters)
- **State/Province** (required)
- **ZIP/Postal Code** (required, supports multiple formats)
- **Country** (required)

### Shipping Address
- **Street Address** (required, must include number and street name)
- **City** (required, 2-50 characters)
- **State/Province** (required)
- **ZIP/Postal Code** (required, supports multiple formats)
- **Country** (required)

**Form 2 Special Feature**: Checkbox to use invoice address as shipping address

## ✅ Form Validation

### Built-in Validators
- Required fields
- Minimum/maximum length
- Pattern matching

### Custom Validators
- **Name Validator**: Allows letters, spaces, hyphens, and apostrophes
- **Street Address Validator**: Requires at least one number and one letter
- **City Validator**: Letters, spaces, hyphens, and apostrophes only
- **ZIP Code Validator**: Supports US, UK, and international formats

### Validation Feedback
- Real-time validation on blur
- Clear error messages
- Visual indicators (red borders, error text)
- Accessible error announcements for screen readers

## ♿ Accessibility Features

### WCAG 2.1 AA Compliance
- **Semantic HTML**: Proper use of form elements, fieldsets, and legends
- **ARIA Labels**: Descriptive labels for all interactive elements
- **Keyboard Navigation**: Full keyboard support (Tab, Enter, Space)
- **Focus Management**: Visible focus indicators with 3px outline
- **Screen Reader Support**: Proper announcements and live regions
- **Color Contrast**: Minimum 4.5:1 ratio for all text
- **Skip Links**: "Skip to main content" for keyboard users
- **Error Handling**: Clear, accessible error messages

### Keyboard Shortcuts
- **Tab**: Navigate between fields
- **Shift + Tab**: Navigate backwards
- **Enter**: Submit form
- **Space**: Toggle checkboxes
- **Escape**: Clear focus (browser default)

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px (single column layout)
- **Tablet**: 768px - 1024px (optimized spacing)
- **Desktop**: > 1024px (two-column form layout)

### Mobile Optimizations
- Touch-friendly input sizes (minimum 44×44pt)
- Larger font sizes (16px minimum to prevent zoom on iOS)
- Stacked form layout for better readability
- Optimized button sizes and spacing

## 🎨 Design System

### KoliBri Public UI
This application uses the KoliBri Public UI design system, which provides:
- Accessible web components
- Consistent styling and theming
- Built-in ARIA support
- Cross-browser compatibility

### Color Palette
- **Primary**: #9E7FFF (Purple)
- **Secondary**: #38bdf8 (Blue)
- **Accent**: #f472b6 (Pink)
- **Background**: #171717 (Dark)
- **Surface**: #262626 (Dark Gray)
- **Success**: #10b981 (Green)
- **Error**: #ef4444 (Red)

### Typography
- **Font Family**: System fonts (-apple-system, BlinkMacSystemFont, Segoe UI, Roboto)
- **Body Text**: 18px minimum
- **Headings**: 40px+ with gradient effects
- **Line Height**: 1.6 for optimal readability

## 🧪 Testing the Application

### Manual Testing Checklist

#### Form Validation
- [ ] Submit empty form - should show all required field errors
- [ ] Enter invalid names (numbers, special characters) - should show validation errors
- [ ] Enter invalid addresses - should show specific error messages
- [ ] Enter invalid ZIP codes - should show format error
- [ ] Fill all fields correctly - should submit successfully

#### Accessibility Testing
- [ ] Navigate entire form using only keyboard
- [ ] Test with screen reader (NVDA, JAWS, VoiceOver)
- [ ] Verify focus indicators are visible
- [ ] Check color contrast with browser tools
- [ ] Test with browser zoom (200%, 400%)

#### Responsive Testing
- [ ] Test on mobile device (< 768px)
- [ ] Test on tablet (768px - 1024px)
- [ ] Test on desktop (> 1024px)
- [ ] Rotate device to test landscape/portrait
- [ ] Test with browser DevTools responsive mode

#### Browser Compatibility
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari
- [ ] Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Customization

### Modifying Validation Rules

Edit `src/app/validators/custom-validators.ts`:

```typescript
static nameValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    // Add your custom validation logic
    const namePattern = /^[a-zA-ZÀ-ÿ\s'-]+$/;
    const valid = namePattern.test(control.value);
    return valid ? null : { invalidName: { value: control.value } };
  };
}
```

### Changing Theme Colors

Edit `src/styles.css`:

```css
:root {
  --primary-color: #9E7FFF;
  --secondary-color: #38bdf8;
  /* Add your custom colors */
}
```

### Adding New Form Fields

1. Update the form model in `src/app/models/form.model.ts`
2. Add form control in component's `initializeForm()` method
3. Add KoliBri input component in the template
4. Add validation rules as needed

## 📚 KoliBri Components Used

- **kol-input-text**: Text input fields with validation
- **kol-input-checkbox**: Checkbox for "same as invoice" option
- **kol-button**: Submit and reset buttons
- **kol-form**: Form wrapper component

## 🛠️ Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 📖 Additional Resources

- [KoliBri Documentation](https://public-ui.github.io/)
- [Angular Documentation](https://angular.io/docs)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Angular Reactive Forms](https://angular.io/guide/reactive-forms)

## 🤝 Best Practices Implemented

### Code Organization
- **Separation of Concerns**: Components, models, and validators in separate files
- **Reusable Components**: Form field wrapper for consistent styling
- **Type Safety**: Full TypeScript typing throughout
- **Clean Code**: Descriptive names, comments, and documentation

### Form Handling
- **Reactive Forms**: Using Angular's reactive forms for better control
- **Custom Validators**: Reusable validation logic
- **Error Handling**: Comprehensive error messages
- **State Management**: Proper form state tracking

### Accessibility
- **Semantic HTML**: Proper use of form elements
- **ARIA Attributes**: Comprehensive ARIA support
- **Keyboard Support**: Full keyboard navigation
- **Screen Reader**: Optimized for assistive technologies

### Performance
- **Lazy Loading**: Components loaded as needed
- **Optimized Rendering**: Change detection strategies
- **Minimal Dependencies**: Only essential packages
- **Production Build**: Optimized bundle size

## 📄 License

This project is created for demonstration purposes.

## 👥 Support

For issues or questions:
1. Check the documentation above
2. Review KoliBri documentation
3. Check Angular documentation
4. Review WCAG guidelines for accessibility questions

---

**Built with ❤️ using Angular and KoliBri Public UI**
