import { useEffect, useState, useRef } from 'react'
import { useParams } from 'react-router-dom'
import API from '../api/axios'
import { QRCodeCanvas } from 'qrcode.react'

export default function TicketPage() {
  const { id } = useParams()
  const [ticket, setTicket] = useState(null)
  const [loading, setLoading] = useState(true)

  const qrRef = useRef(null)

  useEffect(() => {
    fetchTicket()
  }, [id])

  const fetchTicket = async () => {
    try {
      const res = await API.get(`/tickets/${id}`)
      setTicket(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = () => {
    const canvas =
      qrRef.current?.querySelector('canvas')

    if (!canvas) return

    const pngUrl =
      canvas.toDataURL('image/png')

    const link =
      document.createElement('a')

    link.href = pngUrl
    link.download = `ticket-${ticket.id}.png`
    link.click()
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
        <p className="text-xl font-semibold text-slate-600">
          Loading ticket...
        </p>
      </div>
    )
  }

  if (!ticket) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
        <p className="text-xl text-slate-500">
          Ticket not found.
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-white p-8 text-center">
        <div className="text-5xl mb-3">🎫</div>

        <h1 className="text-3xl font-extrabold text-slate-800 mb-6">
          Digital Ticket
        </h1>

        {/* QR Code */}
        <div
          ref={qrRef}
          className="bg-white p-6 rounded-2xl shadow-inner border border-slate-100 inline-block mb-6"
        >
          <QRCodeCanvas
            value={ticket.qr_code}
            size={250}
          />
        </div>

        {/* Ticket Details */}
        <div className="space-y-4 text-left">
          <div className="bg-slate-50 p-4 rounded-xl">
            <p className="text-sm text-slate-500">
              Ticket ID
            </p>
            <p className="font-semibold text-slate-800">
              #{ticket.id}
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl">
            <p className="text-sm text-slate-500">
              Status
            </p>
            <p
              className={`font-semibold ${
                ticket.is_used
                  ? 'text-red-600'
                  : 'text-emerald-600'
              }`}
            >
              {ticket.is_used
                ? 'Used'
                : 'Valid'}
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl">
            <p className="text-sm text-slate-500">
              Issued At
            </p>
            <p className="font-semibold text-slate-800">
              {new Date(
                ticket.issued_at
              ).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Download Button */}
        <button
          onClick={handleDownload}
          className="w-full mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300"
        >
          ⬇️ Download QR Code
        </button>

        <p className="text-sm text-slate-400 mt-6">
          Present this QR code at the event entrance.
        </p>
      </div>
    </div>
  )
}