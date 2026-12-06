import React, { useState, useEffect } from 'react';
import { Loader } from '../components/common/Loader';
import { useLanguage } from '../context/LanguageContext';
import { useFamily } from '../context/FamilyContext';
import { api } from '../services/api';
import {
  Pill,
  Plus,
  Clock,
  Check,
  X,
  Edit2,
  Trash2,
  Calendar,
  AlertCircle,
  FileText,
  User,
} from 'lucide-react';

export const MedicinesPage = () => {
  const { language, t } = useLanguage();
  const { members, activeMember } = useFamily();

  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('active'); // 'active' | 'completed' | 'all'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState(null);
  const [error, setError] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    genericName: '',
    dosage: '',
    frequency: 'Once daily',
    timing: 'after_meal',
    reminderTimes: '09:00, 21:00',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    instructions: '',
    prescribingDoctor: '',
    familyMemberId: '',
  });

  const loadMedicines = async () => {
    try {
      setLoading(true);
      const params = {};
      if (activeMember) params.memberId = activeMember._id;
      if (filterStatus !== 'all') params.status = filterStatus;

      const res = await api.medicines.getMedicines(params);
      if (res.success) {
        setMedicines(res.medicines || []);
      }
    } catch (err) {
      console.warn('Failed to load medicines:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMedicines();
  }, [activeMember, filterStatus]);

  const handleOpenModal = (med = null) => {
    setError('');
    if (med) {
      setEditingMedicine(med);
      setFormData({
        name: med.name || '',
        genericName: med.genericName || '',
        dosage: med.dosage || '',
        frequency: med.frequency || 'Once daily',
        timing: med.timing || 'after_meal',
        reminderTimes: (med.reminderTimes || []).join(', '),
        startDate: med.startDate ? med.startDate.split('T')[0] : '',
        endDate: med.endDate ? med.endDate.split('T')[0] : '',
        instructions: med.instructions || '',
        prescribingDoctor: med.prescribingDoctor || '',
        familyMemberId: med.familyMemberId?._id || med.familyMemberId || '',
      });
    } else {
      setEditingMedicine(null);
      setFormData({
        name: '',
        genericName: '',
        dosage: '',
        frequency: 'Twice daily (1-0-1)',
        timing: 'after_meal',
        reminderTimes: '08:30, 20:30',
        startDate: new Date().toISOString().split('T')[0],
        endDate: '',
        instructions: '',
        prescribingDoctor: '',
        familyMemberId: activeMember?._id || (members[0]?._id || ''),
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingMedicine(null);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.dosage || !formData.familyMemberId) {
      setError(
        language === 'bn'
          ? 'ওষুধের নাম, ডোজ এবং পরিবারের সদস্য নির্বাচন আবশ্যক।'
          : 'Medicine name, dosage, and family member are required.'
      );
      return;
    }

    const reminderArray = formData.reminderTimes
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      ...formData,
      reminderTimes: reminderArray.length > 0 ? reminderArray : ['09:00'],
    };

    try {
      if (editingMedicine) {
        await api.medicines.updateMedicine(editingMedicine._id, payload);
      } else {
        await api.medicines.addMedicine(payload);
      }
      handleCloseModal();
      loadMedicines();
    } catch (err) {
      setError(err.message || 'Failed to save medicine.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm(t('confirmDelete'))) {
      try {
        await api.medicines.deleteMedicine(id);
        loadMedicines();
      } catch (err) {
        alert(err.message || 'Failed to delete medicine');
      }
    }
  };

  const handleToggleStatus = async (med) => {
    const newStatus = med.status === 'active' ? 'completed' : 'active';
    try {
      await api.medicines.updateMedicine(med._id, { status: newStatus });
      loadMedicines();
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
            {t('navMedicines')}
          </h1>
          <p className="text-xs text-slate-500">
            {language === 'bn'
              ? 'প্রেসক্রিপশন অনুযায়ী ওষুধের ডোজ এবং ইন-অ্যাপ রিমাইন্ডার শিডিউল'
              : 'User-entered prescription schedules and reminder management'}
          </p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="self-start sm:self-auto px-4 py-2.5 rounded-xl bg-primary-800 text-white font-bold text-xs hover:bg-primary-900 shadow-sm flex items-center gap-1.5 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>{language === 'bn' ? 'নতুন ওষুধ যুক্ত করুন' : 'Add Medication'}</span>
        </button>
      </div>

      {/* Tabs Filter */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          onClick={() => setFilterStatus('active')}
          className={`pb-2.5 px-3 text-xs font-bold transition-colors border-b-2 ${
            filterStatus === 'active'
              ? 'border-primary-800 text-primary-800'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          {language === 'bn' ? 'চলমান ওষুধসমূহ' : 'Active Medicines'}
        </button>
        <button
          onClick={() => setFilterStatus('completed')}
          className={`pb-2.5 px-3 text-xs font-bold transition-colors border-b-2 ${
            filterStatus === 'completed'
              ? 'border-primary-800 text-primary-800'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          {language === 'bn' ? 'সমাপ্ত/বন্ধ ওষুধ' : 'Completed / Archived'}
        </button>
        <button
          onClick={() => setFilterStatus('all')}
          className={`pb-2.5 px-3 text-xs font-bold transition-colors border-b-2 ${
            filterStatus === 'all'
              ? 'border-primary-800 text-primary-800'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          {language === 'bn' ? 'সবগুলো' : 'All Prescriptions'}
        </button>
      </div>

      {/* Medicines Cards / List */}
      {loading ? (
        <Loader className="py-12" />
      ) : medicines.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-8 text-center space-y-3">
          <Pill className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-sm font-bold text-slate-700">{t('noMedicines')}</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            {language === 'bn'
              ? 'আপনার পরিবারের সদস্যদের প্রেসক্রিপশন অনুযায়ী ওষুধের নাম ও সময়সূচি যুক্ত করুন।'
              : 'Add medicine dosages and alert times based on your doctor prescriptions.'}
          </p>
          <button
            onClick={() => handleOpenModal()}
            className="px-4 py-2 rounded-xl bg-primary-800 text-white font-bold text-xs"
          >
            {language === 'bn' ? '+ প্রথম ওষুধ যোগ করুন' : '+ Add First Medicine'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {medicines.map((med) => (
            <div
              key={med._id}
              className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-card space-y-4 hover:border-primary-200 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-800 flex items-center justify-center shrink-0 border border-primary-100">
                      <Pill className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{med.name}</h3>
                      {med.genericName && (
                        <p className="text-xs text-slate-400 italic">{med.genericName}</p>
                      )}
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[0.75rem] font-bold border ${
                      med.status === 'active'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    {med.status}
                  </span>
                </div>

                {/* Dosage & Frequency details */}
                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50/70 p-3 rounded-xl border border-slate-100">
                  <div>
                    <span className="text-[0.75rem] text-slate-400 block">
                      {language === 'bn' ? 'মাত্রা (Dosage)' : 'Dosage'}
                    </span>
                    <span className="font-bold text-slate-800">{med.dosage}</span>
                  </div>
                  <div>
                    <span className="text-[0.75rem] text-slate-400 block">
                      {language === 'bn' ? 'গ্রহণবিধি' : 'Frequency'}
                    </span>
                    <span className="font-semibold text-slate-800">{med.frequency}</span>
                  </div>
                  <div>
                    <span className="text-[0.75rem] text-slate-400 block">
                      {language === 'bn' ? 'খাওয়ার নিয়ম' : 'Timing'}
                    </span>
                    <span className="font-medium text-slate-600">
                      {med.timing?.replace('_', ' ')}
                    </span>
                  </div>
                  <div>
                    <span className="text-[0.75rem] text-slate-400 block">
                      {language === 'bn' ? 'সদস্য' : 'Family Member'}
                    </span>
                    <span className="font-bold text-primary-800">
                      {med.familyMemberId?.name || 'Self'}
                    </span>
                  </div>
                </div>

                {/* Reminder times pills */}
                {med.reminderTimes && med.reminderTimes.length > 0 && (
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <Clock className="w-3.5 h-3.5 text-cyanAccent-700 shrink-0" />
                    <span className="text-xs text-slate-500 font-medium mr-1">
                      {language === 'bn' ? 'রিমাইন্ডার সময়:' : 'Alerts:'}
                    </span>
                    {med.reminderTimes.map((time, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-cyanAccent-50 text-cyanAccent-800 border border-cyanAccent-200 text-[0.75rem] font-bold"
                      >
                        {time}
                      </span>
                    ))}
                  </div>
                )}

                {med.instructions && (
                  <p className="text-xs text-slate-500 leading-relaxed bg-amber-50/60 p-2 rounded-lg border border-amber-100">
                    <span className="font-bold text-amber-800">Note: </span>
                    {med.instructions}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => handleToggleStatus(med)}
                  className="text-xs font-semibold text-slate-600 hover:text-primary-800"
                >
                  {med.status === 'active'
                    ? language === 'bn'
                      ? 'সমাপ্ত হিসেবে চিহ্নিত'
                      : 'Mark Completed'
                    : language === 'bn'
                    ? 'পুনরায় সক্রিয় করুন'
                    : 'Reactivate'}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenModal(med)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-primary-800 hover:bg-slate-100"
                    title={t('edit')}
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(med._id)}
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
                {editingMedicine
                  ? language === 'bn'
                    ? 'ওষুধ সম্পাদনা করুন'
                    : 'Edit Medication'
                  : language === 'bn'
                  ? 'নতুন ওষুধ যোগ করুন'
                  : 'Add New Medication'}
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
                    {language === 'bn' ? 'ওষুধের নাম *' : 'Medicine Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Napa Extra"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {language === 'bn' ? 'জেনেরিক নাম' : 'Generic Name'}
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Paracetamol + Caffeine"
                    value={formData.genericName}
                    onChange={(e) => setFormData({ ...formData, genericName: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {language === 'bn' ? 'মাত্রা (ব্যবহারকারী এন্ট্রি) *' : 'Dosage (User Entry) *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 500mg or 1 tablet"
                    value={formData.dosage}
                    onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {language === 'bn' ? 'গ্রহণবিধি *' : 'Frequency *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Twice daily (1-0-1)"
                    value={formData.frequency}
                    onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {language === 'bn' ? 'খাওয়ার সময়' : 'Meal Timing'}
                  </label>
                  <select
                    value={formData.timing}
                    onChange={(e) => setFormData({ ...formData, timing: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  >
                    <option value="after_meal">After Meal (খাবার পর)</option>
                    <option value="before_meal">Before Meal (খাবার আগে)</option>
                    <option value="with_meal">With Meal (খাবারের সাথে)</option>
                    <option value="empty_stomach">Empty Stomach (খালি পেটে)</option>
                    <option value="anytime">Anytime (যেকোনো সময়)</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 block">
                    {language === 'bn' ? 'রিমাইন্ডার অ্যালার্ট (কমা দিয়ে)' : 'Reminder Times (comma separated)'}
                  </label>
                  <input
                    type="text"
                    placeholder="08:30, 20:30"
                    value={formData.reminderTimes}
                    onChange={(e) => setFormData({ ...formData, reminderTimes: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">
                  {language === 'bn' ? 'ডাক্তারের নাম' : 'Prescribing Doctor'}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Dr. A. K. Azad"
                  value={formData.prescribingDoctor}
                  onChange={(e) => setFormData({ ...formData, prescribingDoctor: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">
                  {language === 'bn' ? 'বিশেষ নির্দেশনা' : 'Special Instructions'}
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Drink with a full glass of water."
                  value={formData.instructions}
                  onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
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

