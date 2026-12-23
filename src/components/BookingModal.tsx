'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { CustomSelect } from './CustomSelect';
import { GUEST_OPTIONS, POTTERY_CLASSES, WEEKEND_SESSIONS } from '@/lib/data';

interface BookingModalProps {
  isOpen: boolean;
  initialClass: string;
  onClose: () => void;
}

const classOptions = POTTERY_CLASSES.map((c) => ({
  value: c.title,
  label: `${c.title} · ${c.duration} · ${c.price}`,
}));

const sessionOptions = WEEKEND_SESSIONS.map((s) => ({
  value: s,
  label: s,
}));

const guestOptions = GUEST_OPTIONS.map((g) => ({
  value: g,
  label: g,
}));

export function BookingModal({ isOpen, initialClass, onClose }: BookingModalProps) {
  const [className, setClassName] = useState(initialClass || POTTERY_CLASSES[0].title);
  const [session, setSession] = useState(WEEKEND_SESSIONS[0]);
  const [guests, setGuests] = useState('2 người');
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setClassName(initialClass || POTTERY_CLASSES[0].title);
      setSubmittedSummary(null);
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }

    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [isOpen, initialClass]);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmittedSummary(
      `${visitorName.trim()} (${visitorPhone.trim()}) · ${className} · ${guests} · ${session} tại Lớp Gió Đà Nẵng.`
    );
  }

  function handleReset() {
    setClassName(POTTERY_CLASSES[0].title);
    setSession(WEEKEND_SESSIONS[0]);
    setGuests('2 người');
    setVisitorName('');
    setVisitorPhone('');
    setSubmittedSummary(null);
  }

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
            className="bg-surface-container-lowest clay-card rounded-xl max-w-md w-full p-5 md:p-6 border border-outline-variant shadow-xl flex flex-col gap-5 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 id="booking-modal-title" className="font-headline font-bold text-headline-md text-primary">
                Đặt lịch lớp gốm
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng hộp thoại"
                className="w-8 h-8 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {submittedSummary ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center text-center gap-3 py-4"
              >
                <svg
                  className="w-11 h-11 text-primary"
                  viewBox="0 0 40 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="20" cy="20" r="15" />
                  <path d="M13 20.5l4.5 4.5 9.5-9.5" />
                </svg>
                <p className="font-headline font-bold text-title-lg text-on-surface">
                  Đã ghi nhận lịch hẹn của bạn!
                </p>
                <p className="font-body text-body-md text-on-surface-variant">{submittedSummary}</p>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-full border border-primary text-primary px-5 py-2 font-label text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
                  >
                    Đặt thêm lớp khác
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-lg hover:bg-primary/90 transition-colors"
                  >
                    Đóng
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <CustomSelect
                  id="modal-class-select"
                  label="Chọn lớp trải nghiệm"
                  value={className}
                  options={classOptions}
                  onChange={setClassName}
                  surfaceClassName="bg-surface-container-low"
                />

                <CustomSelect
                  id="modal-session-select"
                  label="Buổi cuối tuần"
                  value={session}
                  options={sessionOptions}
                  onChange={setSession}
                  surfaceClassName="bg-surface-container-low"
                />

                <CustomSelect
                  id="modal-guests-select"
                  label="Số người tham gia"
                  value={guests}
                  options={guestOptions}
                  onChange={setGuests}
                  surfaceClassName="bg-surface-container-low"
                />

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="modal-visitor-name" className="font-label text-label-md text-on-surface">
                    Họ tên của bạn
                  </label>
                  <input
                    id="modal-visitor-name"
                    type="text"
                    required
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="Ví dụ: Minh Anh"
                    className="w-full rounded-md border border-outline-variant bg-surface-container-low px-3 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/65 focus:border-primary focus:ring-2 focus:ring-primary/25 focus:outline-none transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="modal-visitor-phone" className="font-label text-label-md text-on-surface">
                    Số điện thoại / Zalo
                  </label>
                  <input
                    id="modal-visitor-phone"
                    type="tel"
                    required
                    value={visitorPhone}
                    onChange={(e) => setVisitorPhone(e.target.value)}
                    placeholder="Ví dụ: 0905 123 456"
                    className="w-full rounded-md border border-outline-variant bg-surface-container-low px-3 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/65 focus:border-primary focus:ring-2 focus:ring-primary/25 focus:outline-none transition-colors"
                  />
                </div>

                <p className="font-body text-body-md text-on-surface-variant">
                  Thanh toán trực tiếp tại xưởng khi đến lớp.
                </p>

                <div className="flex items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full px-5 py-2.5 font-label text-label-lg text-on-surface-variant hover:bg-surface-container transition-colors"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-lg hover:bg-primary/90 transition-colors"
                  >
                    Xác nhận đặt lớp
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
