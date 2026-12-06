import React, { useState, useEffect } from 'react';
import { Loader } from '../components/common/Loader';
import { useLanguage } from '../context/LanguageContext';
import { useFamily } from '../context/FamilyContext';
import { api } from '../services/api';
import {
  CalendarCheck,
  Plus,
  Clock,
  MapPin,
  Phone,
  User,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  FileText,
  DollarSign,
  X,
} from 'lucide-react';

export const AppointmentsPage = () => {
  const { language, t } = useLanguage();
  const { members, activeMember } = useFamily();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('upcoming'); // 'upcoming' | 'past' | 'all'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    doctorName: '',
    specialization: '',
    hospitalOrClinic: '',
    contactNumber: '',
    appointmentDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    appointmentTime: '17:30',
    reasonForVisit: '',
    preparationNotes: '',
    consultationFee: '',
    status: 'scheduled',
    familyMemberId: '',
  });

  const loadAppointments = async () => {
    try {
      setLoading(true);
      const params = {};
      if (activeMember) params.memberId = activeMember._id;
      if (filter !== 'all') params.filter = filter;

      const res = await api.appointments.getAppointments(params);
      if (res.success) {
        setAppointments(res.appointments || []);
      }
    } catch (err) {
      console.warn('Failed to load appointments:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, [activeMember, filter]);

  const handleOpenModal = (app = null) => {
    setError('');
    if (app) {
      setEditingAppointment(app);
      setFormData({
        doctorName: app.doctorName || '',
        specialization: app.specialization || '',
        hospitalOrClinic: app.hospitalOrClinic || '',
        contactNumber: app.contactNumber || '',
        appointmentDate: app.appointmentDate ? app.appointmentDate.split('T')[0] : '',
        appointmentTime: app.appointmentTime || '17:00',
        reasonForVisit: app.reasonForVisit || '',
        preparationNotes: app.preparationNotes || '',
        consultationFee: app.consultationFee ? app.consultationFee.toString() : '',
        status: app.status || 'scheduled',
        familyMemberId: app.familyMemberId?._id || app.familyMemberId || '',
      });
    } else {
      setEditingAppointment(null);
      setFormData({
        doctorName: '',
        specialization: '',
        hospitalOrClinic: '',
        contactNumber: '',
        appointmentDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
        appointmentTime: '17:30',
        reasonForVisit: '',
        preparationNotes: '',
        consultationFee: '',
        status: 'scheduled',
        familyMemberId: activeMember?._id || (members[0]?._id || ''),
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAppointment(null);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (
      !formData.doctorName ||
      !formData.specialization ||
      !formData.hospitalOrClinic ||
      !formData.appointmentDate ||
      !formData.appointmentTime ||
      !formData.familyMemberId
    ) {
      setError(
        language === 'bn'
          ? 'ডাক্তারের নাম, বিশেষজ্ঞ বিভাগ, হাসপাতাল, তারিখ এবং পরিবারের সদস্য আবশ্যক।'
          : 'Please complete all required fields.'
      );
      return;
    }

    try {
      if (editingAppointment) {
        await api.appointments.updateAppointment(editingAppointment._id, formData);
      } else {
        await api.appointments.addAppointment(formData);
      }
      handleCloseModal();
      loadAppointments();
    } catch (err) {
      setError(err.message || 'Failed to save appointment.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm(t('confirmDelete'))) {
      try {
        await api.appointments.deleteAppointment(id);
        loadAppointments();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  const handleStatusChange = async (app, newStatus) => {
    try {
      await api.appointments.updateAppointment(app._id, { status: newStatus });
      loadAppointments();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {t('navAppointments')}
          </h1>
          <p className="text-xs text-slate-500">
            {language === 'bn'
              ? 'ডাক্তারের তথ্য, হাসপাতাল, অ্যাপয়েন্টমেন্ট সময় ও ভিজিট প্রস্তুতি নোট'
              : 'User-managed doctor consultations, appointment schedules, and clinic records'}
          </p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="self-start sm:self-auto px-4 py-2.5 rounded-xl bg-primary-800 text-white font-bold text-xs hover:bg-primary-900 shadow-sm flex items-center gap-1.5 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>{language === 'bn' ? 'নতুন অ্যাপয়েন্টমেন্ট শিডিউল' : 'Schedule Appointment'}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          onClick={() => setFilter('upcoming')}
          className={`pb-2.5 px-3 text-xs font-bold transition-colors border-b-2 ${
            filter === 'upcoming'
              ? 'border-primary-800 text-primary-800'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          {language === 'bn' ? 'আসন্ন অ্যাপয়েন্টমেন্ট' : 'Upcoming Visits'}
        </button>
        <button
          onClick={() => setFilter('past')}
          className={`pb-2.5 px-3 text-xs font-bold transition-colors border-b-2 ${
            filter === 'past'
              ? 'border-primary-800 text-primary-800'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          {language === 'bn' ? 'পূর্ববর্তী ভিজিট হিস্ট্রি' : 'Previous Visits'}
        </button>
        <button
          onClick={() => setFilter('all')}
          className={`pb-2.5 px-3 text-xs font-bold transition-colors border-b-2 ${
            filter === 'all'
              ? 'border-primary-800 text-primary-800'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          {language === 'bn' ? 'সকল রেকর্ড' : 'All Appointments'}
        </button>
      </div>

      {/* Cards List */}
      {loading ? (
        <Loader className="py-12" />
      ) : appointments.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-8 text-center space-y-3">
          <CalendarCheck className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-sm font-bold text-slate-700">{t('noAppointments')}</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            {language === 'bn'
              ? 'আপনার পরিবারের ডাক্তারের পরামর্শের সময়সূচি ও হাসপাতাল তথ্য সংরক্ষণ করুন।'
              : 'Organize your upcoming hospital visits and doctor appointment history.'}
          </p>
          <button
            onClick={() => handleOpenModal()}
            className="px-4 py-2 rounded-xl bg-primary-800 text-white font-bold text-xs"
          >
            {language === 'bn' ? '+ অ্যাপয়েন্টমেন্ট যুক্ত করুন' : '+ Schedule First Visit'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {appointments.map((app) => (
            <div
              key={app._id}
              className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-card space-y-4 hover:border-primary-200 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-800 flex items-center justify-center shrink-0 border border-sky-100">
                      <CalendarCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{app.doctorName}</h3>
                      <p className="text-xs text-primary-700 font-semibold">{app.specialization}</p>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[0.75rem] font-bold border ${
                      app.status === 'scheduled'
                        ? 'bg-sky-50 text-sky-800 border-sky-200'
                        : app.status === 'completed'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-rose-50 text-rose-800 border-rose-200'
                    }`}
                  >
                    {app.status}
                  </span>
                </div>

                {/* Details Grid */}
                <div className="space-y-2 text-xs bg-slate-50/70 p-3 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-2 text-slate-700">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="font-medium truncate">{app.hospitalOrClinic}</span>
                  </div>

                  <div className="flex items-center justify-between text-slate-600">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>
                        {new Date(app.appointmentDate).toLocaleDateString(
                          language === 'bn' ? 'bn-BD' : 'en-US'
                        )}{' '}
                        at {app.appointmentTime}
                      </span>
                    </div>
                    {app.contactNumber && (
                      <a
                        href={`tel:${app.contactNumber}`}
                        className="text-primary-700 font-semibold hover:underline flex items-center gap-1"
                      >
                        <Phone className="w-3 h-3" />
                        <span>{app.contactNumber}</span>
                      </a>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-200/50 text-xs">
                    <span className="text-slate-400">
                      {language === 'bn' ? 'রোগী / সদস্য:' : 'Patient:'}{' '}
                      <strong className="text-slate-700">{app.familyMemberId?.name}</strong>
                    </span>
                    {app.consultationFee > 0 && (
                      <span className="text-slate-600 font-bold">
                        BDT {app.consultationFee}
                      </span>
                    )}
                  </div>
                </div>

                {/* Notes */}
                {app.preparationNotes && (
                  <p className="text-xs text-slate-500 bg-amber-50/70 p-2.5 rounded-lg border border-amber-100 leading-relaxed">
                    <span className="font-bold text-amber-900 block mb-0.5">
                      {language === 'bn' ? 'প্রস্তুতি সংক্রান্ত নোট:' : 'Visit Preparation Note:'}
                    </span>
                    {app.preparationNotes}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {app.status === 'scheduled' && (
                    <>
                      <button
                        onClick={() => handleStatusChange(app, 'completed')}
                        className="text-xs font-semibold text-emerald-700 hover:underline"
                      >
                        {language === 'bn' ? 'সম্পন্ন চিহ্নিত করুন' : 'Mark Completed'}
                      </button>
                      <span className="text-slate-300">|</span>
                      <button
                        onClick={() => handleStatusChange(app, 'cancelled')}
                        className="text-xs font-semibold text-rose-600 hover:underline"
                      >
                        {language === 'bn' ? 'বাতিল' : 'Cancel'}
                      </button>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenModal(app)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-primary-800 hover:bg-slate-100"
                    title={t('edit')}
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(app._id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                    title={t('delete')}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                {editingAppointment
                  ? language === 'bn'
                    ? 'অ্যাপয়েন্টমেন্ট সম্পাদনা'
                    : 'Edit Appointment'
                  : language === 'bn'
                  ? 'নতুন ডাক্তার অ্যাপয়েন্টমেন্ট'
                  : 'Schedule Doctor Appointment'}
              </h3>
              <button
                onClick={handleCloseModal}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                {error}
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">
                  {language === 'bn' ? 'পরিবারের সদস্য *' : 'Family Member *'}
                </label>
                <select
                  required
                  value={formData.familyMemberId}
                  onChange={(e) => setFormData({ ...formData, familyMemberId: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                >
                  <option value="">-- {language === 'bn' ? 'সদস্য নির্বাচন করুন' : 'Select Member'} --</option>
                  {members.map((m) => (
                    <option key={m._id} value={m._id}>
                      {m.name} ({m.relationship})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {language === 'bn' ? 'ডাক্তারের নাম *' : 'Doctor Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Prof. Dr. Mahbubul Alam"
                    value={formData.doctorName}
                    onChange={(e) => setFormData({ ...formData, doctorName: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {language === 'bn' ? 'বিশেষজ্ঞ বিভাগ *' : 'Specialization *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Cardiologist"
                    value={formData.specialization}
                    onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">
                  {language === 'bn' ? 'হাসপাতাল বা ক্লিনিক *' : 'Hospital or Clinic *'}
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Popular Diagnostic Center, Dhanmondi"
                  value={formData.hospitalOrClinic}
                  onChange={(e) => setFormData({ ...formData, hospitalOrClinic: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {language === 'bn' ? 'তারিখ *' : 'Date *'}
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.appointmentDate}
                    onChange={(e) => setFormData({ ...formData, appointmentDate: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {language === 'bn' ? 'সময় *' : 'Time *'}
                  </label>
                  <input
                    type="time"
                    required
                    value={formData.appointmentTime}
                    onChange={(e) => setFormData({ ...formData, appointmentTime: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {language === 'bn' ? 'ফি (BDT)' : 'Fee (BDT)'}
                  </label>
                  <input
                    type="number"
                    placeholder="1500"
                    value={formData.consultationFee}
                    onChange={(e) => setFormData({ ...formData, consultationFee: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">
                  {language === 'bn' ? 'যোগাযোগ নম্বর' : 'Contact Phone'}
                </label>
                <input
                  type="tel"
                  placeholder="+8801XXXXXXXXX"
                  value={formData.contactNumber}
                  onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">
                  {language === 'bn' ? 'প্রস্তুতির নোট ও পরীক্ষার নির্দেশ' : 'Preparation Notes & Test Reports'}
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Bring previous prescriptions and fasting blood test reports."
                  value={formData.preparationNotes}
                  onChange={(e) => setFormData({ ...formData, preparationNotes: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  {t('cancel')}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-primary-800 text-white rounded-xl hover:bg-primary-900 shadow-sm"
                >
                  {t('save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

