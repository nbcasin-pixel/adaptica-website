
import React, { useState, useEffect } from 'react';
import { X, User, Mail, Phone, Video, Clock, ChevronRight, ChevronLeft, CheckCircle, Calendar, MessageSquare, Building } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1); // 1: Date & time, 2: Details, 3: Booked
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [currentMonth] = useState("January 2026");
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  // Reset selections when modal closes
  useEffect(() => {
    if (!isOpen) {
      setSelectedDate(null);
      setSelectedTime('');
      setStep(1);
      setFormData({ name: '', email: '', phone: '', company: '', message: '' });
    }
  }, [isOpen]);

  // Calendar days for January 2026
  const days = [
    { day: '', class: '', disabled: true },
    { day: '', class: '', disabled: true },
    { day: '', class: '', disabled: true },
    { day: '', class: '', disabled: true },
    { day: '1', class: 'text-slate-400', disabled: true },
    { day: '2', class: 'text-slate-400', disabled: true },
    { day: '3', class: 'text-slate-400 bg-slate-50 dark:bg-slate-800/50', disabled: true },
    { day: '4', class: 'text-slate-700 dark:text-slate-300 relative', disabled: false, hasRedUnderline: true },
    { day: '5', class: 'text-cyan-500', disabled: false },
    { day: '6', class: 'text-cyan-500', disabled: false },
    { day: '7', class: 'text-cyan-500', disabled: false },
    { day: '8', class: 'text-cyan-500', disabled: false },
    { day: '9', class: 'text-cyan-500', disabled: false },
    { day: '10', class: 'text-slate-400 bg-slate-50 dark:bg-slate-800/50', disabled: true },
    { day: '11', class: 'text-cyan-500 bg-slate-50 dark:bg-slate-800/50', disabled: false },
    { day: '12', class: 'text-cyan-500', disabled: false },
    { day: '13', class: 'text-cyan-500', disabled: false },
    { day: '14', class: 'text-cyan-500', disabled: false },
    { day: '15', class: 'text-cyan-500', disabled: false },
    { day: '16', class: 'text-cyan-500', disabled: false },
    { day: '17', class: 'text-slate-400 bg-slate-50 dark:bg-slate-800/50', disabled: true },
    { day: '18', class: 'text-cyan-500 bg-slate-50 dark:bg-slate-800/50', disabled: false },
    { day: '19', class: 'text-cyan-500', disabled: false },
    { day: '20', class: 'text-cyan-500', disabled: false },
    { day: '21', class: 'text-cyan-500', disabled: false },
    { day: '22', class: 'text-cyan-500', disabled: false },
    { day: '23', class: 'text-cyan-500', disabled: false },
    { day: '24', class: 'text-slate-400 bg-slate-50 dark:bg-slate-800/50', disabled: true },
    { day: '25', class: 'text-cyan-500 bg-slate-50 dark:bg-slate-800/50', disabled: false },
    { day: '26', class: 'text-cyan-500', disabled: false },
    { day: '27', class: 'text-cyan-500', disabled: false },
    { day: '28', class: 'text-cyan-500', disabled: false },
    { day: '29', class: 'text-cyan-500', disabled: false },
    { day: '30', class: 'text-cyan-500', disabled: false },
    { day: '31', class: 'text-slate-400 bg-slate-50 dark:bg-slate-800/50', disabled: true },
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', 
    '2:00 PM', '3:00 PM', '4:00 PM'
  ];

  // Get formatted date string
  const getFormattedDate = () => {
    if (!selectedDate) return '';
    const dateNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    // Jan 1, 2026 is a Thursday (index 4)
    const dayOfWeek = (selectedDate + 3) % 7; // Adjust for Jan 1 being Thursday
    return `${dateNames[dayOfWeek]}, ${monthNames[0]} ${selectedDate}, 2026`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would send the booking data to your backend
    console.log('Booking submitted:', { 
      date: getFormattedDate(), 
      time: selectedTime, 
      ...formData 
    });
    setStep(3); // Move to success screen
  };

  const handleClose = () => {
    setStep(1);
    setSelectedDate(null);
    setSelectedTime('');
    setFormData({ name: '', email: '', phone: '', company: '', message: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-6xl bg-white dark:bg-slate-900 shadow-[0_20px_50px_rgba(0,0,0,0.15)] rounded-lg overflow-hidden p-8 md:p-12">
        <button 
          onClick={handleClose} 
          className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors z-10"
          aria-label="Close booking modal"
        >
          <X size={24} />
        </button>

        {/* Breadcrumbs */}
        <div className="flex items-center gap-3 text-[13px] mb-10">
          <span className={`${step === 1 ? 'text-slate-900 dark:text-white font-semibold' : 'text-slate-400'}`}>
            Date & time
          </span>
          <ChevronRight size={14} className="text-slate-300" />
          <span className={`${step === 2 ? 'text-slate-900 dark:text-white font-semibold' : 'text-slate-400'}`}>
            Details
          </span>
          <ChevronRight size={14} className="text-slate-300" />
          <span className={`${step === 3 ? 'text-slate-900 dark:text-white font-semibold' : 'text-slate-400'}`}>
            Booked
          </span>
        </div>

        {/* Step 1: Date & Time Selection */}
        {step === 1 && (
          <div className="grid lg:grid-cols-[1fr_280px_320px] gap-12">
            {/* Left Column - Calendar */}
            <div>
              <h1 className="text-3xl font-serif text-slate-800 dark:text-slate-100 mb-8">
                Select a date & time
              </h1>
              
              {/* Calendar Container */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-lg p-6 bg-white dark:bg-slate-900">
                <div className="flex items-center justify-center relative mb-8">
                  <span className="text-xl font-serif text-slate-700 dark:text-slate-200">
                    {currentMonth}
                  </span>
                  <button 
                    className="absolute right-0 w-10 h-10 flex items-center justify-center bg-slate-50 dark:bg-slate-800 rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                    aria-label="Next month"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                {/* Day Headers */}
                <div className="grid grid-cols-7 text-center mb-4">
                  {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(d => (
                    <span 
                      key={d} 
                      className="text-[11px] font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 py-2"
                    >
                      {d}
                    </span>
                  ))}
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-y-1">
                  {days.map((d, i) => (
                    <button
                      key={i}
                      disabled={d.disabled || !d.day}
                      onClick={() => {
                        if (d.day && !d.disabled) {
                          setSelectedDate(parseInt(d.day));
                        }
                      }}
                      className={`
                        h-12 flex items-center justify-center text-[15px] transition-all relative
                        ${!d.day || d.disabled ? 'cursor-default opacity-50' : 'cursor-pointer'}
                        ${selectedDate === parseInt(d.day) && d.day && !d.disabled
                          ? 'bg-cyan-500 text-white rounded-full font-semibold shadow-md' 
                          : ''
                        }
                        ${d.class.includes('text-cyan-500') && selectedDate !== parseInt(d.day) && !d.disabled
                          ? 'text-cyan-500 hover:bg-cyan-50 dark:hover:bg-cyan-950/20 rounded-full' 
                          : ''
                        }
                        ${d.class.includes('text-slate-700') && !d.hasRedUnderline && selectedDate !== parseInt(d.day) && !d.disabled
                          ? 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full' 
                          : ''
                        }
                        ${d.class.includes('text-slate-400')
                          ? 'text-slate-400' 
                          : ''
                        }
                        ${d.class.includes('bg-slate-50') && selectedDate !== parseInt(d.day)
                          ? 'bg-slate-50/50 dark:bg-slate-800/30' 
                          : ''
                        }
                      `}
                    >
                      {d.day}
                      {d.hasRedUnderline && (
                        <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-red-500"></span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Timezone Selector */}
              <div className="mt-6 flex items-center gap-2">
                <span className="text-[12px] text-slate-500 dark:text-slate-400 font-medium">Timezone:</span>
                <div className="flex-1 max-w-[200px] border border-slate-200 dark:border-slate-800 rounded-md px-3 py-2 flex justify-between items-center bg-white dark:bg-slate-900 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <span className="text-[12px] text-slate-700 dark:text-slate-300">Asia/Manila</span>
                  <ChevronLeft size={14} className="-rotate-90 text-slate-400" />
                </div>
              </div>
            </div>

            {/* Middle Column - Time Selection */}
            <div className="pt-12">
              <h3 className="text-[13px] text-slate-500 dark:text-slate-400 mb-6 font-semibold uppercase tracking-wide">
                Select a time
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {timeSlots.map(time => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`
                      py-3 px-4 rounded-full border-2 text-[13px] font-medium transition-all text-center
                      ${selectedTime === time 
                        ? 'bg-cyan-500 text-white border-cyan-500 shadow-md' 
                        : 'bg-white dark:bg-slate-900 border-cyan-500/30 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-950/20 hover:border-cyan-400'
                      }
                    `}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column - Meeting Details & Operator */}
            <div className="pt-12">
              <h2 className="text-2xl font-serif text-slate-800 dark:text-slate-100 mb-8 leading-tight">
                Book a free 1:1 consultation now!
              </h2>

              <div className="space-y-8">
                {/* Meeting Details */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-6 block">
                    MEETING DETAILS
                  </span>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-[14px] text-slate-700 dark:text-slate-300">
                      <Video size={18} className="text-slate-900 dark:text-white flex-shrink-0" />
                      <span>Online</span>
                    </div>
                    <div className="flex items-center gap-3 text-[14px] text-slate-700 dark:text-slate-300">
                      <Clock size={18} className="text-slate-900 dark:text-white flex-shrink-0" />
                      <span>1 hour</span>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="pt-8 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-6 block">
                    OPERATOR
                  </span>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-[14px] text-slate-700 dark:text-slate-300">
                      <User size={18} className="text-slate-900 dark:text-white flex-shrink-0" />
                      <span className="break-all">adapticatechsolutions@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-3 text-[14px] text-slate-700 dark:text-slate-300">
                      <Mail size={18} className="text-slate-900 dark:text-white flex-shrink-0" />
                      <span className="break-all">adapticatechsolutions@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-3 text-[14px] text-slate-700 dark:text-slate-300">
                      <Phone size={18} className="text-slate-900 dark:text-white flex-shrink-0" />
                      <span>+63 919 003 6230</span>
                    </div>
                  </div>
                </div>

                {/* Book Now Button */}
                {selectedDate && selectedTime && (
                  <div className="pt-8 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => setStep(2)}
                      className="w-full py-4 px-6 bg-cyan-500 text-white font-semibold rounded-lg hover:bg-cyan-600 transition-colors shadow-lg shadow-cyan-500/20 text-base"
                    >
                      Book now
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Details Form */}
        {step === 2 && (
          <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-serif text-slate-800 dark:text-slate-100 mb-2">
              Your Details
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              Please provide your information to complete the booking
            </p>

            {/* Booking Summary */}
            <div className="bg-cyan-50 dark:bg-cyan-950/20 border border-cyan-200 dark:border-cyan-900/30 rounded-lg p-6 mb-8">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <Calendar className="w-5 h-5 text-cyan-500" />
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Date</div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">{getFormattedDate()}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-1">
                  <Clock className="w-5 h-5 text-cyan-500" />
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Time</div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">{selectedTime}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
                  placeholder="john@company.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
                  placeholder="+63 XXX XXX XXXX"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
                  placeholder="Your Company (Optional)"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  What would you like to discuss?
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 resize-none transition-all"
                  placeholder="Brief description of what you'd like to discuss during the consultation..."
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-8 py-3 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-semibold"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 px-8 py-3 bg-cyan-500 text-white font-semibold rounded-lg hover:bg-cyan-600 transition-colors shadow-lg shadow-cyan-500/20"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Step 3: Success Confirmation */}
        {step === 3 && (
          <div className="max-w-2xl mx-auto text-center py-8">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
            </div>
            
            <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-3">
              Booking Confirmed!
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg">
              We've sent a confirmation email to <span className="font-semibold text-cyan-500">{formData.email}</span>
            </p>

            {/* Booking Details Card */}
            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-8 mb-8 text-left">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-6">
                Your Consultation Details
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-950/30 rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-cyan-500" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Date</div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">{getFormattedDate()}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-950/30 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-cyan-500" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Time</div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">{selectedTime}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-950/30 rounded-lg flex items-center justify-center">
                    <User className="w-6 h-6 text-cyan-500" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Name</div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">{formData.name}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-950/30 rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-cyan-500" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Email</div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">{formData.email}</div>
                  </div>
                </div>
                {formData.company && (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-950/30 rounded-lg flex items-center justify-center">
                      <Building className="w-6 h-6 text-cyan-500" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Company</div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">{formData.company}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30 rounded-lg p-6 mb-8">
              <p className="text-sm text-slate-700 dark:text-slate-300">
                <strong>What's next?</strong> You'll receive a calendar invitation via email shortly. 
                The meeting link will be included in the confirmation email.
              </p>
            </div>

            {/* Done Button */}
            <button
              onClick={handleClose}
              className="px-10 py-4 bg-cyan-500 text-white font-semibold rounded-lg hover:bg-cyan-600 transition-colors shadow-lg shadow-cyan-500/20 text-base"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
