# 🌸 FlowerBox - React Subscription Website

A modern React application for a flower subscription service, built with TypeScript and Vite. This project demonstrates essential React design patterns and best practices perfect for beginners.

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` to see your app!

## 📚 React Design Patterns Demonstrated

### 1. **Component-Based Architecture**
Breaking the UI into reusable, composable components:

```
src/
├── components/
│   ├── UI/
│   │   └── Button.tsx           # Reusable UI component
│   └── SubscriptionCard.tsx     # Business logic component
├── pages/
│   ├── HomePage.tsx             # Page-level component
│   └── DeliveryScheduler.tsx    # Feature component
└── hooks/
    └── useSubscription.ts       # Custom hook
```

### 2. **Props Down, Events Up Pattern**
- **Props flow down**: Parent components pass data to children via props
- **Events bubble up**: Child components communicate with parents via callback functions

```tsx
// Parent passes props down
<SubscriptionCard 
  plan={plan} 
  onSelect={handlePlanSelect}  // Event handler passed down
  isSelected={selectedPlan === plan.id} 
/>

// Child calls the event handler
const SubscriptionCard = ({ plan, onSelect }) => {
  return (
    <Button onClick={() => onSelect(plan.id)}>
      Choose Plan
    </Button>
  );
};
```

### 3. **Custom Hooks Pattern**
Encapsulating stateful logic in reusable hooks:

```tsx
// Custom hook encapsulates business logic
const useSubscription = () => {
  const [user, setUser] = useState(null);
  const [subscription, setSubscription] = useState(null);
  
  const createSubscription = async (planId, paymentInfo) => {
    // API logic here
  };
  
  return { user, subscription, createSubscription };
};

// Used in components
const App = () => {
  const { user, subscription, createSubscription } = useSubscription();
  // Component logic here
};
```

### 4. **Lifting State Up**
Managing shared state at the appropriate level:

```tsx
// State lives in the parent component
const App = () => {
  const [currentStep, setCurrentStep] = useState('plan-selection');
  const [selectedPlanId, setSelectedPlanId] = useState(null);
  
  // State is shared between multiple child components
  return (
    <>
      {currentStep === 'plan-selection' && 
        <HomePage onPlanSelect={setSelectedPlanId} />}
      {currentStep === 'delivery' && 
        <DeliveryScheduler planId={selectedPlanId} />}
    </>
  );
};
```

### 5. **Conditional Rendering**
Showing different UI based on application state:

```tsx
const App = () => {
  const renderCurrentStep = () => {
    if (loading) {
      return <LoadingSpinner />;
    }

    switch (currentStep) {
      case 'plan-selection':
        return <HomePage onPlanSelect={handlePlanSelect} />;
      case 'payment':
        return <PaymentForm />;
      case 'delivery-scheduling':
        return <DeliveryScheduler />;
      default:
        return <HomePage />;
    }
  };

  return <div className="app">{renderCurrentStep()}</div>;
};
```

### 6. **Container vs Presentational Components**

**Presentational Components** (UI-focused):
```tsx
// SubscriptionCard.tsx - Just displays UI
const SubscriptionCard = ({ plan, onSelect, isSelected }) => {
  return (
    <div className="subscription-card">
      <h3>{plan.name}</h3>
      <Button onClick={() => onSelect(plan.id)}>
        Choose Plan
      </Button>
    </div>
  );
};
```

**Container Components** (Logic-focused):
```tsx
// HomePage.tsx - Handles business logic and state
const HomePage = ({ onPlanSelect }) => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  
  const handlePlanSelect = (planId) => {
    setSelectedPlan(planId);
    // Business logic here
  };

  return (
    <div>
      {plans.map(plan => 
        <SubscriptionCard 
          plan={plan} 
          onSelect={handlePlanSelect}
        />
      )}
    </div>
  );
};
```

### 7. **TypeScript Integration**
Strong typing for better development experience:

```tsx
// Define types
interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  duration: 'weekly' | 'monthly' | 'quarterly';
}

// Use types in components
interface SubscriptionCardProps {
  plan: SubscriptionPlan;
  onSelect: (planId: string) => void;
  isSelected?: boolean;
}

const SubscriptionCard: React.FC<SubscriptionCardProps> = ({ 
  plan, 
  onSelect, 
  isSelected = false 
}) => {
  // TypeScript ensures type safety
};
```

## 🎯 Business Logic Patterns for Your Subscription App

### State Management Structure
```tsx
// User Authentication
const [user, setUser] = useState<User | null>(null);

// Subscription Management
const [subscription, setSubscription] = useState<Subscription | null>(null);

// UI State
const [currentStep, setCurrentStep] = useState<AppStep>('plan-selection');
const [loading, setLoading] = useState(false);
```

### Payment Integration Pattern
```tsx
const createSubscription = async (planId: string, paymentInfo: PaymentInfo) => {
  setLoading(true);
  try {
    // 1. Validate payment info
    // 2. Process payment (Stripe, PayPal, etc.)
    // 3. Create subscription in your backend
    // 4. Update local state
    const subscription = await api.createSubscription({ planId, paymentInfo });
    setSubscription(subscription);
  } catch (error) {
    // Handle errors
  } finally {
    setLoading(false);
  }
};
```

### Delivery Scheduling Pattern
```tsx
const updateDeliveryDate = async (newDate: Date) => {
  try {
    await api.updateDeliverySchedule(subscription.id, newDate);
    setSubscription(prev => ({
      ...prev,
      nextDeliveryDate: newDate
    }));
  } catch (error) {
    // Handle errors
  }
};
```

## 🏗️ Project Structure Best Practices

```
src/
├── components/          # Reusable UI components
│   ├── UI/             # Basic UI elements (Button, Input, etc.)
│   └── ...             # Business-specific components
├── pages/              # Page-level components
├── hooks/              # Custom hooks for business logic
├── types/              # TypeScript type definitions
├── utils/              # Helper functions
├── services/           # API calls and external services
└── styles/             # Global styles and themes
```

## 🎨 CSS Architecture

### CSS Custom Properties (CSS Variables)
```css
:root {
  --primary-color: #ff6b9d;
  --primary-hover: #ff5a8c;
  --border-radius: 8px;
}
```

### Component-Scoped Styles
Each component has its own CSS file:
- `Button.tsx` → `Button.css`
- `SubscriptionCard.tsx` → `SubscriptionCard.css`

### Responsive Design Pattern
```css
/* Mobile-first approach */
.subscription-card {
  /* Base mobile styles */
}

@media (min-width: 768px) {
  .subscription-card {
    /* Tablet and desktop styles */
  }
}
```

## 🔄 Data Flow Summary

1. **App.tsx** holds the main application state
2. **Custom hooks** manage business logic and API calls
3. **Page components** handle user interactions and local state
4. **UI components** are pure and reusable
5. **Types** ensure type safety throughout the app

## 🚀 Next Steps

To extend this app for production:

1. **Add React Router** for proper navigation
2. **Integrate payment provider** (Stripe, PayPal)
3. **Add form validation** with libraries like Formik or react-hook-form
4. **Implement state management** with Context API or Zustand for complex state
5. **Add authentication** with Firebase Auth or Auth0
6. **Connect to a backend API** for real data persistence
7. **Add testing** with React Testing Library and Jest

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📖 Learning Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [React Design Patterns](https://patterns.dev/posts/reactjs)
- [Vite Documentation](https://vitejs.dev)

Happy coding! 🚀✨

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
