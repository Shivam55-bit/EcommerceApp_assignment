# E-Commerce Mini App

A modern, fully functional e-commerce mobile application built with **React Native** and **TypeScript**, featuring product browsing, detailed product views, shopping cart management, and a complete checkout flow.

## 📋 Overview

This application demonstrates best practices in React Native development including:
- Type-safe code with comprehensive TypeScript typing
- Clean architecture with organized folder structure
- Robust error handling and data validation
- State management using React Context API
- Responsive UI design for various screen sizes
- Network request handling with proper timeout and error management

## 🎯 Framework Choice: React Native

**Why React Native?**
- **Code Reusability**: Single codebase for iOS and Android platforms
- **Performance**: Native components provide excellent performance
- **Development Speed**: Fast development cycle with hot reloading
- **Community**: Large ecosystem and third-party library support
- **Developer Experience**: Leverages JavaScript/TypeScript knowledge for mobile development

## 🚀 Features

### Product Listing Screen
- ✅ Fetch products from FakeStore API
- ✅ Display products in a responsive 2-column grid layout
- ✅ Product cards showing: image, title, price, and category
- ✅ Real-time search functionality with input validation
- ✅ Pull-to-refresh capability
- ✅ Loading state with activity indicator
- ✅ User-friendly error state with retry button
- ✅ Empty state handling for no search results

### Product Detail Screen
- ✅ Navigate from product card to details
- ✅ Full product information display: image, title, price, rating, and description
- ✅ Star rating with review count
- ✅ Add/Remove from cart functionality with visual feedback
- ✅ Smooth navigation with back button
- ✅ Responsive image and content layout

### Shopping Cart Screen
- ✅ List all cart items with product image, name, quantity, and unit price
- ✅ Line total calculation for each item
- ✅ Quantity increase/decrease buttons
- ✅ Remove item functionality
- ✅ Running total at the bottom
- ✅ Cart item badge on tab navigation
- ✅ Comprehensive checkout confirmation modal
- ✅ Order summary with itemized details
- ✅ Empty cart state with helpful message

### Navigation
- ✅ Bottom tab navigation between Home and Cart
- ✅ Stack navigation for product browsing
- ✅ Item count badge on cart tab
- ✅ Smooth transitions between screens

### State Management
- **React Context API**: Centralized cart management
- **Provider Pattern**: Clean state distribution across components
- **Type-Safe**: Full TypeScript support with interfaces

## 📁 Project Structure

```
EcommerceApp/
├── src/
│   ├── components/
│   │   ├── ProductCard.tsx      # Reusable product card component
│   │   └── CartItem.tsx         # Cart item display component
│   ├── context/
│   │   └── CartContext.tsx      # Cart state management
│   ├── navigation/
│   │   └── AppNavigator.tsx     # Navigation setup
│   ├── screens/
│   │   ├── ProductListScreen.tsx    # Product listing with search
│   │   ├── ProductDetailScreen.tsx  # Product details view
│   │   └── CartScreen.tsx           # Shopping cart
│   ├── services/
│   │   └── api.ts               # API calls with error handling
│   └── types.ts                 # TypeScript interfaces
├── App.tsx                      # App entry point
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Dependencies
└── README.md                    # This file
```

## 🛠️ Technical Stack

### Core Technologies
- **React Native**: 0.84.1
- **React**: 19.2.3
- **TypeScript**: 5.8.3
- **Axios**: 1.13.6 (HTTP client)

### Navigation
- **@react-navigation/native**: 7.1.33
- **@react-navigation/native-stack**: 7.14.5
- **@react-navigation/bottom-tabs**: 7.15.5

### UI Components & Icons
- **react-native-vector-icons**: 10.3.0 (for beautiful icons)
- **react-native-screens**: 4.24.0
- **react-native-safe-area-context**: 5.7.0

### Development Tools
- **Jest**: 29.6.3 (Testing)
- **ESLint**: 8.19.0 (Code linting)
- **Prettier**: 2.8.8 (Code formatting)

## 💾 Data Validation

The application includes robust data validation:

1. **API Response Validation**: Each product from the API is validated against the Product interface
2. **Search Input Validation**: Search queries are validated to contain only alphanumeric characters and common punctuation
3. **Type Safety**: All data structures are defined with TypeScript interfaces
4. **Error Handling**: Comprehensive error handling with user-friendly messages

## 🌐 API Integration

### Endpoint
- **Base URL**: `https://fakestoreapi.com`
- **Endpoint**: `/products`

### Error Handling Strategy
- **Network Errors**: "Network error. Please check your internet connection."
- **Server Errors**: "Server Error: [Status Code]. Please try again later."
- **Timeout Errors**: "Request timeout. Please try again." (10-second timeout)
- **Invalid Data**: "Invalid response format from server."

## 🚦 Getting Started

### Prerequisites
- Node.js (>= 22.11.0)
- npm or yarn
- Xcode (for iOS development)
- Android Studio (for Android development)
- React Native CLI

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd EcommerceApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install CocoaPods (iOS only)**
   ```bash
   cd ios
   pod install
   cd ..
   ```

### Running the App

#### On Android
```bash
npm run android
# or
react-native run-android
```

#### On iOS
```bash
npm run ios
# or
react-native run-ios
```

#### Start Metro Bundler (if not auto-started)
```bash
npm start
# or
react-native start
```

## 🧪 Testing

Run the test suite:
```bash
npm run test
```

Run tests in watch mode:
```bash
npm test -- --watch
```

## 🎨 Design Decisions

### Color Scheme
- **Primary**: Navy Blue (#000080) - Professional and trustworthy
- **Accent**: Gold (#ffd700) - Premium feel for price and totals
- **Danger**: Crimson (#dc143c) - Clear call-to-action for removals
- **Background**: Light Blue (#f6f7fb) - Clean and modern

### UI/UX Principles
1. **Consistency**: Unified header styling across all screens
2. **Feedback**: Visual confirmation for user actions
3. **Error Handling**: Clear error messages with recovery options
4. **Empty States**: Informative messages for empty cart/no results
5. **Accessibility**: High contrast colors and readable font sizes

## 📱 Screen Requirements

- **Minimum**: Android 5.0+ / iOS 12+
- **Target**: Standard phone screens (4.5" to 6.5")
- **Orientation**: Portrait (primary), Landscape support available
- **Safe Area**: Proper handling with SafeAreaView

## ⚠️ Known Limitations

1. **Payment Processing**: Checkout is a confirmation flow only (no actual payment processing)
2. **Account System**: No user authentication or order history
3. **Inventory**: No real inventory tracking or stock status
4. **Wishlist**: No wishlist or favorites feature
5. **Image Loading**: Images from external API may have varying load times
6. **Product Filtering**: Filter by category is not yet implemented

## 🔮 Future Enhancements

With more time, the following features would be added:

1. **Advanced Filtering**
   - Filter products by category, price range, rating
   - Sort by price, popularity, newest

2. **User System**
   - User authentication (login/signup)
   - Order history and tracking
   - Saved addresses
   - Multiple payment methods

3. **Enhanced Cart**
   - Apply coupon/promo codes
   - Persistent cart (local storage)
   - Save for later functionality

4. **Performance Optimization**
   - Image caching
   - Pagination for product listing
   - Lazy loading of images

5. **Additional Features**
   - Product reviews and ratings
   - Wishlist functionality
   - Share product feature
   - Real-time inventory updates

6. **Testing & Quality**
   - Comprehensive unit tests
   - Integration tests
   - E2E test suite
   - Performance monitoring

7. **Internationalization**
   - Multiple language support
   - Currency conversion
   - Localization

## 📊 Code Quality Metrics

- **Type Coverage**: 100% TypeScript with strict mode
- **Component Organization**: Logical folder structure with single responsibility
- **State Management**: Centralized with Context API
- **Error Handling**: Comprehensive try-catch and error recovery
- **Code Style**: ESLint and Prettier configured
- **Naming Conventions**: Clear, descriptive names for all entities

## 🐛 Troubleshooting

### Metro Bundler Issues
```bash
npm start -- --reset-cache
```

### Pod Installation Issues (iOS)
```bash
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
```

### Android Gradle Issues
```bash
cd android
./gradlew clean
cd ..
```

## 📝 Code Standards

- **Naming**: Descriptive, following camelCase convention
- **Comments**: Significant logic is commented for clarity
- **Functions**: Each function has a single responsibility
- **Error Messages**: User-friendly and actionable
- **Validation**: Input and data validation at application level

## 📄 License

This project is part of a technical assessment and is for educational purposes.

## 🤝 Contributing

This is an assessment project. Direct contributions are not currently accepted.

## ✨ Key Accomplishments

✅ **Complete Feature Set**: All required features implemented and functional
✅ **Type Safety**: Full TypeScript implementation with strict typing
✅ **Error Handling**: Comprehensive error handling with user feedback
✅ **Data Validation**: Input and API response validation
✅ **Clean Architecture**: Well-organized code structure
✅ **Responsive Design**: Works across different screen sizes
✅ **User Experience**: Smooth transitions and intuitive navigation
✅ **Code Quality**: ESLint configured, formatted with Prettier

---

**Built with ❤️ using React Native and TypeScript**
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
