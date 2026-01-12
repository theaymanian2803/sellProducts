import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

interface BuyNowModalProps {
  isOpen: boolean
  onClose: () => void
}

const BuyNowModal = ({ isOpen, onClose }: BuyNowModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('https://formspree.io/f/mykkyypj', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          address: formData.address,
          phone: formData.phone,
          _subject: 'New Sony Alpha 7 II Purchase Request',
        }),
      })

      if (response.ok) {
        toast.success('Thank you! Your order request has been submitted.')
        setFormData({ name: '', email: '', address: '', phone: '' })
        onClose()
      } else {
        toast.error('Oops! There was a problem submitting your request.')
      }
    } catch (error) {
      toast.error('There was an error connecting to the server.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-md z-50 overflow-y-auto">
            <div className="bg-card border border-border rounded-2xl p-6 md:p-8 relative shadow-2xl min-h-full md:min-h-0 flex flex-col justify-center">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors">
                <X size={24} />
              </button>

              {/* Header */}
              <div className="text-center mb-8">
                <p className="text-primary font-medium tracking-[0.2em] uppercase text-sm mb-2">
                  Order Now
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-semibold">
                  Sony Alpha <span className="text-gradient">7 II</span>
                </h2>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-sm font-medium mb-2 text-foreground/80">
                    Name
                  </label>
                  <input
                    type="text"
                    id="modal-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl input-premium focus:outline-none"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-sm font-medium mb-2 text-foreground/80">
                    Email
                  </label>
                  <input
                    type="email"
                    id="modal-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl input-premium focus:outline-none"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-address"
                    className="block text-sm font-medium mb-2 text-foreground/80">
                    Address
                  </label>
                  <input
                    type="text"
                    id="modal-address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl input-premium focus:outline-none"
                    placeholder="Your shipping address"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block text-sm font-medium mb-2 text-foreground/80">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="modal-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl input-premium focus:outline-none"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary rounded-xl disabled:opacity-50 disabled:cursor-not-allowed mt-6">
                  {isSubmitting ? 'Sending...' : 'Submit Order Request'}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default BuyNowModal
