import React, { useState } from 'react';
import { 
  X, 
  Share2, 
  Copy, 
  Check, 
  QrCode, 
  ExternalLink, 
  Smartphone, 
  Laptop, 
  Printer,
  Sparkles,
  MessageCircle
} from 'lucide-react';

interface ShareAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  appUrl: string;
}

export const ShareAppModal: React.FC<ShareAppModalProps> = ({
  isOpen,
  onClose,
  appUrl,
}) => {
  if (!isOpen) return null;

  const [copied, setCopied] = useState(false);

  // Generate QR Code URL
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
    appUrl
  )}&bgcolor=ffffff&color=0f172a&margin=10`;

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(appUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(
      `Halo teman-teman! 📚✨ Yuk kunjungi platform sosial media literasi sekolah kita *LiterasiKita (Perpustakaan Lentera Ilmu)*.\n\nKamu bisa membaca buku, melihat karya teman, dan mengunggah poster/video ulasan bukumu di sini:\n👉 ${appUrl}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-3 sm:p-4 animate-in fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-sky-900 via-indigo-900 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">
                Bagikan Platform ke Siswa
              </h3>
              <p className="text-xs text-sky-200">
                Akses instan lewat HP & Laptop tanpa perlu instal aplikasi
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/70 hover:text-white rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {/* QR Code Container */}
          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-5 text-center flex flex-col items-center">
            <div className="bg-white p-3 rounded-2xl shadow-md border border-slate-200 inline-block mb-3">
              <img
                src={qrCodeUrl}
                alt="QR Code LiterasiKita"
                className="w-44 h-44 object-contain rounded-lg"
              />
            </div>

            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
              <QrCode className="w-4 h-4 text-sky-600" />
              <span>Pindai (Scan) QR Code dengan Kamera HP Siswa</span>
            </div>
            <p className="text-[11px] text-slate-500 max-w-xs mt-0.5">
              Cocok ditayangkan lewat proyektor kelas atau dicetak dan ditempel di mading perpustakaan sekolah.
            </p>
          </div>

          {/* Copy Link Field */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Tautan Website (URL Publik):
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={appUrl}
                className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs text-slate-700 font-mono truncate focus:outline-hidden"
              />
              <button
                onClick={handleCopyLink}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shrink-0 ${
                  copied
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-sky-600 hover:bg-sky-500 text-white shadow-xs active:scale-95'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Salin Link</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick Sharing Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              onClick={handleWhatsAppShare}
              className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Bagikan ke Grup WhatsApp</span>
            </button>

            <button
              onClick={() => window.print()}
              className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 transition-colors border border-slate-300"
            >
              <Printer className="w-4 h-4 text-slate-600" />
              <span>Cetak Poster QR Code</span>
            </button>
          </div>

          {/* Tips for Librarian */}
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 text-xs text-amber-900 space-y-1">
            <p className="font-bold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Saran Pustakawan untuk Sosialisasi:</span>
            </p>
            <ul className="text-[11px] text-amber-800 space-y-0.5 list-disc list-inside">
              <li>Kirimkan tautan ke grup WhatsApp wali kelas atau OSIS.</li>
              <li>Buka website ini saat jam literasi pagi di ruang perpustakaan.</li>
              <li>Siswa dapat langsung mengunggah karya dari HP masing-masing tanpa perlu registrasi aplikasi rumit.</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 text-center">
          <button
            onClick={onClose}
            className="text-xs font-bold text-slate-500 hover:text-slate-800 px-4 py-1.5"
          >
            Tutup Jendela
          </button>
        </div>
      </div>
    </div>
  );
};
