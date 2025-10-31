# Components

This directory contains reusable UI components for the Dating App.

## UI Components

- [Button](./ui/button.tsx) - A versatile button component with multiple variants
- [Input](./ui/input.tsx) - A styled input field component
- [Label](./ui/label.tsx) - A form label component
- [Card](./ui/card.tsx) - A card container with header, content, and footer sections
- [Form](./ui/form.tsx) - Form components built with react-hook-form

## Custom Components

- [Header](./header.tsx) - The main navigation header
- [Footer](./footer.tsx) - The footer with copyright and links
- [AuthForm](./auth-form.tsx) - A reusable form component for both login and signup

## Usage

All components follow the shadcn/ui pattern and can be imported as needed:

```tsx
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
```