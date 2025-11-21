import { MessageCircle, Phone, X } from 'lucide-react';

interface ExpertContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ExpertContactModal({ isOpen, onClose }: ExpertContactModalProps) {
  const handleWhatsAppContact = () => {
    window.open('https://wa.me/919876543210?text=Hi, I would like to connect with an expert', '_blank');
  };

  const handlePhoneContact = () => {
    window.location.href = 'tel:+919876543210';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-3xl p-6 max-w-sm w-full border border-gray-700 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <h3 className="text-2xl font-bold text-white mb-2">Connect with Expert</h3>
        <p className="text-gray-400 text-sm mb-6">Choose how you'd like to connect with our health experts</p>

        <div className="space-y-3">
          <button
            onClick={handleWhatsAppContact}
            className="w-full flex items-center gap-4 p-4 bg-green-600 hover:bg-green-700 rounded-xl transition-all group"
          >
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-white font-semibold">WhatsApp</p>
              <p className="text-white/80 text-xs">Chat with us instantly</p>
            </div>
          </button>

          <button
            onClick={handlePhoneContact}
            className="w-full flex items-center gap-4 p-4 bg-blue-600 hover:bg-blue-700 rounded-xl transition-all group"
          >
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <Phone className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-white font-semibold">Phone Call</p>
              <p className="text-white/80 text-xs">Speak directly with expert</p>
            </div>
          </button>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-semibold transition-all"
        >
          Close
        </button>
      </div>
    </div>
  );
}
