import { loadStripe } from '@stripe/stripe-js'

const publishableKey =
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY

console.log('Stripe Key:', publishableKey)

// Only initialize Stripe if the key exists and is a string
export const stripePromise =
  typeof publishableKey === 'string' &&
  publishableKey.startsWith('pk_')
    ? loadStripe(publishableKey)
    : Promise.resolve(null)