import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js'
import { stripePromise } from '../lib/stripe'
import API from '../api/axios'

function CheckoutForm() {
  const { eventId } = useParams()
  const navigate = useNavigate()

  const stripe = useStripe()
  const elements = useElements()

  const [clientSecret, setClientSecret] = useState('')
  const [paymentIntentId, setPaymentIntentId] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    createPaymentIntent()
  }, [])

  const createPaymentIntent = async () => {
    try {
      const res = await API.post(
        '/bookings/create-payment-intent',
        {
          event_id: Number(eventId),
        }
      )

      setClientSecret(res.data.client_secret)
      setPaymentIntentId(res.data.payment_intent_id)
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          'Failed to initialize payment.'
      )
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!stripe || !elements) return

    setLoading(true)
    setError('')

    const cardElement =
      elements.getElement(CardElement)

    const result = await stripe.confirmCardPayment(
      clientSecret,
      {
        payment_method: {
          card: cardElement,
        },
      }
    )

    if (result.error) {
      setError(result.error.message)
      setLoading(false)
      return
    }

    try {
      await API.post('/bookings/confirm', {
        event_id: Number(eventId),
        payment_intent_id: paymentIntentId,
      })

      navigate('/bookings')
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          'Booking confirmation failed.'
      )
    } finally {
      setLoading(false)
    }
  }

  if (!clientSecret) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
        <p className="text-xl font-semibold text-slate-600">
          Loading payment...
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-white p-8">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">💳</div>
          <h1 className="text-3xl font-extrabold text-slate-800">
            Complete Payment
          </h1>
          <p className="text-slate-500 mt-2">
            Secure checkout powered by Stripe
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl mb-6">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div className="border-2 border-slate-200 focus-within:border-indigo-500 rounded-xl p-4 bg-slate-50 transition">
            <CardElement
              options={{
                style: {
                  base: {
                    fontSize: '16px',
                    color: '#0f172a',
                    '::placeholder': {
                      color: '#94a3b8',
                    },
                  },
                },
              }}
            />
          </div>

          <button
            disabled={loading || !stripe}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 disabled:opacity-50"
          >
            {loading
              ? 'Processing Payment...'
              : 'Pay Now'}
          </button>
        </form>

        <p className="text-center text-sm text-slate-400 mt-6">
          🔒 Your payment information is encrypted and secure.
        </p>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  )
}